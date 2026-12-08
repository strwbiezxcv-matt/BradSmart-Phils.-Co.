# Quotation PWA - Analysis & Build Prompt
Source: `playground_sample.xlsx` (12 sheets, ~12.9 MB). Counts below are computed from the file (populated cells / formulas).

## 1. PROMPT (paste into a coding assistant)
> You are a senior full-stack engineer. Build an **offline-capable Progressive Web App** for generating electrical-equipment quotations that reproduces the attached Excel workbook's pricing **to the centavo (IEEE-754 double arithmetic, Excel `CEILING.MATH` rounding)**.
> - **Frontend:** HTML + CSS + vanilla JS, responsive, installable (manifest + service worker), IndexedDB for catalog cache, draft and an **outbox** of quotes made offline that auto-syncs on reconnect (idempotent by client UUID).
> - **Backend:** SQL database (SQLite) storing users, clients, plate prices, breaker catalog, pricing configuration, quotation history and an audit log. Passwords hashed (scrypt), signed expiring tokens, **role checks enforced on the server**.
> - **RBAC:** `admin` = manage inventory (plates, breaker catalog), clients, user accounts, **pricing configuration**, see all quotes + audit. `user` = generate and view *own* quotations only.
> - **Pricing:** one pure, shared engine module executed in the browser (live/offline preview) **and** on the server (authoritative re-price on save). All markups/rates are data (config), not code. Saved quotes are immutable (revisions create new records) and store engine version + config hash + inputs + full result breakdown.
> - **Acceptance:** engine output must equal the Excel cached values listed in section 6.
> Reproduce workbook behaviour exactly, including the quirks listed in section 5, unless an admin-approved correction is made.

## 2. Workbook inventory
| Sheet | Cells | Formulas | Purpose |
|---|---:|---:|---|
| FRONT | 0 | 0 | Navigation menu (9 hyperlink buttons, no cell data). Targets: PULLBOX, ATS ACB*, MC_ECB*, ACCESSORIES, PANELBOARD*, ENCLOSURE, BREAKER, CABLETRAY, SUMISETSU* (*not present in this file) |
| BRADSMART | 35,029 | 3,097 | Panelboard / ATS / MTS / ECB quotation template ("LP" sample), 4 selectable product types, circuit-breaker rows, cost chain, formal-quotation text |
| SYNCHRONIZING | 35,018 | 3,144 | Same template, synchronizing panelboard profile (hard-coded enclosure sizing, own plate prices) |
| MCP | 35,008 | 3,139 | Same template, motor control panel profile |
| LCP | 34,995 | 3,138 | Same template, lighting control panel profile |
| ACCESSORIES | 70 | 31 | 15-line accessory price list: unit = CEILING(price w/VAT x 1.3, 5) |
| BREAKER | 33,868 | 2,260 | Breaker price quote (10 lines) + the full breaker price list |
| SPECIAL FABRICATE | 166 | 79 | Single sheet-metal part costing (plate, area, finish, labor) |
| MC_BREAKER_BUSBAR | 33,968 | 2,640 | Breaker gutter + busbar gutter costing with busbar sizing, lug and breaker tables |
| ENCLOSURE | 429 | 180 | Enclosure / TTC costing (NEMA 1/12/3R/4X) + discount ladder + direct costing |
| PULLBOX | 467 | 219 | Pull box / wire gutter costing + discount ladder + direct costing |
| CABLETRAY | 1,500 | 614 | Cable tray / wireway / raceway costing (straight, connector, hanger, end cap, cover) |

Other workbook parts: 6 cell-comment files (all empty), 1 **external link** to `.../ESTIMATE SOFTWARE 2020/STANDARDWITHCOMPUTATIONS.xlsx` (sheets PANELBOARD, CLIENTS, BREAKER_LIST) whose cached copy supplies the client list (named range `Client_List` = `OFFSET(CLIENTS!G2,,,COUNTIF(CLIENTS!G:G,"*?")-1)`, now broken `#REF!` in the global scope); data-validation dropdowns on every calculator sheet; no macros.

## 3. Global conventions
- Selling price = `CEILING.MATH(x, 5)` (round **up** to next multiple of 5).
- Plate sheets: area uses 1220x2400 (or 1200x2400) mm, **price/mm2 divisor is 1220x2440** for 1220 sheets and 1200x2400 for 1200 sheets (kept per-row as `pdiv`). Weight/mm2 = kg / area.
- Plate lookup is `VLOOKUP(name, table, col, FALSE)` = **first match** by name (duplicate names exist).
- Unit conversions: in2 = mm2 x 0.001548; inch = mm x 0.03936.
- Typical cost chain: `Grand = Materials + Fabrication; Overhead = o*Grand + o2*Markup; Markup = m*Grand; Commission = Total/divisor - Total; Selling = Total/0.7/0.7`.
- Accessories/breakers in quotes: `unit = CEILING(price_w_VAT x 1.3, 5)`; `total = unit x qty`.

## 4. Sheet logic (cell refs are the Excel originals)
### 4.1 ENCLOSURE (inputs B2 kind `ENCLOSURE|TTC`, B5 NEMA, D9:D11 W/H/D mm, H2 plate)
- 5-sides area (M52:M55): NEMA1 `H*(40+D+W+D+40)+2*(40+D+20)*(40+W)`; NEMA12 same with 55/55; NEMA3R/4X `H*(55+D+W+D+55)+(55+D+20)*(40+W)`.
- Cover (N52:N55): NEMA1 `(50+W)*(40+H)`; others `(60+W)*(50+H)`. Canopy (3R/4X) `(100+D+100+50+100)*(100+W+100)`.
- `D18=SUM(areas)`, `F18=D18*price/mm2(plate)`, `D19=0.001548*D18`, `D20=D18*wt/mm2`, `F21=SUM(F14:F19)`.
- Paint `F22=IF(finish=HAIRLINE,0,0.8*D19)` (hairline when plate is SUS304 1.5/2.0). Push lock `F25=450*2`. Hinges `F26=IF(H>=2000,4*250,2*100)`. Rubber `F27=IF(NEMA1,0,(2W+2H)*0.2)`. Labor `F28=F21*0.6` (ENCLOSURE) or `*0.45` (TTC). Depreciation `F29=2*550`, cutting `F30=10*20`, bending `F31=10*20`. Base/backboard `F32=W*H*(plate price/mm2 | backboard K36)`. Floor mounting `F33=IF(H>=2000,1500,0)`; `F34` repeats F33.
- `F35=SUM(F22:F34)`, `F36=F35+F21`, `F38=0.5*F36`, `F37=0.05*F36+0.12*F38`, `F39=F36+F37+F38`, `F41=F39/0.7`, **`F42=F41/0.7`, `K9=CEILING(F42,5)`**. Discount ladder D99:D103 (less 20%, 20+10, 20+10+3, 20+10+5) and direct-costing breakdown D110:D131.
- Side analysis (M38:M50, per 20 "CT" units: plates, powder, HDG, labor, profit 15%, commission 3%, tax 12%) is informational.
### 4.2 PULLBOX / WIRE GUTTER (B5 type of 8, D12:D14 H/W/D)
- 5-sides (K29:K36) and cover (L29:L36) per type; canopy for 3R/4X; plate default `G.I. 1.5mm (ga#16)` (SUS304 1.5 for 4X).
- Rates: paint 0.8/in2, HDG 37/kg, labor `F23*0.25` (NEMA1 screw) else `*0.4`, self-tapping 4x8 (screw types), push lock 200 (hinged), hinges (hinged) `IF(H>=2000,4*250,2*100)`, rubber `0.2*(2H+2W)` (not NEMA1), cutting 200, bending 200, others `0.15*labor` and contingency `0.05*F23` only if H or W >= 2000.
- `F38=F36+F23`, `F40=0.15*F38`, `F39=0.03*F38+0.12*F40`, `F41=F38+F39+F40`, `F43=F41/0.7`, `F44=F43/0.7`, **`K12=CEILING(F44,5)`**.
### 4.3 SPECIAL FABRICATE (B2 plate, C4 H, C5 W)
`area=H*W; unit=area*price/mm2; finish = POWDER(G.I.) -> 0.15*in2 | STAINLESS(SUS) -> 0 | HDG(B.I.) -> 35*kg; total=unit+finish+250 labor+42*3 punching+2*15 bending; price=CEILING(total*1.3,5)`.
### 4.4 ACCESSORIES / BREAKER
Line price `CEILING.MATH(price*1.3,5)`; ACCESSORIES G23 = sum of lines; BREAKER sheet also embeds the full price list (see 4.6).
### 4.5 Panelboard family (BRADSMART, SYNCHRONIZING, MCP, LCP) - identical 3,000-row layout
- **Inputs:** B2 name, B5 type (PANELBOARD | ATS | MTS | ECB), B8 rating (list depends on type), G5 system voltage (220-600 V), J8 cubicles, E12 NEMA, D21 plate gauge, E25 CT, D25 metering, B70 pilot light, B71 viewing glass, rows 19 (main) and 21-38 (up to 18 branches: G qty, H pole, I AT/AF, J/K/L H/W/D, M model, N/O KAIC, P list, Q net, R busbar factor, S lugs).
- **Enclosure size (PANELBOARD):** rating table AS15:AV21, e.g. `15A-100A: H=SUM(W21:W38)/2+150+J19+70+130, W=120+J21*2+K19+120, D=L19+50+40`. Bodies: `C17=2*H*D+2*H*W+2*W*D`, deadfront=cover=`H*W`, base plate=`H*80*2`, canopy (3R/4X) `(165+W)*(65+W)`. `C23` = NEMA-dependent total area, `E23=price/mm2*C23*J8`.
- **Fabrication block E29:E44:** rubber `0.2*(2H+2W)` (not NEMA1), paint `0.8*in2`, metering (PM2120 15000 + 3 CT + MCB 820 + PT 2500 if >=440V + wiring 1500), ground bus `0.5*R19*401`, neutral bus `R19*H`, common/extended bus, cutting `10x20`, bending `21x20`, screws `4x15`, door handle `2x200` (400 for 2000 A+), nameplate 150, hinges `4x80` (`8x200` 700 A+), contingency `0.2*E26` (700 A+). `E45=SUM(E29:E44)`, `E47=E45+E26`.
- **Breaker/bus/lugs:** `T=Q*G` (net x qty), main bus `H19*(base+SUM(W21:W38)/div)*R19`, branch bus `coef*R*H*G` (150/200/240/240/300/500/500 by rating), lugs `S*G`.
- **Chain:** `E53=E47+E48+E49+E50+E46+E51`; labor `E54=0.4*(E47+E50)` (0.28 for large ratings); markup `E55=0.15*E47+0.15*(E48+E49+E50)`; `E56=E53+E54+E55`; `E58=E56/0.75`; `E59=E58/0.7`; **`L12=CEILING(E59,5)`**. ATS/MTS/ECB use their own size/cost tables (BB34:BO41, BH20:BQ26, BE50:BK58) and a formal-quotation sentence generator (Z81:Z116).
- **Breaker catalog (M45:T2946, identical in all four sheets):** 2,723 model rows -> 2,175 priced rows (MCB 524, MCCB 1,273, ACB 620, RCCB 93, ELCB 33, RCBO 16 ...) in 337 brand/series sections (Easy9, iC60, EZC, NS/NSX, MTZ, Masterpact NW, MVS, CVS, Huyu EXB3 ...). Net = List x brand factor (x1.01, x1.12, x0.51, x0.75, x0.5, x0.95, x0.7x0.95, x0.8x0.9x0.99/0.97/0.95), 377 rows hard-coded, 40 cross-reference another row. 347 rows are unpriced placeholders.
- **Variants:** same formulas; differences are the plate price tables (e.g. LCP G.I. 1.0 mm = 1,316 vs 1,560), sample inputs, SYNCHRONIZING hard-coded enclosure dimensions (C17) and quotation-text rows shifted by one.
### 4.6 MC_BREAKER_BUSBAR (breaker gutter + busbar gutter)
`D19=K36` (width from breaker widths), `D20=K20+300`, `D21=M20+250`; 5-sides `2*(H*D)+2*(W*D)+H*W`; cover `W*H*2`; busbar `E42=VLOOKUP(rating, Z28:AA51)` x `(W-200)`; lugs by rating (AB/AC); labor `0.25*F29 + 0.25*F42`; `F54=F51+F52+F53`; `F56=F54/0.94`; `F57=F56/0.7`; `O6=CEILING(F57,5)`, `O10=CEILING(F66,5)`, `O14=O2+O6+O10`. Includes busbar sizing table AH24:AM39 (copper bar ampacity, PHP per 6 m).
### 4.7 CABLETRAY
Straight/connector/hanger/end-cap/cover costing from the AC/AL/AU/AZ/BI blocks; prices `O2,O4,O6,O8 = CEILING(...,5)`; options: with/without cover, perforated/wiremesh, separator, stopper/pivot/hinged.

## 5. Workbook quirks the app must decide on (documented, replicated by default)
1. ENCLOSURE `H5` <-> `F22` is a **circular reference** (resolved as powder-coat unless SUS304 1.5/2.0).
2. ENCLOSURE `F34` (contingencies) repeats `F33`'s floor-mounting formula; `E34=0.05*F21` is never used. HDG (`F23`) and self-tapping (`F24`) have quantities/rates but **no amount**, so they add 0.
3. Labels disagree with math ("GRAND TOTAL (.90)" divides by 0.7; "MARK UP (.05)" multiplies by 0.5).
4. Area basis 1220x2400 vs price divisor 1220x2440 (about 1.6% cheaper per mm2).
5. Duplicate plate names -> first match wins; e.g. PANEL "G.I. ( ga # 12 )" (2.3 mm and 2.5 mm) - the 2.5 mm row is unreachable by name.
6. BREAKER `P10:P18` omit the quantity multiplier that `P9` has. Implemented with quantity applied.
7. Panelboard hinges `E43` multiplies cubicles twice (`C43` already x J8).
8. HDG rate 35 (SPECIAL FAB) vs 37 (ENCLOSURE/PULLBOX); labels reading "AREA MM2" in SPECIAL FAB `C11` actually hold kilograms.
9. Cached "UPDATED" stamps differ per brand (Nov 2025 - Aug 2026): prices are data and must be admin-editable.
10. `V19`/`D63` use union ranges (`$AS$25:$AS$28:$AS$25:$AU$28`) -> treated as the 2-D lookup they evaluate to.
11. External workbook dependency and 4 FRONT links point to sheets that no longer exist.

## 6. Acceptance tests (Excel cached value = engine output, tolerance 1e-9)
| Case | Inputs | Excel | Cell |
|---|---|---:|---|
| Enclosure | NEMA12, 1100x2000x600, G.I. 2.0 mm, ENCLOSURE | **116,555** (F42 = 116,550.0614338) | ENCLOSURE!K9 |
| Pull box | NEMA1 screw, H2200 W300 D250 | **16,850** (F44 = 16,846.5311152) | PULLBOX!K12 |
| Special fab | G.I. 1.5 mm, 900x60 | **600** (C16 = 461.3498723) | SPECIAL FABRICATE!C17 |
| Panelboard | 15A-100A, NEMA12, 230 V, 1 cubicle, no breakers | **8,265** (E59 = 8,263.0631865) | BRADSMART!L12 |
Also checked: enclosure area 8,737,000, grand total 35,471.7578277; pull box area 2,806,800; panel H/W/D 350/240/90, area 498,200, fabrication 2,402.97088, labor 1,119.51179, markup 419.81692.
Run `node test_engine.js` (21 assertions, all pass).

## 7. Database schema (SQLite)
`users(id, username, full_name, role CHECK admin|user, pw_hash, active)`, `clients(id, name, address, contact)`, `plates(id, sheet, seq, name, area, price, pdiv, wt)`, `catalog(id, seq, section, pole, atf, h, w, d, model, kaic240, kaic480, price, mult, net, busbar, lugs, type)`, `config(k, v JSON, updated_by, updated_at)`, `quotes(id, uuid UNIQUE, number, client_id, user_id, parent_id, project, discount_pct, total, engine_version, cfg_hash, created_at)`, `quote_items(quote_id, pos, type, label, qty, input JSON, result JSON, unit_price)`, `audit(at, user_id, action, detail)`. Triggers make `quotes` and `quote_items` **immutable**.

## 8. Build status
| Area | Status |
|---|---|
| PWA shell, offline cache, outbox sync, installable | Done, browser-tested (offline save -> reconnect -> synced) |
| SQL backend, scrypt auth, signed tokens, RBAC, audit, immutability | Done, tested (403/401 paths, idempotent resubmit) |
| Engine: Enclosure, Pull box, Special fabrication, Accessory/Breaker lines | Done, **matches Excel** |
| Engine: Panelboard (BRADSMART layout, type PANELBOARD) | Done, matches Excel for the sample; breaker-loaded cases follow the same formulas (no cached Excel value exists to compare) |
| Not yet built | ATS / MTS / ECB types, MCP / LCP / SYNCHRONIZING profiles, MC_BREAKER_BUSBAR, CABLETRAY, formal-quotation text generator |
