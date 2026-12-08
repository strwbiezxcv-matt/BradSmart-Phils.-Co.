// Browser-side, computed-color check for visible text and form controls.
module.exports=function checkTextContrast(){
  const rgb=s=>{const v=s.match(/[\d.]+/g)?.map(Number);return v&&v.length>=3?[v[0],v[1],v[2],v[3]??1]:[0,0,0,0];};
  const blend=(fg,bg)=>fg.slice(0,3).map((v,i)=>v*fg[3]+bg[i]*(1-fg[3]));
  const lum=c=>c.map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((n,x,i)=>n+x*[.2126,.7152,.0722][i],0);
  const failures=[];let checked=0;
  function inspect(el,text){
    const rect=el.getBoundingClientRect();if(!rect.width||!rect.height||rect.right<=0||rect.bottom<=0||rect.left>=innerWidth||rect.top>=innerHeight)return;
    const style=getComputedStyle(el);if(style.visibility==='hidden')return;
    const chain=[];for(let node=el;node;node=node.parentElement)chain.unshift(getComputedStyle(node));
    let bg=[255,255,255];for(const s of chain)bg=blend(rgb(s.backgroundColor),bg);
    const fg=blend(rgb(style.color),bg),a=lum(fg),b=lum(bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);checked++;
    if(ratio<4.5)failures.push({text:text.slice(0,65),tag:el.tagName,id:el.id,class:el.className,foreground:style.color,background:bg,ratio:+ratio.toFixed(2)});
  }
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){const n=walker.currentNode;if(n.textContent.trim()&&!['SCRIPT','STYLE','OPTION'].includes(n.parentElement.tagName))inspect(n.parentElement,n.textContent.trim());}
  for(const el of document.querySelectorAll('input,select,textarea'))if(el.value||el.placeholder)inspect(el,el.value||el.placeholder);
  return {checked,failures};
};
