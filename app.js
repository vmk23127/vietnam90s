'use strict';
/* ===== Ứng dụng: camera kéo/zoom, giao diện, thẻ cửa tiệm, vòng lặp ===== */
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const stage=$('stage'),world=$('world'),svg=$('svg');
const st={tod:'day',rain:false,sel:-1,W:innerWidth,H:innerHeight,s0:1};
const cam={cx:1000,cy:450,z:1},tgt={cx:1000,cy:450,z:1};
let lights=[],dragging=false,t0=performance.now(),lastFrame=t0;

/* ---------- dựng thế giới ---------- */
try{svg.innerHTML=buildWorld()}catch(e){console.error('buildWorld',e)}
Actor.init();FX.init();lights=buildLights();
const bolt=document.createElement('div');bolt.style.cssText='position:absolute;inset:0;z-index:5;pointer-events:none;background:#dfe8ff;mix-blend-mode:screen;opacity:0';stage.appendChild(bolt);
Life.init(document.getElementById('walkL'),stage);
const gBack=$('gBack'),gFar=$('gFar'),gFore=$('gFore');
const ms={x:0,y:0,tx:0,ty:0};let d3=true;
addEventListener('pointermove',e=>{ms.tx=e.clientX/innerWidth-.5;ms.ty=e.clientY/innerHeight-.5});
$('d3Btn').onclick=()=>{d3=!d3;$('d3Btn').setAttribute('aria-pressed',d3);stage.classList.toggle('flat',!d3)};
const nodes={sk0:$('sk0'),sk1:$('sk1'),sk2:$('sk2'),starsG:$('starsG'),sunG2:$('sunG2'),sunDisc:$('sunDisc'),sunHalo:$('sunHalo'),moonG2:$('moonG2'),gloss:$('roadGloss'),clouds:$('cloudsG')};

/* ---------- camera ---------- */
const S=()=>st.s0*cam.z;
function clampT(t){
  const sc=st.s0*t.z,vw=st.W/sc,vh=st.H/sc;
  t.cx=vw>=WORLD_W?WORLD_W/2:clamp(t.cx,vw/2,WORLD_W-vw/2);
  t.cy=vh>=WORLD_H?WORLD_H/2:clamp(t.cy,vh/2,WORLD_H-vh/2);
}
function resize(){st.W=innerWidth;st.H=innerHeight;st.s0=st.H/WORLD_H;FX.resize(st.W,st.H);if(st.sel>=0&&typeof focusShop==='function'){const i=st.sel;st.sel=-1;focusShop(i,false);st.sel=i}clampT(tgt);clampT(cam)}
addEventListener('resize',resize);resize();
const isMobile=()=>st.W<900;
function frameOffset(){   // dịch camera để cửa tiệm nằm ở phần không bị thẻ che
  const sc=st.s0*tgt.z;
  if(st.sel<0)return{x:0,y:0};
  if(isMobile())return{x:0,y:st.H*.2/sc};
  return{x:Math.min(430,st.W*.4)/2/sc,y:0};
}
function focusShop(i,openCard=true){
  st.sel=i;tgt.z=isMobile()?1.5:1.6;
  const o=frameOffset();tgt.cx=X0+i*SLOT+150+o.x;tgt.cy=SHOPS[i].fy+o.y;clampT(tgt);
  document.querySelectorAll('.hitg').forEach(g=>g.classList.toggle('sel',+g.dataset.i===i));
  document.querySelectorAll('.sp').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
  const on=document.querySelector('.sp.on');if(on)on.scrollIntoView({inline:'center',block:'nearest'});
  if(openCard)setTimeout(()=>{if(st.sel===i)showCard(i)},380);
  hideHint();
}
function closeCard(){
  if(st.sel<0)return;const i=st.sel;st.sel=-1;$('card').classList.remove('open');
  document.querySelectorAll('.hitg.sel').forEach(g=>g.classList.remove('sel'));document.querySelectorAll('.sp.on').forEach(b=>b.classList.remove('on'));
  tgt.cx=X0+i*SLOT+150;tgt.cy=isMobile()?SHOPS[i].fy:tgt.cy;clampT(tgt);
}
function resetView(){closeCard();tgt.z=1;tgt.cy=450;clampT(tgt)}

/* ---------- kéo / cuộn / bàn phím ---------- */
let down=null;
stage.addEventListener('pointerdown',e=>{
  if(e.button>0)return;stage.setPointerCapture(e.pointerId);
  down={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,moved:false,hit:e.target.closest&&e.target.closest('.hitg'),vx:0,t:performance.now()};
  hideHint();
});
stage.addEventListener('pointermove',e=>{
  if(!down)return;
  if(!down.moved&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>6){down.moved=true;dragging=true;stage.classList.add('drag')}
  if(!down.moved)return;
  const now=performance.now(),dt=Math.max(1,now-down.t)/1000,dx=e.clientX-down.lx,dy=e.clientY-down.ly;
  down.vx=down.vx*.6+(dx/dt)*.4;down.lx=e.clientX;down.ly=e.clientY;down.t=now;
  const sc=S();cam.cx-=dx/sc;if(cam.z>1.01)cam.cy-=dy/sc;clampT(cam);tgt.cx=cam.cx;tgt.cy=cam.cy;tgt.z=cam.z;
});
function endDrag(e){
  if(!down)return;const d=down;down=null;dragging=false;stage.classList.remove('drag');
  if(!d.moved){if(d.hit)focusShop(+d.hit.dataset.i)}
  else{tgt.cx=cam.cx-d.vx*.22/S();clampT(tgt)}
}
stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);
stage.addEventListener('wheel',e=>{
  e.preventDefault();hideHint();
  if(e.ctrlKey||e.metaKey){tgt.z=clamp(tgt.z*Math.exp(-e.deltaY*.0025),1,2.4);clampT(tgt);return}
  const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  tgt.cx+=d/S()*1.15;if(e.shiftKey&&tgt.z>1)tgt.cy+=e.deltaY/S();clampT(tgt);
},{passive:false});
addEventListener('keydown',e=>{
  if(e.target.matches&&e.target.matches('input,textarea'))return;
  const step=st.W/S()*.35;
  if(e.key==='ArrowRight'){tgt.cx+=step;clampT(tgt);hideHint();e.preventDefault()}
  else if(e.key==='ArrowLeft'){tgt.cx-=step;clampT(tgt);hideHint();e.preventDefault()}
  else if(e.key==='ArrowUp'||e.key==='+'||e.key==='='){tgt.z=clamp(tgt.z+.2,1,2.4);clampT(tgt);e.preventDefault()}
  else if(e.key==='ArrowDown'||e.key==='-'){tgt.z=clamp(tgt.z-.2,1,2.4);clampT(tgt);e.preventDefault()}
  else if(e.key==='Home'){tgt.cx=0;clampT(tgt)}else if(e.key==='End'){tgt.cx=WORLD_W;clampT(tgt)}
  else if(e.key==='Escape'){st.sel>=0?closeCard():resetView()}
  else if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('hitg'))focusShop(+e.target.dataset.i);
});

/* ---------- thanh bản đồ phố ---------- */
const pills=$('pills');
SHOPS.forEach((s,i)=>{const b=document.createElement('button');b.className='sp';b.dataset.i=i;b.title=s.name;b.innerHTML=`<b>${i+1}</b>${s.short}`;b.onclick=()=>focusShop(i);pills.appendChild(b);
  const m=document.createElement('i');m.style.left=((X0+i*SLOT+150)/WORLD_W*100)+'%';$('track').appendChild(m)});
$('track').addEventListener('click',e=>{const r=$('track').getBoundingClientRect();tgt.cx=(e.clientX-r.left)/r.width*WORLD_W;clampT(tgt)});
function updateTrack(){const vw=st.W/S();$('thumb').style.left=((cam.cx-vw/2)/WORLD_W*100)+'%';$('thumb').style.width=Math.min(100,vw/WORLD_W*100)+'%'}

/* ---------- thẻ giấy ---------- */
function showCard(i){
  const s=SHOPS[i],p=$('paper');
  p.innerHTML=`<div class="no">Tiệm số ${String(i+1).padStart(2,'0')} / 14</div><h2>${s.name}</h2><div class="stamp"><div><b>199x</b>PHỐ<br>XƯA</div></div><p class="tag">${s.tag}</p>
  ${s.story.map(t=>`<p class="st">${t}</p>`).join('')}
  <h3>Bảng giá thập niên 90</h3><ul class="menu">${s.prices.map(([a,b])=>`<li>${a}<i></i><b>${b}</b></li>`).join('')}</ul>
  <h3>Vật kỷ niệm</h3><div class="chips">${s.items.map(([e,t])=>`<span><em>${e}</em>${t}</span>`).join('')}</div>
  <button class="act-btn" id="actBtn">${s.act.emoji[0]} ${s.act.label}</button>
  <div class="navs"><button id="prevS">← ${SHOPS[(i+13)%14].short}</button><button id="nextS">${SHOPS[(i+1)%14].short} →</button></div>
  <p class="foot">Giá cả mang tính hoài niệm, có thể khác nhau tùy vùng và năm.</p>`;
  p.scrollTop=0;$('card').classList.add('open');
  $('actBtn').onclick=()=>runAction(i);$('prevS').onclick=()=>focusShop((i+13)%14);$('nextS').onclick=()=>focusShop((i+1)%14);
}
$('cardX').onclick=closeCard;
function toast(text,emoji){const d=document.createElement('div');d.className='toast';d.innerHTML=`<span>${emoji}</span><div>${text}</div>`;$('toasts').appendChild(d);while($('toasts').children.length>2)$('toasts').firstChild.remove();setTimeout(()=>d.remove(),4400)}
function worldToScreen(x,y){return{x:cam.cx!==undefined?st.W/2+(x-cam.cx)*S():0,y:st.H/2+(y-cam.cy)*S()}}
function runAction(i){
  const s=SHOPS[i];AUDIO.play(s.act.snd);toast(s.act.toast,s.act.emoji[0]);
  const g=$('sh'+i);if(g){g.classList.remove('act');void g.getBoundingClientRect();g.classList.add('act');setTimeout(()=>g.classList.remove('act'),2600)}
  if(i===4){const f=$('flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}
  const p=worldToScreen(X0+i*SLOT+150,560);
  for(let k=0;k<12;k++){const e=document.createElement('div');e.className='burst';e.textContent=s.act.emoji[k%s.act.emoji.length];
    e.style.left=(p.x+(Math.random()-.5)*80)+'px';e.style.top=(p.y+(Math.random()-.5)*60)+'px';
    e.style.setProperty('--dx',((Math.random()-.5)*220)+'px');e.style.setProperty('--dy',(-60-Math.random()*180)+'px');e.style.setProperty('--r',((Math.random()-.5)*60)+'deg');
    e.style.animationDelay=(k*60)+'ms';document.body.appendChild(e);setTimeout(()=>e.remove(),1900)}
  if(i===1){const n=g.querySelector('.needle');if(n)setTimeout(()=>{n.style.transform='rotate(40deg)'},900)}
}

/* ---------- điều khiển thời gian / mưa / âm thanh ---------- */
function setTod(v){st.tod=v;Life.setMode(v);document.querySelectorAll('[data-tod]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tod===v));AUDIO.mood({tod:v})}
document.querySelectorAll('[data-tod]').forEach(b=>b.onclick=()=>setTod(b.dataset.tod));
$('rainBtn').onclick=()=>{st.rain=!st.rain;$('rainBtn').setAttribute('aria-pressed',st.rain);world.classList.toggle('rainy',st.rain);Life.setRain(st.rain);AUDIO.mood({rain:st.rain})};
$('sndBtn').onclick=()=>{
  const want=!AUDIO.isOn();if(AUDIO.set(want)){$('sndBtn').setAttribute('aria-pressed',want);$('sndBtn').classList.remove('hint');AUDIO.mood({rain:st.rain,tod:st.tod});if(want)AUDIO.ping()}
};
$('resetBtn').onclick=resetView;
setTimeout(()=>$('sndBtn').classList.add('hint'),2500);
function hideHint(){$('hint').classList.add('gone');$('sndBtn').classList.remove('hint')}
setTimeout(hideHint,9000);

/* ---------- áp dụng hình ảnh ---------- */
const hex=c=>`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;
function applyVisuals(){
  nodes.sk0.setAttribute('stop-color',hex(V.skyTop));nodes.sk1.setAttribute('stop-color',hex(V.skyMid));nodes.sk2.setAttribute('stop-color',hex(V.skyBot));
  nodes.starsG.setAttribute('opacity',V.stars.toFixed(3));
  nodes.sunG2.setAttribute('opacity',V.sunA.toFixed(3));
  nodes.sunDisc.setAttribute('cy',V.sunY.toFixed(1));nodes.sunHalo.setAttribute('cy',V.sunY.toFixed(1));
  nodes.moonG2.setAttribute('opacity',V.moonA.toFixed(3));
  nodes.gloss.setAttribute('opacity',(V.rainK*.85).toFixed(3));
  world.style.setProperty('--glow',V.glow.toFixed(3));world.style.setProperty('--glowW',V.glowW.toFixed(3));world.style.setProperty('--lamp',V.lamp.toFixed(3));
  world.style.setProperty('--cloudc',hex(V.cloud));
}

/* ---------- vòng lặp ---------- */
function frame(now){
  const dt=Math.min(.05,(now-lastFrame)/1000);lastFrame=now;
  if(!dragging){const k=1-Math.exp(-dt*7);cam.cx+=(tgt.cx-cam.cx)*k;cam.cy+=(tgt.cy-cam.cy)*k;cam.z+=(tgt.z-cam.z)*k}
  clampT(cam);
  stepVisuals(targetFor(st.tod,st.rain),dt,st.rain);applyVisuals();
  Actor.update(dt);
  const sc0=S();
  Life.update(dt,{cx:cam.cx,vw:st.W/sc0,W:st.W,S:sc0,w2s:(x,y)=>({x:st.W/2+(x-cam.cx)*sc0,y:st.H/2+(y-cam.cy)*sc0})});
  for(let i=0;i<14;i++){const sh=document.getElementById('shut'+i);if(sh){const c=Life.openK[i]<.35;sh.classList.toggle('on',c);document.getElementById('sh'+i).classList.toggle('closed',c)}}
  // chiều sâu: thị sai theo camera + chuột
  ms.x+=(ms.tx-ms.x)*Math.min(1,dt*4);ms.y+=(ms.ty-ms.y)*Math.min(1,dt*4);
  const pk=d3?1:0,off=cam.cx-2400;
  gFar.setAttribute('transform',`translate(${(off*.22*pk-ms.x*14*pk).toFixed(1)},${(ms.y*5*pk).toFixed(1)})`);
  const night=V.tintA>.3?1:0;
  world.style.setProperty('--shdA',(d3?Math.max(.1,.34*(1-V.tintA*.8))*(1-V.rainK*.6):0).toFixed(2));
  bolt.style.opacity=(Life.flash*.55).toFixed(2);
  const sc=S(),tx=st.W/2-cam.cx*sc,ty=st.H/2-cam.cy*sc;
  world.style.transform=`translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${sc.toFixed(4)})`;
  const cubA=Actor.get('cub');
  const cubEnv=cubA?{x:cubA.x+cubA.dir*55*cubA.sc,y:cubA.y-71*cubA.sc,dir:cubA.dir}:null;
  FX.render(dt,cam,sc,tx,ty,{lights:lights.concat(Life.lights),flash:Life.flash,cub:cubEnv&&cubEnv.x>-100&&cubEnv.x<WORLD_W+100?cubEnv:null});
  if(cubA){const dd=Math.abs(cubA.x-cam.cx)/(st.W/sc);AUDIO.cub(clamp(1-dd*1.1,0,1))}
  updateTrack();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// hiển thị đúng cửa tiệm đầu tiên khi khởi động
tgt.cx=cam.cx=1100;
window.__vn90={cam,tgt,st,focusShop,setTod,V};
