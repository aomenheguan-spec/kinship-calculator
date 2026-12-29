;(() => {
  'use strict';
  const el=q=>document.querySelector(q), root=document.documentElement, calc=el('#calc'), stage=el('#screen'), toggle=el('#motion');
  const preference=window.matchMedia('(prefers-reduced-motion:reduce)');
  let enabled=false, prior='';
  try {prior=localStorage.getItem('xinchun.motion')}catch{}
  const ease='cubic-bezier(.2,.76,.29,1)', active=new Map();
  const sparks=document.createElement('div');sparks.className='blessing';sparks.setAttribute('aria-hidden','true');stage.append(sparks);
  function setMotion(value){
    enabled=value;
    root.classList.toggle('festive',enabled);toggle.setAttribute('aria-pressed',enabled);
    toggle.title=enabled?'关闭新春动效':'开启新春动效';
    if(!enabled){for(const a of active.values())a.cancel();active.clear();sparks.replaceChildren()}
  }
  function animate(node,frames,duration,delay=0){
    if(!enabled || !node?.animate)return;
    active.get(node)?.cancel();
    const a=node.animate(frames,{duration,delay,easing:ease,fill:'backwards'});
    active.set(node,a);a.onfinish=()=>{if(active.get(node)===a)active.delete(node)};
  }
  function celebrate(){
    if(!enabled||!sparks.animate)return;
    const lion=el('.maskot'), x=lion.offsetLeft+lion.offsetWidth*.51, y=lion.offsetTop+lion.offsetHeight*.55;
    sparks.replaceChildren();
    for(let i=0;i<13;i++){
      const piece=document.createElement('i');
      const angle=(i/12)*Math.PI*1.25-Math.PI*.125, r=lion.offsetWidth*(.49+Math.random()*.18);
      const point=t=>`translate(${x-Math.cos(angle)*r*t}px,${y-Math.sin(angle)*r*t*.78}px) rotate(${t*67}deg)`;
      piece.style.setProperty('--size', (i%3===2?3:(i%2===0?8:11))+'px');sparks.append(piece);
      const a=piece.animate([{transform:point(.68)+' scale(.12)',opacity:0},{transform:point(.85)+' scale(1)',opacity:1,offset:.34},{transform:point(1.13)+' scale(.44)',opacity:0}],{duration:510+Math.random()*300,easing:'ease-out',fill:'both',delay:Math.random()*80});
      a.onfinish=()=>piece.remove();
    }
  }
  function nod(big){
    const head=el('.ln-head')||el('.maskot');
    animate(head,[{transform:'none'},{transform:`scale(1.02,.95) rotate(${big?-4:-2}deg)`,offset:.19},{transform:`translateY(${big?-5:-2}px) rotate(${big?9:5}deg)`,offset:.52},{transform:'rotate(-1deg)',offset:.85},{transform:'none'}],big?680:430);
  }
  setMotion(!preference.matches&&prior!=='off');
  const followDevice=e=>setMotion(!e.matches&&prior!=='off');
  if(preference.addEventListener)preference.addEventListener('change',followDevice);else preference.addListener(followDevice);
  toggle.onclick=()=>{
    setMotion(!enabled);prior=enabled?'on':'off';try{localStorage.setItem('xinchun.motion',prior)}catch{}
    if(enabled){nod(true);celebrate()}
    const status=el('#toast');status.textContent=enabled?'新春动效已开启':'新春动效已关闭';status.hidden=false;
    const text=status.textContent;setTimeout(()=>{if(status.textContent===text)status.hidden=true},1450);
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!enabled||!b||b.disabled||!b.matches('#keys button,.actions button,[data-age],[data-route],#log button,.switch button'))return;
    const undo=b.id==='back', reset=b.id==='reset',swap=b.id==='invert',key=b.hasAttribute('data-key');
    if(key)animate(b.querySelector('svg'),[{transform:'translateY(1px) scale(.91)'},{transform:'translateY(-3px) scale(1.08) rotate(-5deg)',offset:.48},{transform:'none'}],390);
    if(swap||reset)animate(b.querySelector('svg'),[{transform:'rotate(0)'},{transform:`rotate(${swap?180:-360}deg)`}],480);
    if(undo)animate(b.querySelector('svg'),[{transform:'none'},{transform:'translateX(-4px)',offset:.35},{transform:'none'}],260);
    if(key||b.matches('[data-route],[data-age]')||swap||reset)nod(swap||reset||!key);
    animate(el('#title'),[{opacity:.28,transform:swap?'rotateX(-55deg)':`translateY(${undo?-6:6}px) scale(.96)`},{opacity:1,transform:'none'}],285);
    if(!el('#chain').hidden)animate(el('#chain'),[{opacity:.5,transform:'translateX(4px)'},{opacity:1,transform:'none'}],220);
    if(calc.dataset.result==='known' && (Number(calc.dataset.depth)>=2||swap) && !undo && !b.closest('.switch'))celebrate();
    else sparks.replaceChildren();
  });
  animate(el('.heading'),[{opacity:.4,transform:'translateY(-9px)'},{opacity:1,transform:'none'}],540);
  animate(calc,[{opacity:.6,transform:'translateY(12px) scale(.99)'},{opacity:1,transform:'none'}],430);
  el('#keys').querySelectorAll('button').forEach((b,i)=>animate(b.querySelector('svg'),[{opacity:.23,transform:'translateY(7px) scale(.88)'},{opacity:1,transform:'translateY(-1px) scale(1.025)',offset:.78},{opacity:1,transform:'none'}],360,55+i*36));
  animate(el('.maskot'),[{transform:'translateY(34%) scale(.88)',opacity:.2},{transform:'translateY(-2%) scale(1.012)',opacity:1,offset:.72},{transform:'none'}],570,135);
})();
