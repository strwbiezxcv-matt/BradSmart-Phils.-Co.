/* Small, deterministic interpreter for the workbook's formula subset.
   No eval, dynamic JavaScript, external workbooks, or network access. */
(function(root, factory) {
  if (typeof module === 'object') module.exports = factory(require('./workbook-data.js'));
  else root.WorkbookRuntime = factory(root.WorkbookData);
})(this, function(Data) {
  'use strict';
  const column = s => [...s].reduce((n,c) => n * 26 + c.charCodeAt(0) - 64, 0);
  const letters = n => { let s=''; for(;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s; return s; };
  const coords = a => { const m=a.replace(/\$/g,'').match(/^([A-Z]+)(\d+)$/i); if(!m)throw Error('Invalid cell '+a); return [column(m[1].toUpperCase()),+m[2]]; };
  const number = v => { if(v===null||v===''||v===undefined)return 0; const n=Number(v); if(!Number.isFinite(n))throw Error('Non-numeric value '+v); return n; };
  const string = v => v==null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):String(v);
  const equal = (a,b) => {
    if(a==null) a=typeof b==='number'?0:typeof b==='boolean'?false:'';
    if(b==null) b=typeof a==='number'?0:typeof a==='boolean'?false:'';
    return typeof a==='string'&&typeof b==='string'?a.toLowerCase()===b.toLowerCase():a===b;
  };
  const precedence = {'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
  const parsed = new Map();
  const functions = new Set(['IF','IFERROR','OR','AND','SUM','CEILING.MATH','ROUND','ROUNDUP','SQRT','VLOOKUP','LOOKUP','INDIRECT']);
  function parse(formula) {
    if(parsed.has(formula))return parsed.get(formula);
    const tokens=[];
    const re=/\s+|"(?:[^"]|"")*"|'(?:[^']|'')*'|#(?:REF!|N\/A|VALUE!|DIV\/0!|NAME\?)|(?:\d+(?:\.\d*)?|\.\d+)(?:E[+-]?\d+)?|\$?[A-Z_][A-Z0-9_.$]*|<>|<=|>=|[()+\-*/^&%=,:!<>]/giy;
    let pos=0;
    while(pos<formula.length) { re.lastIndex=pos;const m=re.exec(formula);if(!m)throw Error('Unsupported formula syntax: '+formula.slice(pos));pos=re.lastIndex;if(!/^\s/.test(m[0]))tokens.push(m[0]); }
    let at=0; const peek=()=>tokens[at],take=()=>tokens[at++],expect=t=>{if(take()!==t)throw Error('Expected '+t+' in '+formula);};
    function primary() {
      let t=take(); if(t===undefined)throw Error('Incomplete formula');
      if(t==='+'||t==='-')return {op:'unary'+t,a:expression(5)};
      if(t==='('){const v=expression(0);expect(')');return v;}
      if(t[0]==='"')return {value:t.slice(1,-1).replace(/""/g,'"')};
      if(/^\d|^\.\d/.test(t))return {value:+t};
      if(t[0]==='#')return {error:t};
      if(peek()==='(') {
        take();const args=[];
        while(peek()!==')') { if(peek()===',')args.push({value:null});else args.push(expression(0));if(peek()!==',')break;take();if(peek()===')')args.push({value:null}); }
        expect(')');const fn=t.replace(/^_xlfn\./i,'').toUpperCase();if(!functions.has(fn))throw Error('Unsupported workbook function '+fn);return {fn,args};
      }
      if(/^(TRUE|FALSE)$/i.test(t))return {value:t.toUpperCase()==='TRUE'};
      let sheet;
      if(peek()==='!'){sheet=t[0]==="'"?t.slice(1,-1).replace(/''/g,"'"):t;take();t=take();}
      if(!/^\$?[A-Z]{1,3}\$?\d+$/i.test(t))throw Error('Unsupported name '+t);
      const refs=[t];while(peek()===':'){take();refs.push(take());}
      let node={ref:refs,sheet};
      if(peek()==='%'){take();node={op:'/',a:node,b:{value:100}};}
      return node;
    }
    function expression(min) {
      let a=primary();
      while(peek()==='%'){take();a={op:'/',a,b:{value:100}};}
      while(precedence[peek()]>=min) {const op=take(),p=precedence[op];a={op,a,b:expression(p+(op==='^'?0:1))};}
      return a;
    }
    const result=expression(0);if(at!==tokens.length)throw Error('Unexpected token '+peek()+' in '+formula);
    parsed.set(formula,result);return result;
  }
  class Range {
    constructor(book,sheet,refs){this.book=book;this.sheet=sheet;const ps=refs.map(coords);this.x1=Math.min(...ps.map(p=>p[0]));this.x2=Math.max(...ps.map(p=>p[0]));this.y1=Math.min(...ps.map(p=>p[1]));this.y2=Math.max(...ps.map(p=>p[1]));}
    get rows(){return this.y2-this.y1+1;} get cols(){return this.x2-this.x1+1;}
    get(y,x=0){return this.book.cell(this.sheet,letters(this.x1+x)+(this.y1+y));}
    values(){const out=[];for(let y=0;y<this.rows;y++)for(let x=0;x<this.cols;x++)out.push(this.get(y,x));return out;}
  }
  const scalar = v => v instanceof Range?v.get(0):v;
  class Workbook {
    constructor(sheet, overrides={}, config={}) {
      if(!Data.sheets[sheet])throw Error('Unknown workbook profile '+sheet);
      this.sheet=sheet;this.overrides={[sheet]:{...overrides}};this.config=config;this.cache=new Map();this.active=new Set();this.trace={};
    }
    set(a,v,sheet=this.sheet){this.overrides[sheet] ||= {};this.overrides[sheet][a.replace(/\$/g,'')]=v;this.cache.clear();}
    cell(sheet,a) {
      a=a.replace(/\$/g,'').toUpperCase();const key=sheet+'!'+a;
      if(this.cache.has(key))return this.cache.get(key);
      if(!Data.sheets[sheet])throw Error('Missing workbook sheet '+sheet);
      if(this.active.has(key))throw Error('Circular workbook reference '+key);
      const overrides=this.overrides[sheet]||{}, config=this.config[sheet]||{};
      if(Object.hasOwn(overrides,a))return overrides[a];
      const c=Data.sheets[sheet].cells[a];
      if(Object.hasOwn(config,a)) {
        const override=config[a];
        if(override && typeof override==='object') {
          this.active.add(key);
          try{return this.cacheValue(key,scalar(this.evaluate(parse(override.formula),sheet)),sheet,a);}finally{this.active.delete(key);}
        }
        return this.cacheValue(key,override,sheet,a);
      }
      if(!c)return null;
      if(!c.f){if(typeof c.v==='string'&&/^#(REF!|N\/A|VALUE!|DIV\/0!|NAME\?)/.test(c.v))throw Error(c.v);return c.v;}
      this.active.add(key);
      try {const v=scalar(this.evaluate(parse(c.f),sheet));return this.cacheValue(key,v,sheet,a);} catch(e){throw Error(key+': '+e.message);} finally {this.active.delete(key);}
    }
    cacheValue(key,v,sheet,a){if(typeof v==='number'&&!Number.isFinite(v))throw Error('Invalid calculation '+key);this.cache.set(key,v);if(sheet===this.sheet)this.trace[a]=v;return v;}
    value(a){return this.cell(this.sheet,a);}
    formula(f){return this.evaluate(parse(f),this.sheet);}
    evaluate(node,sheet) {
      if(Object.hasOwn(node,'value'))return node.value;
      if(node.error)throw Error(node.error);
      if(node.ref)return node.ref.length===1?this.cell(node.sheet||sheet,node.ref[0]):new Range(this,node.sheet||sheet,node.ref);
      const ev=n=>this.evaluate(n,sheet), arg=n=>scalar(ev(n));
      if(node.op) {
        const a=arg(node.a);if(node.op==='unary-')return -number(a);if(node.op==='unary+')return number(a);
        const b=arg(node.b);
        switch(node.op){case '+':return number(a)+number(b);case '-':return number(a)-number(b);case '*':return number(a)*number(b);case '/':if(number(b)===0)throw Error('#DIV/0!');return number(a)/number(b);case '^':return number(a)**number(b);case '&':return string(a)+string(b);case '=':return equal(a,b);case '<>':return !equal(a,b);case '>':return a>b;case '<':return a<b;case '>=':return a>=b;case '<=':return a<=b;}
      }
      const args=node.args, get=i=>i<args.length?arg(args[i]):null;
      switch(node.fn) {
        case 'IF':return get(0)?(args[1]?ev(args[1]):true):(args[2]?ev(args[2]):false);
        case 'IFERROR':try{return ev(args[0]);}catch{return args[1]?ev(args[1]):null;}
        case 'OR':return args.some(a=>Boolean(arg(a)));
        case 'AND':return args.every(a=>Boolean(arg(a)));
        case 'SUM': {let sum=0;for(const a of args){const v=ev(a);if(v instanceof Range){for(const x of v.values())if(typeof x==='number')sum+=x;}else if(typeof v==='number')sum+=v;else if(typeof v==='boolean')sum+=+v;}return sum;}
        case 'CEILING.MATH': {const x=number(get(0)),s=Math.abs(number(get(1)))||1,q=+(x/s).toPrecision(15);return (x<0&&get(2)?Math.floor(q):Math.ceil(q))*s;}
        case 'ROUND':case 'ROUNDUP': {const x=number(get(0)),factor=10**number(get(1)),v=+(Math.abs(x)*factor).toPrecision(15);return Math.sign(x)*(node.fn==='ROUNDUP'?Math.ceil(v):Math.floor(v+0.5))/factor;}
        case 'SQRT':{const x=number(get(0));if(x<0)throw Error('#NUM!');return Math.sqrt(x);}
        case 'VLOOKUP': {
          const key=get(0),r=ev(args[1]),index=number(get(2))-1,approx=args.length<4||get(3)!==false;
          if(!(r instanceof Range)||index<0||index>=r.cols)throw Error('Invalid lookup range');
          let match=-1;for(let y=0;y<r.rows;y++){const k=r.get(y);if(equal(k,key)){match=y;break;}if(approx&&k<=key)match=y;}
          if(match<0)throw Error('#N/A '+string(key));return r.get(match,index);
        }
        case 'LOOKUP': {
          const key=get(0),r=ev(args[1]);if(!(r instanceof Range))throw Error('Invalid LOOKUP');
          const result=args[2]?ev(args[2]):r;let match=-1;
          for(let y=0;y<r.rows;y++){const k=r.get(y);if(typeof k===typeof key&&k<=key)match=y;}
          if(match<0)throw Error('#N/A '+string(key));return result.get(match,args[2]?0:r.cols-1);
        }
        case 'INDIRECT': {
          const text=string(get(0)),m=text.match(/^(?:'([^']+)'|([^!]+))!(.+)$/);
          return m?this.cell(m[1]||m[2],m[3]):this.formula(text);
        }
        default:throw Error('Unsupported workbook function '+node.fn);
      }
    }
  }
  return {Workbook,Data,Range,parse,number,column,letters};
});
