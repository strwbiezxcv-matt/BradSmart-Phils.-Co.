param(
  [Parameter(Mandatory = $true)][string]$WorkbookPath,
  [string]$ProjectPath = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$workbook = (Resolve-Path -LiteralPath $WorkbookPath).Path
$project = (Resolve-Path -LiteralPath $ProjectPath).Path
$zip = [IO.Compression.ZipFile]::OpenRead($workbook)
$utf8 = [Text.UTF8Encoding]::new($false)
$culture = [Globalization.CultureInfo]::InvariantCulture

function Read-Part($name) {
  $part = $zip.GetEntry($name)
  if ($null -eq $part) { throw "Missing workbook part $name" }
  $reader = [IO.StreamReader]::new($part.Open())
  try { [xml]$reader.ReadToEnd() } finally { $reader.Dispose() }
}

function Read-Rows($number) {
  $rows = [ordered]@{}
  foreach ($row in (Read-Part "xl/worksheets/sheet$number.xml").worksheet.sheetData.row) {
    $cells = [ordered]@{}
    foreach ($cell in $row.c) {
      if ($null -eq $cell.v) { continue }
      $column = $cell.r -replace '\d',''
      $cells[$column] = switch ($cell.t) {
        's' { $strings[[int]$cell.v].Trim() }
        'e' { throw "Unexpected workbook error $($cell.r): $($cell.v)" }
        default { [double]::Parse($cell.v, $culture) }
      }
    }
    if ($cells.Count) { $rows[[string]$row.r] = $cells }
  }
  $rows
}

function Write-Json($object, $path) {
  [IO.File]::WriteAllText($path, (ConvertTo-Json -InputObject $object -Depth 10) + [Environment]::NewLine, $utf8)
}

try {
  $strings = @((Read-Part 'xl/sharedStrings.xml').sst.si | ForEach-Object {
    ($_.SelectNodes("./*[local-name()='t'] | ./*[local-name()='r']/*[local-name()='t']") | ForEach-Object InnerText) -join ''
  })

  $busbar = Read-Rows 6
  $lengths = @(foreach ($index in 6..22) {
    $row = $busbar[[string]$index]
    if (!$row.A -or $row.H -ne ($row.D + $row.E + $row.F + $row.G)) {
      throw "Invalid busbar length in workbook row $index"
    }
    [ordered]@{
      source_row = $index; type = $row.A; pole = $row.B
      frame = [int]($row.C -replace '\D','')
      breaker_to_breaker = $row.D; lugs_termination = $row.E; bending = $row.F
      contingency = $row.G; total_length = $row.H
      last_branch_extension = $row.K; main_to_branches = $row.J
    }
  })
  $row = $busbar['6']
  $example = [ordered]@{
    source_row = 6; width = $row.L; quantity = $row.M; pole = $row.N
    last_branch_extension = $row.K; main_to_branches = $row.J
    total_length = $row.O; price_per_mm = $row.P; total_price = $row.Q
  }

  $catalog = Read-Rows 7
  $netCells = @{}
  $shared = @{}
  foreach ($cell in ((Read-Part 'xl/worksheets/sheet7.xml').worksheet.sheetData.row | ForEach-Object c)) {
    if ($cell.r -notmatch '^P\d+$') { continue }
    $formula = $cell.SelectSingleNode("./*[local-name()='f']")
    if (!$formula) { continue }
    $expression = $formula.InnerText
    if ($formula.t -eq 'shared') {
      if ($expression) { $shared[$formula.si] = $expression }
      else { $expression = $shared[$formula.si] -replace '(?<=O)\d+', ($cell.r -replace '\D','') }
    }
    $netCells[$cell.r] = $expression
  }
  $series = $null
  $breakers = @(foreach ($index in $catalog.Keys) {
    $row = $catalog[$index]
    if ($row.H -isnot [string] -or $row.C -isnot [double]) {
      if ($row.Count -eq 1 -and $row.C -and $row.C -notin 'MCB','MCCB') { $series = $row.C }
      continue
    }
    $frame = [int]([regex]::Match($row.D, '/(\d+)\s*AF$').Groups[1].Value)
    if (!$series -or !$frame) { throw "Unrecognized breaker in workbook row $index" }
    $family = switch ("$($row.T)/$frame") {
      'MCB/63' {'MCB 63AF'}
      'MCB/125' {'MCB 125AF'}
      'MCCB/100' {'MCCB 100AF'}
      'MCCB/250' {'MCCB 250AF'}
      'MCCB/400' {'MCCB 300-630AF'}
      'MCCB/630' {'MCCB 300-630AF'}
      default {throw "Unrecognized breaker family in workbook row $index"}
    }
    $multiplier = $null
    if ($netCells.ContainsKey("P$index")) {
      $formula = $netCells["P$index"]
      if ($formula -notmatch "^O$index\*(1\.(?:01|12))$") { throw "Unrecognized net formula P${index}: $formula" }
      $multiplier = [double]::Parse($Matches[1], $culture)
      if ([math]::Abs(([double]$row.O * $multiplier) - $row.P) -gt 0.0000001) {
        throw "Incorrect cached net in workbook row $index"
      }
    }
    [ordered]@{
      source_row = [int]$index; origin_series = $series; standard_family = $family
      type = $row.T; model = $row.H; pole = $row.C; atf = $row.D
      h = $row.E; w = $row.F; d = $row.G
      kaic230 = $row.I; kaic380 = $row.J; kaic400 = $row.K; kaic440 = $row.L; kaic480N = $row.M; kaic600 = $row.N
      price = $row.O; mult = $multiplier; net = $row.P
      busbar = $row.R; busbar_size = $row.Q; lugs = $row.S
    }
  })
  if ($breakers.Count -ne 208) { throw "Expected 208 breakers, found $($breakers.Count)" }

  $standard = Join-Path $project 'public/standard'
  $null = [IO.Directory]::CreateDirectory($standard)
  $familyNames = @('MCB 63AF','MCB 125AF','MCCB 100AF','MCCB 250AF','MCCB 300-630AF')
  $captions = @(
    'Top enclosure to main breaker lugs',
    'Side enclosure to branch breaker lugs',
    'Main busbar extension and clearance to grounding busbar',
    'Grounding busbar to bottom of enclosure',
    'Main breaker load side to first branch breaker',
    'Main breaker side offset and branch breaker spacing'
  )
  $families = [Collections.Generic.List[object]]::new()
  $clearances = @(foreach ($index in 1..5) {
    $family = $familyNames[$index - 1]
    $slug = $family.ToLowerInvariant().Replace(' ', '-')
    $sheet = Read-Rows $index
    $relationships = @{}
    foreach ($relation in (Read-Part "xl/drawings/_rels/drawing$index.xml.rels").Relationships.Relationship) {
      $relationships[$relation.Id] = $relation.Target
    }
    $drawing = (Read-Part "xl/drawings/drawing$index.xml").wsDr
    $figures = @(foreach ($figure in 1..6) {
      $expectedColumn = 3 * ($figure - 1)
      $anchors = @($drawing.ChildNodes | Where-Object {
        $_.from -and [int]$_.from.col -eq $expectedColumn -and [int]$_.from.row -in (6..21)
      })
      if ($anchors.Count -ne 1) { throw "Cannot identify $family figure $figure" }
      $image = $anchors[0].SelectSingleNode(".//*[local-name()='blip']")
      $id = $image.GetAttribute('embed', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships')
      $source = $relationships[$id]
      if ($source -notmatch '^\.\./media/image\d+\.png$') { throw "Unexpected figure source $source" }
      $directory = Join-Path $standard $slug
      $null = [IO.Directory]::CreateDirectory($directory)
      $file = "fig$figure.png"
      $entry = $zip.GetEntry('xl/' + $source.Substring(3))
      $target = Join-Path $directory $file
      [IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $target, $true)
      [ordered]@{
        number=$figure; caption=$captions[$figure - 1]; path="/standard/$slug/$file"
        sha256=(Get-FileHash -Algorithm SHA256 -LiteralPath $target).Hash.ToLowerInvariant()
      }
    })
    $families.Add([ordered]@{family=$family; slug=$slug; figures=$figures})
    [ordered]@{
      family = $family
      top_to_main_lugs = $sheet['25'].G; side_to_branch_lugs = $sheet['26'].G
      last_branch_extension = $sheet['27'].G; main_bus_to_grounding_bus = $sheet['28'].G
      grounding_bus_to_bottom = $sheet['29'].G; main_to_first_branch = $sheet['30'].G
      offset = $sheet['31'].G; branch_breaker_to_breaker = $sheet['32'].G
      minimum_depth = @(foreach ($depthRow in 25..28) {
        $depth = $sheet[[string]$depthRow]
        [ordered]@{nema=$depth.J; one_shot=$depth.M; bridge=$depth.P}
      })
    }
  })
  $source = [ordered]@{file='STANDARD.xlsx'; sha256=(Get-FileHash -Algorithm SHA256 -LiteralPath $workbook).Hash.ToLowerInvariant()}
  Write-Json ([ordered]@{
    source = $source; busbar_length_table = $lengths; main_example = $example
    breakers = $breakers; panel_clearances = $clearances
  }) (Join-Path $project 'panel_standard_data.json')
  Write-Json ([ordered]@{source=$source; families=$families.ToArray()}) (Join-Path $standard 'manifest.json')
} finally {
  $zip.Dispose()
}
