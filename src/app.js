;(() => {
'use strict';
const $ = q => document.querySelector(q);
const labels = {f:'爸爸',ob:'哥哥',lb:'弟弟',h:'老公',s:'儿子',m:'妈妈',os:'姐姐',ls:'妹妹',w:'老婆',d:'女儿'};
const MAX=10, isMale=k=>['f','ob','lb','h','s'].includes(k);
const read=(key,def)=>{try{return JSON.parse(localStorage.getItem('xinchun.'+key))??def}catch(e){return def}};
const save=(key,val)=>{try{localStorage.setItem('xinchun.'+key,JSON.stringify(val))}catch(e){}};
let sex=read('me',1)===0?0:1, keys=[], age='', reverse=false, current='', timeout;
let items=read('history',[]);
items=Array.isArray(items)?items.filter(r=>r && Array.isArray(r.keys) && r.keys.length>0 && r.keys.length<=MAX && r.keys.every(k=>Object.keys(labels).includes(k)) && [0,1].includes(r.sex) && typeof r.result==='string' && typeof r.reverse==='boolean' && ['','older','younger'].includes(r.age)).slice(0,20):[];
const buttons={}, recordKey=r=>[r.sex,...r.keys,r.reverse].join(':'), ageButtons=[...document.querySelectorAll('[data-age]')];
function remember(result){
  if(!keys.length||!result) {current='';return}
  const next={keys:keys.slice(),sex,age,reverse,result}, id=recordKey(next);
  items=[next,...items.filter(r=>recordKey(r)!==id && recordKey(r)!==current)].slice(0,20);
  current=id;save('history',items);
}
function notify(msg){
  clearTimeout(timeout);$('#toast').textContent=msg;$('#toast').hidden=false;
  timeout=setTimeout(()=>$('#toast').hidden=true,2100);
}
function show(add=true){
  const filled=keys.length>0, last=keys[keys.length-1];
  $('#male').setAttribute('aria-pressed',sex===1);$('#female').setAttribute('aria-pressed',sex===0);
  buttons.h.disabled=filled&&isMale(last);buttons.w.disabled=filled&&!isMale(last);
  $('#invert').setAttribute('aria-pressed',reverse);
  $('#invert span').textContent=reverse?'我怎么叫对方':'对方怎么叫我';
  $('#screen').classList.toggle('filled',filled);
  $('#chain').hidden=!filled;$('#perspective').hidden=!filled;
  let heading=reverse?'对方怎么叫我？':'我该怎么叫？', info='从“我”开始，依次点击下方亲人', relevant=false;
  if(filled){
    $('#chain').innerHTML=['我',...keys.map(k=>labels[k])].join('<i>的</i>');
    const lookup=calculate(keys,sex,age), values=reverse?lookup.reverse:lookup.names;
    const result=values.join(' / ');
    relevant=lookup.ageRelevant&&!!result;
    $('.age span').textContent=lookup.ageFor||'对方';
    $('#perspective').textContent=reverse?'对方叫我':'我叫对方';
    heading=result||'暂时算不出';
    info='';
    if(!result){$('#perspective').hidden=true;info='试试退一步，换条关系再查'}
    else if(values.length===1&&values[0]==='我自己'){$('#perspective').hidden=true;info='绕了一圈，原来是自己呀！'}
    else if(!relevant){
      if(values.length>1) info='有几种可能，请结合家里情况判断';
      else if(reverse && lookup.names.length) info='我叫对方：'+lookup.names.join(' / ');
      else if(!reverse && lookup.aliases.length)info='也叫：'+lookup.aliases.join('、');
    }
    if(add)remember(result);
  }
  const title=$('#title');title.textContent=heading;
  title.classList.toggle('many',filled&&heading.replace(/\s/g,'').length>5);
  $('#detail').textContent=info;
  $('.age').hidden=!relevant;
  ageButtons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.age===age));
  $('#calc').dataset.sex=sex;
  $('#calc').dataset.result=filled?(heading==='暂时算不出'?'unknown':relevant&&!age?'choose':'known'):'empty';
  $('#calc').dataset.depth=keys.length;
}
function addKey(k){
  if(keys.length>=MAX){notify('最多可选 10 层关系，试试退一步');return}
  if(!keys.length&&((k==='h'&&sex===1)||(k==='w'&&sex===0))){
    sex=k==='h'?0:1;save('me',sex);notify('已切换为'+(sex?'男':'女')+'性视角');
  }
  keys.push(k);
  if(age && !calculate(keys,sex).ageFor)age='';
  show();
}
for(const [k,label] of Object.entries(labels)){
  const b=document.createElement('button');b.dataset.key=k;b.setAttribute('aria-label',label);
  b.innerHTML=portrait(k)+'<span>'+label+'</span>';b.firstElementChild.setAttribute('aria-hidden','true');
  b.onclick=()=>addKey(k);buttons[k]=b;$('#keys').appendChild(b);
}
function setSex(n){
  if(n===sex)return;
  sex=n;save('me',n);current='';
  for(let i=0;i<keys.length && (keys[i]==='h'||keys[i]==='w'); i++) {
    keys[i]=keys[i]==='w'?'h':'w';
  }
  show();
}
$('#male').onclick=()=>setSex(1);$('#female').onclick=()=>setSex(0);
ageButtons.forEach(b=>b.onclick=()=>{age=age===b.dataset.age?'':b.dataset.age;show()});
$('#reset').onclick=()=>{keys=[];age='';reverse=false;current='';$('#toast').hidden=true;show()};
$('#back').onclick=()=>{if(!keys.length){notify('还没有选择亲人');return}if(age && !calculate(keys,sex).ageFor)age='';keys.pop();current='';show()};
$('#invert').onclick=()=>{reverse=!reverse;show()};
for(const b of document.querySelectorAll('[data-route]'))b.onclick=()=>{
  keys=b.dataset.route.split(',');age='';reverse=false;current='';show();
  if($('#screen').getBoundingClientRect().top<0)$('#calc').scrollIntoView({block:'start'});
};
const history=$('#history'),log=$('#log'),wipe=$('#wipe'), wipeLabel=wipe.innerHTML;
let confirmTimer;
function paintLog(){
  clearTimeout(confirmTimer);wipe.innerHTML=wipeLabel;log.replaceChildren();wipe.disabled=!items.length;
  if(!items.length)log.innerHTML='<p>还没有查询记录<br>点几下亲人头像，查过的称呼就会留在这里</p>';
  items.forEach(r=>{
    const b=document.createElement('button'), name=document.createElement('span'), detail=document.createElement('small'), result=document.createElement('strong');
    const who=r.age?(calculate(r.keys,r.sex).ageFor||'对方'):'';
    detail.textContent=(r.sex?'男':'女')+' · '+(r.reverse?'对方叫我':'我叫对方')+(!r.age?'':' · '+who+(r.age==='older'?'比我大':'比我小'));
    name.append(detail,r.keys.map(k=>labels[k]).join('的'));result.textContent=r.result;b.append(name,result);
    b.onclick=()=>{sex=r.sex;save('me',sex);keys=r.keys.slice();age=r.age;reverse=r.reverse;current='';history.close();show(false)};
    log.append(b);
  });
}
$('#records').onclick=()=>{paintLog();history.showModal();$('.log-scroll').scrollTop=0};
$('#close').onclick=()=>history.close();
history.onclick=e=>{if(e.target===history)history.close()};
wipe.onclick=()=>{
  if(wipe.querySelector('svg')){
    wipe.textContent='确认清空？';confirmTimer=setTimeout(()=>wipe.innerHTML=wipeLabel,3500);return;
  }
  items=[];current='';save('history',items);paintLog();
};
window.addEventListener('keydown',e=>{
  if(history.open||e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==='Backspace'){e.preventDefault();$('#back').click()}
  if(e.key==='Escape')$('#reset').click();
});
show(false);
})();
