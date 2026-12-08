// Advance-width facts transcribed from Adobe Core-14 AFMs distributed by PDFKit.
// No font program, font download, library or runtime dependency is included.
const fs=require('node:fs'),path=require('node:path');
const latin=('space exclamdown cent sterling currency yen brokenbar section dieresis copyright ordfeminine guillemotleft logicalnot hyphen registered macron degree plusminus twosuperior threesuperior acute mu paragraph periodcentered cedilla onesuperior ordmasculine guillemotright onequarter onehalf threequarters questiondown Agrave Aacute Acircumflex Atilde Adieresis Aring AE Ccedilla Egrave Eacute Ecircumflex Edieresis Igrave Iacute Icircumflex Idieresis Eth Ntilde Ograve Oacute Ocircumflex Otilde Odieresis multiply Oslash Ugrave Uacute Ucircumflex Udieresis Yacute Thorn germandbls agrave aacute acircumflex atilde adieresis aring ae ccedilla egrave eacute ecircumflex edieresis igrave iacute icircumflex idieresis eth ntilde ograve oacute ocircumflex otilde odieresis divide oslash ugrave uacute ucircumflex udieresis yacute thorn ydieresis').split(' ');
const specials={128:'Euro',130:'quotesinglbase',131:'florin',132:'quotedblbase',133:'ellipsis',134:'dagger',135:'daggerdbl',136:'circumflex',137:'perthousand',138:'Scaron',139:'guilsinglleft',140:'OE',142:'Zcaron',145:'quoteleft',146:'quoteright',147:'quotedblleft',148:'quotedblright',149:'bullet',150:'endash',151:'emdash',152:'tilde',153:'trademark',154:'scaron',155:'guilsinglright',156:'oe',158:'zcaron',159:'Ydieresis'};
const result=[];
for(const font of ['Helvetica','Helvetica-Bold']) {
 const afm=fs.readFileSync(path.join(__dirname,font+'.afm'),'utf8'),byName={},widths=Array(256).fill(0);
 for(const match of afm.matchAll(/^C (-?\d+) ; WX (\d+) ; N (\S+) ;/gm)){byName[match[3]]=+match[2];if(+match[1]>=32&&+match[1]<=126)widths[+match[1]]=+match[2];}
 widths[39]=byName.quotesingle;widths[96]=byName.grave;
 for(let j=0;j<latin.length;j++)widths[160+j]=byName[latin[j]]||0;
 for(const [code,glyph]of Object.entries(specials))widths[code]=byName[glyph]||0;
 result.push(widths);
}
const file=path.join(__dirname,'../public/pdf.js'),source=fs.readFileSync(file,'utf8');
fs.writeFileSync(file,source.replace(/const WIDTHS = \/\* PDF_METRICS \*\/ [^;]*;/,'const WIDTHS = /* PDF_METRICS */ '+JSON.stringify(result)+';'));
console.log('Inlined real WinAnsi Helvetica/Helvetica-Bold AFM widths.');
