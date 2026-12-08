/* Presentation-only motion. Values and layout update first; no business handlers
   are intercepted or delayed. Animations use transform and opacity exclusively. */
(function () {
  'use strict';
  const ease = 'cubic-bezier(.2,.8,.2,1)', reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const keys = new WeakMap(), numbers = new WeakMap(), running = new WeakMap();
  let sequence = 0, frame = 0, cards = new Map(), page = '', success = '', mainLeft = 0;
  const app = document.querySelector('#app');
  const key = item => { if (!keys.has(item)) keys.set(item, 'line-' + (++sequence)); return keys.get(item); };
  const layer = document.createElement('div'); layer.className = 'motion-layer'; layer.setAttribute('aria-hidden','true'); layer.inert = true; document.body.append(layer);
  function animate(element, frames, duration, extra = {}) {
    if (reduced.matches || !element?.animate) return null;
    const animation = element.animate(frames, { duration, easing:ease, ...extra });
    animation.finished.catch(() => {});
    return animation;
  }
  function flash(element) {
    running.get(element)?.cancel();
    element.classList.add('motion-number');
    const animation = animate(element,[{opacity:.85,transform:'translateY(-2px)'},{opacity:1,transform:'translateY(0)'}],180);
    if (animation) running.set(element,animation);
    try { animate(element,[{opacity:.16},{opacity:0}],180,{pseudoElement:'::after'}); } catch { /* Text animation remains available. */ }
  }
  function exit(previous) {
    if (reduced.matches || !previous.rect.width || previous.rect.bottom < 0 || previous.rect.top > innerHeight) return;
    const ghost = previous.node.cloneNode(true);
    for (const node of [ghost,...ghost.querySelectorAll('*')]) {
      for (const attr of [...node.attributes]) if (attr.name === 'id' || attr.name.startsWith('data-')) node.removeAttribute(attr.name);
      if (node.matches('input,select,textarea,button,a')) { node.tabIndex=-1; if ('disabled' in node) node.disabled=true; }
    }
    ghost.classList.remove('item-card'); ghost.classList.add('motion-ghost'); ghost.inert=true;
    Object.assign(ghost.style,{left:previous.rect.left+'px',top:previous.rect.top+'px',width:previous.rect.width+'px',height:previous.rect.height+'px'});
    layer.append(ghost);
    const animation=animate(ghost,[{opacity:1,transform:'translateY(0) scaleY(1)'},{opacity:0,transform:'translateY(-6px) scaleY(.96)'}],160);
    if(animation)animation.finished.finally(()=>ghost.remove()).catch(()=>{});else ghost.remove();
  }
  function checkMark(element, draw) {
    if (element.querySelector('[data-motion-check]')) return;
    for (const child of element.childNodes) if (child.nodeType===Node.TEXT_NODE && /^\s*✓/.test(child.data)) { child.data=child.data.replace(/^\s*✓\s*/,''); break; }
    const id='save-check-'+(++sequence),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','success-check');svg.setAttribute('aria-hidden','true');svg.setAttribute('data-motion-check','');
    svg.innerHTML=`<defs><clipPath id="${id}"><rect width="24" height="24"/></clipPath></defs><path clip-path="url(#${id})" d="m5 12 4 4L19 6"/>`;
    element.prepend(svg);
    if(draw)animate(svg.querySelector('rect'),[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],200);
  }
  function scan() {
    frame=0;
    const currentPage=(document.querySelector('#tabs [aria-current="page"]')?.dataset.go||'guest')+'|'+(app.querySelector('h1')?.textContent||'');
    const pageChanged=currentPage!==page;
    if(pageChanged){animate(app,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],160);page=currentPage;}
    const next=new Map();
    for(const node of app.querySelectorAll('[data-visual-key]')) {
      const id=node.dataset.visualKey,rect=node.getBoundingClientRect(),old=cards.get(id);
      if(!pageChanged&&!old)animate(node,[{opacity:0,transform:'translateY(8px) scaleY(.97)'},{opacity:1,transform:'translateY(0) scaleY(1)'}],200);
      else if(!pageChanged&&old&&Math.abs(old.rect.top-rect.top)>1&&old.node!==node)animate(node,[{transform:`translateY(${old.rect.top-rect.top}px)`},{transform:'translateY(0)'}],200);
      next.set(id,{node,rect});
    }
    if(!pageChanged)for(const [id,previous]of cards)if(!next.has(id))exit(previous);
    cards=next;
    for(const number of app.querySelectorAll('.item-price,#total,#sub')) {
      const text=number.textContent,old=numbers.get(number);
      if(old!==undefined&&old!==text)flash(number);
      numbers.set(number,text);
    }
    for(const message of app.querySelectorAll('.save-message.ok:not(:empty)')) {
      const text=message.textContent.replace(/^\s*✓\s*/,'');
      checkMark(message,text!==success);success=text;
    }
    mainLeft=app.getBoundingClientRect().left;
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(scan);}
  const observer=new MutationObserver(records=>{
    for(const record of records)if(record.type==='attributes'&&record.attributeName==='aria-invalid'&&record.oldValue!=='true'&&record.target.getAttribute('aria-invalid')==='true')animate(record.target,[{transform:'translateX(0)'},{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}],200);
    schedule();
  });
  observer.observe(app,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-invalid'],attributeOldValue:true});
  new MutationObserver(records=>{
    if(records.some(record=>record.oldValue?.includes('sb-collapsed')!==document.body.classList.contains('sb-collapsed'))) {
      const left=app.getBoundingClientRect().left,delta=mainLeft-left;
      if(Math.abs(delta)>1)animate(app,[{transform:`translateX(${delta}px)`},{transform:'translateX(0)'}],200);
      if(!document.body.classList.contains('sb-collapsed'))for(const label of document.querySelectorAll('.sidebar-label,.brand-name,.account-copy'))animate(label,[{opacity:0,transform:'translateX(-4px)'},{opacity:1,transform:'translateX(0)'}],160);
    }
    schedule();
  }).observe(document.body,{attributes:true,attributeFilter:['class'],attributeOldValue:true});
  new MutationObserver(()=>{
    const overlay=document.querySelector('#sidebar-overlay');if(!overlay.hidden)animate(overlay,[{opacity:0},{opacity:1}],160);
  }).observe(document.querySelector('#sidebar-overlay'),{attributes:true,attributeFilter:['hidden']});
  reduced.addEventListener('change',()=>{if(reduced.matches){for(const animation of document.getAnimations())animation.cancel();layer.replaceChildren();}});
  addEventListener('resize',schedule);addEventListener('scroll',schedule,{passive:true});
  addEventListener('beforeprint',()=>{for(const animation of document.getAnimations())animation.cancel();layer.replaceChildren();});
  window.Motion={key};schedule();
})();
