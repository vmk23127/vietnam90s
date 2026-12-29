'use strict';
/* ===== Tiện ích vẽ SVG & môi trường (trời, đường, cây, dây điện) ===== */
const WORLD_W=4800,WORLD_H=900,SLOT=300,X0=300,BASE=650,CURB=724;
let _sd=1;
function seed(n){_sd=(Math.floor(n)*9301+49297)%2147483647||1}
function rnd(){_sd=(_sd*16807)%2147483647;return(_sd-1)/2147483646}
const rr=(a,b)=>a+rnd()*(b-a);
const R=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E=(x,y,rx,ry,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
const L=(x1,y1,x2,y2,s,w=1,e='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const T=(x,y,t,sz,f,cls='f-slab',e='')=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${f}" text-anchor="middle" class="${cls}" ${e}>${t}</text>`;
const G=(inner,a='')=>`<g ${a}>${inner}</g>`;
const rep=(n,fn)=>{let s='';for(let i=0;i<n;i++)s+=fn(i);return s};
const safe=(fn,label)=>{try{return fn()}catch(e){console.error('Lỗi vẽ',label,e);return ''}};

/* ---- bảng màu tường ---- */
const TONES={Y:['#f3cf74','#e2b551'],O:['#efb25a','#d99a3c'],C:['#f1dca4','#dfc283'],P:['#eab99b','#d49e80'],G:['#b8cba0','#9fb485'],B:['#a9c3c8','#8caab2'],M:['#e8c26a','#c99a45']};
function defs(){
  seed(7);
  let w='';
  for(const k in TONES)w+=`<linearGradient id="w${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${TONES[k][0]}"/><stop offset="1" stop-color="${TONES[k][1]}"/></linearGradient>`;
  let sp='';for(let i=0;i<46;i++)sp+=`<circle cx="${rr(0,90).toFixed(0)}" cy="${rr(0,90).toFixed(0)}" r="${rr(.6,2.4).toFixed(1)}" fill="${rnd()<.5?'#5b4220':'#fff3c8'}" opacity="${rr(.05,.16).toFixed(2)}"/>`;
  let as='';for(let i=0;i<70;i++)as+=`<circle cx="${rr(0,120).toFixed(0)}" cy="${rr(0,80).toFixed(0)}" r="${rr(.5,1.8).toFixed(1)}" fill="${rnd()<.5?'#1d1b1a':'#8d8a85'}" opacity="${rr(.1,.4).toFixed(2)}"/>`;
  as+=`<path d="M10 30 q20 -8 34 4 t30 -3 M70 60 q12 -10 28 -2" stroke="#161413" stroke-width="1.2" fill="none" opacity=".45"/>`;
  return `<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop id="sk0" offset="0" stop-color="#7fc4e8"/><stop id="sk1" offset=".55" stop-color="#c4e6ee"/><stop id="sk2" offset="1" stop-color="#fbe7b0"/></linearGradient>
  <radialGradient id="sunG"><stop offset="0" stop-color="#fffbe0"/><stop offset=".25" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffcf6a" stop-opacity="0"/></radialGradient>
  <radialGradient id="moonG"><stop offset="0" stop-color="#fffbe8"/><stop offset=".3" stop-color="#e7ecff" stop-opacity=".8"/><stop offset="1" stop-color="#9fb2ff" stop-opacity="0"/></radialGradient>
  <radialGradient id="warm"><stop offset="0" stop-color="#ffe7a8" stop-opacity="1"/><stop offset=".55" stop-color="#ffb552" stop-opacity=".6"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>
  <linearGradient id="intg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a10"/><stop offset="1" stop-color="#4a3018"/></linearGradient>
  <linearGradient id="warmWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb04a" stop-opacity=".85"/></linearGradient>
  <linearGradient id="glassG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e4f6ff" stop-opacity=".55"/><stop offset=".5" stop-color="#bfe3f2" stop-opacity=".18"/><stop offset="1" stop-color="#ffffff" stop-opacity=".4"/></linearGradient>
  <linearGradient id="dampG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3d4b2a" stop-opacity=".42"/><stop offset="1" stop-color="#3d4b2a" stop-opacity="0"/></linearGradient>
  <linearGradient id="streakG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3418" stop-opacity=".3"/><stop offset="1" stop-color="#4a3418" stop-opacity="0"/></linearGradient>
  <linearGradient id="roadG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b6b6c"/><stop offset=".5" stop-color="#585859"/><stop offset="1" stop-color="#4a4a4c"/></linearGradient>
  <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0f0" stop-opacity=".1"/><stop offset=".5" stop-color="#fff2cf" stop-opacity=".38"/><stop offset="1" stop-color="#cfe0f0" stop-opacity=".12"/></linearGradient>
  <linearGradient id="farG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fa9b9"/><stop offset="1" stop-color="#c2c2bf"/></linearGradient>
  <pattern id="pPlaster" width="90" height="90" patternUnits="userSpaceOnUse">${sp}</pattern>
  <pattern id="pAsph" width="120" height="80" patternUnits="userSpaceOnUse">${as}</pattern>
  <pattern id="pRoof" width="20" height="14" patternUnits="userSpaceOnUse"><rect width="20" height="14" fill="#8c4d34"/><path d="M0 14Q5 5 10 14Q15 5 20 14" stroke="#5a2e20" stroke-width="1.7" fill="none"/><path d="M-10 7Q-5 -2 0 7Q5 -2 10 7Q15 -2 20 7Q25 -2 30 7" stroke="#b26f4a" stroke-width="1.2" fill="none" opacity=".7"/></pattern>
  <pattern id="pLouG" width="8" height="7" patternUnits="userSpaceOnUse"><rect width="8" height="7" fill="#2f5d45"/><rect y="0" width="8" height="2" fill="#4b8566" opacity=".75"/><rect y="5" width="8" height="2" fill="#1b3a2a" opacity=".8"/></pattern>
  <pattern id="pLouW" width="8" height="7" patternUnits="userSpaceOnUse"><rect width="8" height="7" fill="#6a4026"/><rect y="0" width="8" height="2" fill="#966239" opacity=".8"/><rect y="5" width="8" height="2" fill="#35200f" opacity=".85"/></pattern>
  <pattern id="pWood" width="40" height="12" patternUnits="userSpaceOnUse"><rect width="40" height="12" fill="#8a5a33"/><path d="M0 3Q10 1 20 3T40 3M0 8Q12 10 22 8T40 8" stroke="#6a4020" stroke-width="1" fill="none" opacity=".6"/></pattern>
  <pattern id="pWalk" width="48" height="24" patternUnits="userSpaceOnUse"><rect width="48" height="24" fill="#b6a08a"/><rect x="1" y="1" width="22" height="10" fill="#c3ad95"/><rect x="25" y="1" width="22" height="10" fill="#a98f77"/><rect x="13" y="13" width="22" height="10" fill="#bba58d"/><rect x="37" y="13" width="10" height="10" fill="#a98f77"/><rect x="1" y="13" width="10" height="10" fill="#c8b29a"/></pattern>
  <pattern id="pBrick" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#b4573a"/><path d="M0 6H24M12 0V6M0 6V12M12 6V12" stroke="#7d3a25" stroke-width="1.4"/></pattern>
  <pattern id="pRoll" width="100%" height="9" patternUnits="userSpaceOnUse"><rect width="2000" height="9" fill="#8a9298"/><rect y="6" width="2000" height="3" fill="#6c747a"/></pattern>
  <pattern id="pStripe" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="16" height="16" fill="#fff"/><rect width="8" height="16" fill="#d12e2e"/><rect x="8" width="4" height="16" fill="#2c5ba8"/></pattern>
  <clipPath id="poleClip"><rect x="0" y="0" width="16" height="70" rx="8"/></clipPath>
  </defs>`;
}

/* ---- trời, mặt trời, trăng, sao, mây, phố xa ---- */
function skyLayer(){
  seed(21);
  let st='';for(let i=0;i<110;i++)st+=`<circle class="star" cx="${rr(10,4790).toFixed(0)}" cy="${rr(8,300).toFixed(0)}" r="${rr(.7,2).toFixed(1)}" fill="#fff6d8" style="animation-delay:${rr(0,4).toFixed(1)}s"/>`;
  let cl='';
  const cdefs=[[420,110,1],[1250,70,.8],[2100,150,1.2],[3000,90,.9],[3900,130,1.1],[4600,80,.8]];
  cdefs.forEach(([x,y,s],i)=>{cl+=`<g class="cloud" style="animation-duration:${180+i*40}s;animation-delay:${-i*30}s" transform="translate(${x},${y}) scale(${s})"><g class="cloudBody">${E(0,0,70,20,'#fff')+E(-40,8,45,15,'#fff')+E(45,6,50,17,'#fff')+E(10,-14,40,18,'#fff')}</g></g>`});
  return `<rect id="skyRect" width="${WORLD_W}" height="740" fill="url(#sky)"/>
  <g id="starsG" opacity="0">${st}</g>
  <g id="sunG2"><circle id="sunHalo" cx="3600" cy="150" r="170" fill="url(#sunG)"/><circle id="sunDisc" cx="3600" cy="150" r="42" fill="#fff6c8"/></g>
  <g id="moonG2" opacity="0"><circle cx="1150" cy="130" r="130" fill="url(#moonG)"/><circle cx="1150" cy="130" r="38" fill="#fdf8e4"/><circle cx="1138" cy="120" r="7" fill="#e3dec2"/><circle cx="1162" cy="142" r="5" fill="#e3dec2"/><circle cx="1155" cy="112" r="3.5" fill="#e3dec2"/></g>
  <g id="cloudsG" opacity=".9">${cl}</g>`;
}
function farLayer(){
  seed(33);let s='';
  // dãy nhà xa + cây xa, mờ theo khí quyển
  for(let x=-20;x<WORLD_W;){const w=rr(70,150),h=rr(190,330);
    const gable=rnd()<.5;
    s+=`<g opacity=".9">`+R(x,BASE-h,w,h,'url(#farG)')+(gable?P(`M${x-6} ${BASE-h} L${x+w/2} ${BASE-h-30} L${x+w+6} ${BASE-h}Z`,'#8a8f9d'):R(x-4,BASE-h-8,w+8,8,'#868c9a'));
    for(let wx=x+10;wx<x+w-14;wx+=24)for(let wy=BASE-h+18;wy<BASE-30;wy+=34)s+=R(wx,wy,10,18,'#6f7686','opacity=".55"');
    s+=`</g>`;x+=w+rr(-6,6);}
  for(let x=60;x<WORLD_W;x+=rr(260,420))s+=E(x,BASE-250,rr(70,110),rr(60,90),'#8c9d93','opacity=".55"')+R(x-4,BASE-250,8,250,'#7b857f','opacity=".6"');
  return `<g id="farG">${s}</g><rect x="0" y="${BASE-300}" width="${WORLD_W}" height="300" fill="#fff" opacity=".08"/>`;
}

/* ---- đường, vỉa hè, lề ---- */
function groundLayer(){
  seed(55);let s='';
  s+=R(0,BASE,WORLD_W,CURB-BASE,'url(#pWalk)');
  s+=R(0,BASE,WORLD_W,10,'rgba(60,40,20,.28)');           // bóng chân tường
  s+=R(0,CURB-6,WORLD_W,6,'rgba(0,0,0,.12)');
  s+=R(0,CURB,WORLD_W,14,'#b9b2a6')+R(0,CURB,WORLD_W,4,'#d8d2c6');     // bó vỉa
  for(let x=0;x<WORLD_W;x+=rr(160,260)){s+=R(x,CURB,rr(50,90),14,rnd()<.5?'#d44a3a':'#ece6da','opacity=".85"')}
  s+=R(0,CURB+14,WORLD_W,WORLD_H-CURB-14,'url(#roadG)')+R(0,CURB+14,WORLD_W,WORLD_H-CURB-14,'url(#pAsph)');
  s+=R(0,CURB+14,WORLD_W,18,'rgba(0,0,0,.22)');            // rãnh nước sát vỉa
  for(let x=0;x<WORLD_W;x+=110)s+=R(x+10,840,64,5,'#f1e6b0','opacity=".8"');
  // vá nhựa, nắp cống
  for(let i=0;i<22;i++){const x=rr(40,4760),y=rr(760,880);s+=E(x,y,rr(20,60),rr(5,12),'#454547','opacity=".5"')}
  for(let i=0;i<7;i++){const x=300+i*640,y=866;s+=E(x,y,28,7,'#2f2f31')+E(x,y,22,4.5,'#4a4a4d')+L(x-18,y,x+18,y,'#2f2f31',1)}
  s+=`<rect id="roadGloss" x="0" y="${CURB+14}" width="${WORLD_W}" height="${WORLD_H-CURB-14}" fill="url(#gloss)" opacity="0"/>`;
  return s;
}

/* ---- vẽ chi tiết tường (loang, ố, bong tróc) ---- */
function plaster(x,y,w,h,sd,opt={}){
  seed(sd*13+5);let s='';
  const n=Math.max(2,Math.floor(w/34));
  for(let i=0;i<n;i++){const sx=x+rr(6,w-14),sl=rr(h*.12,h*.5);s+=R(sx,y+6,rr(4,11),sl,'url(#streakG)')}
  for(let i=0;i<Math.floor(h/35);i++)s+=E(x+rr(0,w),y+rr(0,h),rr(10,38),rr(6,24),rnd()<.65?'#80582a':'#fff0bc',`opacity="${rr(.05,.13).toFixed(2)}"`);
  s+=R(x,y+h-50,w,50,'url(#dampG)');
  for(let i=0;i<4;i++)s+=E(x+rr(6,w-6),y+h-rr(4,26),rr(8,22),rr(3,8),'#587a3a',`opacity="${rr(.18,.36).toFixed(2)}"`);
  if(!opt.nopeel)for(let i=0;i<2;i++){const px=x+rr(10,w-50),py=y+rr(h*.45,h*.8),pw=rr(14,30),ph=rr(10,20);
    s+=P(`M${px} ${py} l${pw*.4} ${-ph*.2} l${pw*.6} ${ph*.1} l${-pw*.1} ${ph*.6} l${-pw*.5} ${ph*.4} l${-pw*.4} ${-ph*.3}Z`,'url(#pBrick)','stroke="#e8d6a0" stroke-width="1.2" opacity=".85"')}
  s+=R(x,y,w,h,'url(#pPlaster)');
  return s;
}

/* ---- khối nhà: tường + mái ---- */
function building(o){
  const top=BASE-o.h;let s='';
  s+=R(4,top,292,o.h,`url(#w${o.tone})`)+plaster(4,top,292,o.h,o.seed);
  s+=R(4,top,9,o.h,'rgba(80,50,10,.13)')+R(287,top,9,o.h,'rgba(80,50,10,.1)');
  (o.lines||[]).forEach(y=>{s+=R(4,y,292,5,'rgba(255,248,210,.55)')+R(4,y+5,292,4,'rgba(70,45,15,.28)')});
  s+=R(4,BASE-24,292,24,'rgba(70,52,30,.3)')+R(4,BASE-26,292,3,'rgba(255,240,190,.35)');
  s+= o.roof==='tile'?tileRoof(top,o.seed):parapet(top,o.year,o.seed);
  return s;
}
function mossBlob(x,y,rx,ry){return E(x,y,rx,ry,'#5f8a3c','opacity=".72"')+E(x+rx*.3,y-ry*.4,rx*.6,ry*.6,'#7aa653','opacity=".6"')}
function tileRoof(top,sd){
  seed(sd*3+1);let s='';
  s+=P(`M-2 ${top+34} L26 ${top-38} L274 ${top-38} L302 ${top+34} Z`,'url(#pRoof)','stroke="#4a2619" stroke-width="2"');
  s+=P(`M-2 ${top+34} L302 ${top+34} L302 ${top+42} L-2 ${top+42}Z`,'#5a3223');
  s+=R(24,top-44,252,8,'#6a3a28','rx="4"');
  for(let i=0;i<7;i++)s+=mossBlob(rr(14,286),top+rr(-30,28),rr(8,20),rr(3,7));
  for(let i=0;i<4;i++)s+=L(rr(40,260),top-38,rr(40,260),top-47,'#6c9a45',2);
  s+=R(10,top+34,280,16,'rgba(60,40,15,.28)');      // bóng mái hắt
  return s;
}
function parapet(top,year,sd){
  seed(sd*7+3);let s='';
  s+=R(0,top-18,300,18,'#e7d19a')+R(-4,top-26,308,9,'#f6e6b4')+R(-4,top-17,308,3,'rgba(70,45,15,.35)');
  s+=R(0,top,300,10,'rgba(70,45,15,.3)');
  for(let x=10;x<292;x+=14)s+=R(x,top-36,6,11,'#e8d49e')+R(x-1,top-37,8,3,'#f6e6b4');
  s+=R(4,top-40,292,5,'#f1e0aa');
  s+=E(150,top-8,28,10,'#f5e4b0','stroke="#9c7b3d" stroke-width="1.5"');
  if(year)s+=T(150,top-4,year,11,'#7a5a28','f-serif');
  for(let i=0;i<5;i++)s+=mossBlob(rr(10,290),top-rr(24,40),rr(6,16),rr(2.5,5));
  s+=`<g stroke="#6ea146" stroke-width="2">${rep(5,()=>{const x=rr(20,280);return L(x,top-42,x+rr(-4,4),top-52,'#6ea146',2)})}</g>`;
  return s;
}

/* ---- cửa sổ ---- */
function plant(x,y,r=8){return R(x-6,y-9,12,9,'#b4572f')+R(x-7,y-11,14,3,'#8a3e20')+E(x,y-17,r,r*.8,'#4c8a3c')+E(x-5,y-21,r*.6,r*.5,'#6ba94b')}
function shutterWin(cx,y,w,h,o={}){
  const tex=o.wood?'url(#pLouW)':'url(#pLouG)',x=cx-w/2;let s='';
  s+=R(x-5,y-5,w+10,h+10,'#f0e0ae','rx="2"')+R(x-5,y+h+4,w+14,5,'#c9b077');
  s+=R(x,y,w,h,'#26180f');
  s+=R(x,y,w,h,'url(#warmWall)','class="litw"');
  if(o.curtain)s+=R(x+2,y+2,w/2-1,h-4,o.curtain,'opacity=".8"')+R(x+w/2,y+2,w/2-2,h-4,o.curtain,'opacity=".55"');
  s+=L(cx,y,cx,y+h,'#26180f',2);
  const mode=o.mode||'closed';
  if(mode==='closed'){s+=R(x,y,w/2,h,tex,'stroke="#14281d" stroke-width="1.2"')+R(x+w/2,y,w/2,h,tex,'stroke="#14281d" stroke-width="1.2"')}
  else if(mode==='half'){s+=R(x+w/2,y,w/2,h,tex,'stroke="#14281d" stroke-width="1.2"')+P(`M${x} ${y} l-10 4 v${h-8} l10 4Z`,tex,'stroke="#14281d"')}
  else{s+=P(`M${x} ${y} l-11 4 v${h-8} l11 4Z`,tex,'stroke="#14281d"')+P(`M${x+w} ${y} l11 4 v${h-8} l-11 4Z`,tex,'stroke="#14281d"')}
  if(o.plant)s+=plant(cx+(o.plantX||0),y+h+3);
  return s;
}
function archWin(cx,y,w,h,o={}){
  const x=cx-w/2,r=w/2;let s='';
  const d=`M${x} ${y+h} V${y+r} A${r} ${r} 0 0 1 ${x+w} ${y+r} V${y+h}Z`;
  s+=P(`M${x-6} ${y+h+4} V${y+r} A${r+6} ${r+6} 0 0 1 ${x+w+6} ${y+r} V${y+h+4}Z`,'#f4e6b9','stroke="#a98a4c" stroke-width="1.5"');
  s+=P(d,'#1f1a2a')+P(d,'url(#warmWall)','class="litw"')+P(d,'url(#glassG)');
  s+=L(cx,y,cx,y+h,'#3b2c1e',2.5)+L(x,y+h*.45,x+w,y+h*.45,'#3b2c1e',2.5)+L(x,y+r,x+w,y+r,'#3b2c1e',1.5);
  s+=P(`M${cx-5} ${y-12} h10 l-3 12 h-4Z`,'#d6bf86','stroke="#a98a4c"');
  s+=R(x-7,y+h+4,w+14,6,'#d9c386');
  if(o.shut)s+=R(x-w*.42,y+4,w*.38,h-2,'url(#pLouG)','stroke="#14281d"')+R(x+w*1.04,y+4,w*.38,h-2,'url(#pLouG)','stroke="#14281d"');
  if(o.plant)s+=plant(cx,y+h+4,7);
  return s;
}
function balcony(x,y,w,o={}){
  let s=R(x-4,y,w+8,7,'#cdbf9e')+R(x-4,y+7,w+8,3,'rgba(60,40,20,.4)');
  s+=R(x,y-30,w,3,'#34302b');s+=R(x,y-30,2.5,30,'#34302b')+R(x+w-2.5,y-30,2.5,30,'#34302b');
  for(let bx=x+7;bx<x+w-4;bx+=8)s+=L(bx,y-28,bx,y,'#34302b',1.6);
  s+=R(x,y-14,w,2,'#34302b');
  if(o.laundry){
    s+=L(x+4,y-60,x+w-4,y-58,'#6b5a44',1.2);
    const cols=['#e36a6a','#f4efe1','#4f8fd1','#f2c14e','#8bc47a','#ffffff'];let cx=x+14;
    cols.forEach((c,i)=>{if(cx>x+w-20)return;const sh=i%2;
      s+=`<g class="sway" style="animation-delay:${(i*.35).toFixed(2)}s">`+(sh?P(`M${cx} ${y-59} h14 l3 6 l-4 2 l-1 -3 v22 h-12 v-22 l-1 3 l-4 -2 l3 -6Z`,c,'stroke="rgba(0,0,0,.2)"'):R(cx,y-59,15,26,c,'stroke="rgba(0,0,0,.2)"'))+`</g>`;cx+=22});
  }
  return s;
}
function bougain(x,y,w,drop=70,sd=9){
  seed(sd);let s='';
  for(let i=0;i<w/5;i++){const px=x+rr(0,w),py=y+rr(-6,10);
    s+=E(px,py,rr(6,11),rr(4,7),'#3f7a3a','opacity=".92"');}
  for(let i=0;i<w/3.2;i++){const px=x+rr(-4,w+4),py=y+rr(-10,6);const dr=rr(0,1);
    s+=C(px,py+rnd()*8,rr(3,5.5),['#e0407f','#f06aa0','#c32a6b','#f48bb5'][Math.floor(rr(0,4))],'opacity=".95"');}
  for(let i=0;i<w/16;i++){const px=x+rr(0,w),len=rr(24,drop);
    s+=`<g class="sway" style="animation-delay:${rr(0,3).toFixed(1)}s">`+L(px,y+4,px+rr(-4,4),y+len,'#3f7a3a',2);
    for(let j=0;j<len/9;j++)s+=C(px+rr(-5,5),y+8+j*9,rr(3,5),['#e0407f','#f06aa0','#c32a6b'][Math.floor(rr(0,3))])+E(px+rr(-7,7),y+10+j*9,4,2.5,'#4c9446');
    s+=`</g>`;}
  return s;
}

/* ---- biển hiệu sơn tay ---- */
function sign(x,y,w,h,o){
  seed(Math.floor(x+y)+3);
  let s=R(x-4,y-4,w+8,h+8,o.frame||'#5a3a1f','rx="3"')+R(x,y,w,h,o.bg,'rx="2"');
  s+=R(x+3,y+3,w-6,h-6,'none',`stroke="${o.rim||o.fg}" stroke-width="1.4" stroke-dasharray="${o.dash||'none'}" opacity=".8" rx="2"`);
  s+=R(x,y,w,h,'url(#pPlaster)','opacity=".9"');
  const ty=y+h*(o.sub?.5:.64);
  s+=`<text x="${x+w/2}" y="${ty}" font-size="${o.size||h*.5}" fill="${o.fg}" text-anchor="middle" class="${o.cls||'f-slab'}" textLength="${w-(o.pad||26)}" lengthAdjust="spacingAndGlyphs" style="paint-order:stroke" stroke="${o.stroke||'rgba(0,0,0,.18)'}" stroke-width="1">${o.text}</text>`;
  if(o.sub)s+=`<text x="${x+w/2}" y="${y+h-7}" font-size="${o.subSize||9}" fill="${o.subFg||o.fg}" text-anchor="middle" class="${o.subCls||'f-cond'}" opacity=".92">${o.sub}</text>`;
  for(let i=0;i<7;i++)s+=E(x+rr(5,w-5),y+rr(4,h-4),rr(2,6),rr(1,3),o.bg,'opacity=".7"');   // sơn bong
  s+=R(x+w*.1,y+h,3,rr(10,22),'rgba(90,50,10,.35)')+R(x+w*.7,y+h,3,rr(6,18),'rgba(90,50,10,.3)');
  return s;
}
function chalk(x,y,w,h,lines,o={}){
  let s=R(x-3,y-3,w+6,h+6,'#7a5230','rx="3"')+R(x,y,w,h,o.bg||'#2b3a32','rx="2"');
  lines.forEach((t,i)=>{s+=T(x+w/2,y+13+i*(o.lh||13),t,o.sz||10,o.fg||'#f6f0d6',o.cls||'f-hand')});
  return s;
}
/* nội thất cửa tiệm */
function interior(x,y,w,h){
  return R(x,y,w,h,'url(#intg)')+R(x,y,w,h,'url(#warmWall)','class="lit"')+R(x,y,w,6,'rgba(0,0,0,.35)')+R(x,y,5,h,'rgba(0,0,0,.25)')+R(x+w-5,y,5,h,'rgba(0,0,0,.25)');
}
function tube(x,y,w){return R(x,y,w,5,'#f6fbff','rx="2.5" stroke="#b9c4cc"')+R(x-4,y-8,w+8,14,'url(#warm)','class="lit" opacity=".5"')}
function bulb(x,y,len=16){return L(x,y-len,x,y,'#222',1.2)+R(x-3,y,6,5,'#555')+C(x,y+9,5,'#ffe9a8')+C(x,y+9,22,'url(#warm)','class="lit"')}
function frameOpen(x,y,w,h){return R(x-8,y-8,w+16,8,'#6a4a2a')+R(x-8,y,8,h,'#6a4a2a')+R(x+w,y,8,h,'#6a4a2a')}

/* ---- cây xà cừ / bằng lăng ---- */
const TREES=[{x:150,k:'x'},{x:900,k:'x'},{x:1800,k:'b'},{x:2700,k:'x'},{x:3300,k:'b'},{x:4200,k:'x'},{x:4650,k:'x'}];
function trunkSvg(t,i){
  seed(i*11+2);
  const x=t.x,by=CURB-8;let s=`<g>`;
  s+=P(`M${x-17} ${by} Q${x-10} ${by-90} ${x-9} ${by-210} Q${x-6} ${by-290} ${x-26} ${by-350} L${x-12} ${by-352} Q${x} ${by-300} ${x+4} ${by-340} L${x+22} ${by-360} Q${x+10} ${by-290} ${x+10} ${by-200} Q${x+12} ${by-90} ${x+19} ${by}Z`,'#4a3524');
  s+=P(`M${x-6} ${by} Q${x-3} ${by-120} ${x-4} ${by-260}`,'none','stroke="#6e5238" stroke-width="3" opacity=".7"');
  for(let j=0;j<9;j++)s+=L(x+rr(-10,10),by-rr(20,250),x+rr(-8,8),by-rr(20,250),'#2e2015',1.5,'opacity=".6"');
  s+=E(x,by+2,30,6,'rgba(0,0,0,.28)')+mossBlob(x-6,by-16,8,4);
  return s+`</g>`;
}
function canopySvg(t,i){
  seed(i*17+4);
  const x=t.x,cy=240;let s='';
  const base=t.k==='b'?['#3d6f3a','#4f8a46','#63a255']:['#2c5a35','#3b7544','#52934f'];
  s+=`<g class="treeSway" style="animation-delay:${-i*1.3}s;transform-origin:${x}px ${cy+120}px">`;
  for(let j=0;j<34;j++){const a=rnd()*Math.PI*2,rad=Math.sqrt(rnd())*190;
    const px=x+Math.cos(a)*rad*1.15,py=cy+Math.sin(a)*rad*.58;
    s+=E(px,py,rr(34,64),rr(24,42),base[Math.floor(rnd()*3)],`opacity="${rr(.62,.92).toFixed(2)}"`)}
  for(let j=0;j<22;j++){const a=rnd()*Math.PI*2,rad=Math.sqrt(rnd())*170;
    s+=E(x+Math.cos(a)*rad*1.1,cy+Math.sin(a)*rad*.52-14,rr(16,30),rr(10,18),'#8fc271','opacity=".5"')}
  if(t.k==='b')for(let j=0;j<46;j++){const a=rnd()*Math.PI*2,rad=Math.sqrt(rnd())*185;
    s+=C(x+Math.cos(a)*rad*1.1,cy+Math.sin(a)*rad*.58,rr(3,6),rnd()<.5?'#a46fcf':'#c79be6','opacity=".95"')}
  for(let j=0;j<10;j++)s+=L(x+rr(-110,110),cy+rr(40,100),x+rr(-110,110),cy+rr(100,160),'#2c5a35',2,'opacity=".6"');
  return s+`</g>`;
}

/* ---- cột điện, dây điện chằng chịt, đèn đường ---- */
const POLES=[600,1200,2100,3000,3600,4500];
const LAMPS=[450,1350,2250,3150,4050];
function poleSvg(x,i){
  const by=CURB-4;let s='';
  s+=R(x-6,170,12,by-170,'#8e8a82')+R(x-6,170,4,by-170,'#b5b1a8')+R(x+2,170,4,by-170,'#6d6a63');
  for(let y=210;y<by;y+=46)s+=L(x-6,y,x+6,y+8,'#6d6a63',1.2);
  s+=R(x-44,188,88,6,'#5d4b36')+R(x-30,214,60,5,'#5d4b36');
  [-40,-22,22,40].forEach(dx=>s+=R(x+dx-2,180,4,8,'#3b6b52'));
  [-26,0,26].forEach(dx=>s+=R(x+dx-2,206,4,8,'#3b6b52'));
  if(i===2)s+=R(x+8,290,34,46,'#4f5b52','stroke="#2f372f" stroke-width="2"')+R(x+12,296,26,10,'#33403a')+L(x+25,336,x+25,360,'#222',2);   // biến áp
  if(i%2===0)s+=R(x-4,360,8,22,'#c9bfa4')+T(x,377,'28','8','#444','f-cond');
  s+=E(x,by+2,12,3,'rgba(0,0,0,.3)');
  return s;
}
function wiresSvg(){
  seed(71);let s='';
  const pts=[0,...POLES,WORLD_W];
  const ys=[188,194,206,214];
  for(let i=0;i<pts.length-1;i++){
    const a=pts[i],b=pts[i+1],w=b-a;
    [[188,-44],[188,-30],[188,30],[188,44],[214,-26],[214,0],[214,26]].forEach(([y,dx],k)=>{
      const sag=rr(22,54)*(w/600);
      const x1=a+(i===0?0:dx),x2=b+(i===pts.length-2?0:dx);
      s+=`<path d="M${x1} ${y+(i===0?rr(20,60):0)} Q${(x1+x2)/2} ${y+sag+rr(0,20)} ${x2} ${y+(i===pts.length-2?rr(20,60):0)}" fill="none" stroke="#1c1815" stroke-width="${k%3?1.4:2.1}" opacity=".88"/>`});
  }
  // cuộn dây rối ở các cột (thập niên 90 mạng nhện)
  POLES.forEach((x,i)=>{
    for(let j=0;j<6;j++){const y=rr(214,300);s+=`<path d="M${x+rr(-30,30)} ${y} q${rr(-30,30)} ${rr(10,50)} ${rr(-50,50)} ${rr(18,60)} t${rr(-40,40)} ${rr(10,30)}" fill="none" stroke="#1c1815" stroke-width="${rr(1,1.8).toFixed(1)}" opacity=".78"/>`}
    s+=`<ellipse cx="${x+14}" cy="250" rx="${rr(18,30)}" ry="${rr(8,14)}" fill="none" stroke="#1c1815" stroke-width="2" opacity=".7"/>`;
  });
  // dây thả tới nhà
  for(let i=0;i<14;i++){const px=POLES[i%POLES.length],tx=X0+i*SLOT+rr(40,260);
    s+=`<path d="M${px+(i%2?20:-20)} 214 Q${(px+tx)/2} ${rr(300,360)} ${tx} ${rr(400,470)}" fill="none" stroke="#1c1815" stroke-width="1.2" opacity=".7"/>`}
  return s;
}
function lampSvg(x,i){
  const by=CURB-6;let s='';
  s+=R(x-3,300,6,by-300,'#4a5a4d')+R(x-7,by-14,14,14,'#3b473e')+R(x-9,by-3,18,5,'#2f3a32');
  s+=P(`M${x} 300 Q${x} 262 ${x+36} 254`,'none','stroke="#4a5a4d" stroke-width="5" stroke-linecap="round"');
  s+=P(`M${x+16} 256 L${x+56} 256 L${x+48} 276 L${x+24} 276Z`,'#c9a24a','stroke="#6a521e" stroke-width="2"');
  s+=R(x+28,276,16,5,'#fff3b3')+E(x+36,282,10,5,'#ffeaa0','class="lampBulb"');
  s+=`<circle class="lampHalo" cx="${x+36}" cy="284" r="70" fill="url(#warm)"/>`;
  s+=E(x,by+4,14,3,'rgba(0,0,0,.28)');
  return s;
}
/* ---- hai đầu phố (đệm trái & phải) ---- */
function padLeft(){
  seed(91);let s=`<g transform="translate(0,0)">`;
  s+=R(10,BASE-240,250,240,'url(#wC)')+plaster(10,BASE-240,250,240,91)+R(10,BASE-24,250,24,'rgba(70,52,30,.3)')+parapet(BASE-240,'1951',92);
  s+=shutterWin(80,BASE-190,44,66,{mode:'half',plant:1})+shutterWin(190,BASE-190,44,66,{mode:'open',curtain:'#d98a8a'});
  s+=R(70,BASE-130,120,106,'#2d1d12')+R(76,BASE-124,50,100,'url(#pLouW)')+R(134,BASE-124,50,100,'url(#pLouW)')+R(70,BASE-130,120,6,'#c9b077');
  s+=`</g>`;return s;
}
function padRight(){
  seed(97);let s='';const x=4510;
  s+=R(x,BASE-300,280,300,'url(#wP)')+plaster(x,BASE-300,280,300,97)+R(x,BASE-24,280,24,'rgba(70,52,30,.3)');
  s+=`<g transform="translate(${x-6},0) scale(.96,1)">`+tileRoof(BASE-300,97)+`</g>`;
  s+=shutterWin(x+70,BASE-240,46,70,{mode:'closed',wood:1})+shutterWin(x+200,BASE-240,46,70,{mode:'half',plant:1,wood:1});
  s+=shutterWin(x+70,BASE-140,46,70,{mode:'open',curtain:'#e4d27a',wood:1})+shutterWin(x+200,BASE-140,46,70,{mode:'closed',wood:1});
  s+=R(x+110,BASE-130,60,106,'#2d1d12')+R(x+114,BASE-126,24,100,'url(#pLouW)')+R(x+142,BASE-126,24,100,'url(#pLouW)');
  // trạm xe buýt/biển báo + thùng rác xanh
  s+=R(x+222,BASE-130,6,140,'#6d6a63')+R(x+196,BASE-150,58,34,'#2d62a8','rx="3"')+T(x+225,BASE-128,'BUÝT','13','#fff','f-slab');
  s+=R(x+30,BASE-12,34,40,'#3c7a55','rx="4"')+R(x+28,BASE-16,38,6,'#2c5c40');
  return s;
}
