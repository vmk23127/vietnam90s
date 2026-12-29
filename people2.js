'use strict';
/* ===== Con người, hàng rong, thú cưng cho hệ thống đời sống (Life) ===== */
const NS='http://www.w3.org/2000/svg';
const TOPS=['#4b7bb5','#c25a7a','#6a8a52','#d9a84a','#8a6ab0','#b4543a','#3f8a8a','#e8e0cc','#a05a3a','#5a6a9a'];
const BOTS=['#2a2a36','#3a3a3a','#4a3a2a','#2f3f5f','#503a3a'];
const pickA=a=>a[Math.floor(Math.random()*a.length)];
/* thân người dạng "hm": các lớp .lgA/.lgB/.armA/.armB/.n/.up/.cl/.um để CSS điều khiển tư thế */
function humanSvg(o={}){
  const sk=o.sk||SKIN[0],hc=o.hc||HAIRS[0],top=o.top||'#4b7bb5',bot=o.bot||'#2f2f3a',bt=o.bt||'pants';
  const hr=o.kid?10.5:8.2,hy=o.kid?-71:-74;
  const leg=(dx,cls)=>{let g=`<g class="${cls}" style="transform-origin:${dx+3}px -34px">`;
    if(bt==='pants')g+=R(dx,-34,6,32,bot)+E(dx+3,-1.5,6.5,3,'#222');
    else if(bt==='shorts')g+=R(dx,-34,6,17,bot)+R(dx+.6,-18,4.8,16,sk)+E(dx+3,-1.5,6.5,3,'#e9e9e9');
    else g+=R(dx+.6,-26,4.8,24,sk)+E(dx+3,-1.5,6.5,3,'#222');
    return g+'</g>'};
  let s='';
  if(o.pack)s+=R(-17,-62,10,24,o.pack,'rx="3" stroke="rgba(0,0,0,.3)"');
  s+=leg(-6.5,'lgA')+leg(.5,'lgB');
  s+=R(-9,-62,18,30,top,'rx="5"');
  if(bt==='skirt')s+=P('M-10 -38 L10 -38 L13 -20 L-13 -20Z',bot);
  if(o.vest)s+=R(-9,-60,18,26,o.vest,'rx="4"')+R(-9,-50,18,3,'#fff6c0');
  if(o.scarf)s+=P('M-8 -63 L8 -63 L1 -46 L-1 -46Z','#d22a2a')+C(0,-62,2.6,'#b81e1e');
  const arm=(sx,cls)=>{const d=sx<0?-3:3;return `<g class="${cls}" style="transform-origin:${sx}px -58px">`+L(sx,-58,sx+d,-36,top,5)+C(sx+d,-33.5,3,sk)+`</g>`};
  s+=`<g class="n">`+arm(-8,'armA')+arm(8,'armB')+`</g>`;
  s+=`<g class="up">`+L(-8,-58,-13,-80,top,5)+L(-13,-80,-2,-91,top,5)+L(8,-58,13,-80,top,5)+L(13,-80,2,-91,top,5)+C(-1.5,-91,3,sk)+C(1.5,-91,3,sk)+`</g>`;
  s+=R(-3,-68,6,8,sk)+C(0,hy,hr,sk);
  const hs=o.hair||'short';
  if(hs!=='bald'){
    s+=P(`M${-hr-.5} ${hy} Q0 ${hy-hr-6} ${hr+.5} ${hy} Q${hr*.4} ${hy-hr*.5} ${-hr-.5} ${hy}Z`,hc);
    if(hs==='pony')s+=`<g class="ptail">`+E(-hr-3,hy+3,3.5,9,hc)+`</g>`;
    if(hs==='bun')s+=C(-2,hy-hr-3,5,hc);
    if(hs==='bob')s+=R(-hr-1,hy-2,3.5,11,hc)+R(hr-2.5,hy-2,3.2,9,hc);
    if(hs==='long')s+=R(-hr-1,hy-3,5,24,hc,'rx="2"');
    if(hs==='grey')s+=P(`M${-hr-.5} ${hy} Q0 ${hy-hr-6} ${hr+.5} ${hy} Q${hr*.4} ${hy-hr*.5} ${-hr-.5} ${hy}Z`,'#d8d8d8');
  }
  s+=C(hr*.45,hy+.5,1.1,'#222');
  if(o.hat==='nonla')s+=`<g class="hat">`+nonla(hy-3)+`</g>`;
  if(o.hat==='cap')s+=`<g class="hat">`+P(`M${-hr-1} ${hy-2} Q0 ${hy-hr-9} ${hr+1} ${hy-2} L${hr+7} ${hy} L${-hr-1} ${hy}Z`,o.capc||'#3a5a8a')+`</g>`;
  if(o.basket)s+=`<g class="bsk">`+E(-11,-27,8,4.5,'#b88a4a')+P('M-19 -27 Q-11 -42 -3 -27','none','stroke="#8a6a2a" stroke-width="1.6"')+E(-11,-29,6,2.5,'#6bb04a')+`</g>`;
  if(o.sling)s+=L(-8,-60,8,-34,'#6a4a2a',2)+R(2,-39,11,10,'#8a5a30','rx="2"');
  if(o.pole){
    const g=o.goods||'rau',col={rau:['#4f9a3c','#7ac24a'],trai:['#f28c1c','#e8c83a'],tauphu:['#d8d3c4','#b24b2a'],xoi:['#4f9a3c','#f3eed8'],lantern:['#8a5a30','#b87a3a']}[g];
    s+=`<g class="poleSway">`+L(-72,-66,74,-62,'#9a7a3a',4)+L(-58,-66,-58,-26,'#6a5230',1.2)+L(-44,-66,-44,-26,'#6a5230',1.2)+L(54,-62,54,-24,'#6a5230',1.2)+L(68,-62,68,-24,'#6a5230',1.2);
    s+=P('M-64 -28 Q-51 -8 -38 -28Z','#7a5a30','stroke="#4a3418"')+E(-51,-28,14,5,col[0])+rep(5,i=>C(-60+i*5,-31-(i%2)*2,3.2,col[1]));
    s+=P('M50 -26 Q61 -6 72 -26Z','#7a5a30','stroke="#4a3418"')+E(61,-26,12,5,col[1])+rep(4,i=>C(54+i*5,-29-(i%2)*2,3,col[0]));
    if(g==='tauphu')s+=`<g class="steam"><path d="M58 -34 q-4 -10 2 -16 q6 -6 0 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/></g>`;
    if(g==='lantern')s+=L(74,-62,74,-48,'#333',1)+E(74,-40,7,9,'#d52f25','stroke="#7a1410"')+E(74,-40,7,9,'url(#warm)','class="lit" opacity=".9"')+C(74,-40,36,'url(#warm)','class="lit" opacity=".55"');
    s+=`</g>`;
  }
  s+=`<g class="cl"><path d="M-13 -62 Q0 -86 13 -62 L23 -6 Q0 0 -23 -6Z" fill="rgba(238,208,86,.8)" stroke="rgba(160,130,30,.7)"/><path d="M-13 -62 L-30 -28 L-17 -24Z M13 -62 L30 -28 L17 -24Z" fill="rgba(238,208,86,.62)"/><circle cx="0" cy="${hy}" r="${hr+3}" fill="rgba(238,208,86,.5)" stroke="rgba(160,130,30,.5)"/></g>`;
  const uc=o.umc||pickA(['#222','#2a3a6a','#7a2a2a','#2f5a3a']);
  s+=`<g class="um">`+L(10,-34,10,-100,'#444',1.8)+P('M-26 -98 Q10 -142 46 -98 Q28 -104 10 -99 Q-8 -104 -26 -98Z',uc,'stroke="rgba(0,0,0,.4)"')+L(10,-99,-10,-104,'rgba(255,255,255,.15)',1)+L(10,-99,30,-104,'rgba(255,255,255,.15)',1)+`</g>`;
  return s;
}
function dogSvg(c='#b98a4e'){
  return `<g class="beast">`+L(-14,-14,-17,-2,'#7a5a2e',3.6,'class="dl dl1"')+L(-8,-12,-9,-1,c,3.6,'class="dl dl2"')+
   `<g class="tail" style="transform-origin:-17px -20px"><path d="M-17 -20 Q-27 -28 -24 -35" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>`+
   E(0,-17,17,8,c)+E(8,-16,8,7,'rgba(255,255,255,.18)')+L(10,-13,12,-1,'#7a5a2e',3.6,'class="dl dl3"')+L(15,-12,17,-1,c,3.6,'class="dl dl4"')+
   P('M13 -23 L17 -31 L21 -24Z','#5a3a1a')+E(20,-24,7.5,6.5,c)+E(26,-22,4,3,'#2a1f18')+C(21,-26,1,'#111')+P('M17 -28 l-3 -7 l7 3Z','#6a4a22')+R(18,-19,6,2,'#c9344a')+`</g>`;
}
function catSvg(c='#c98a4a'){
  return `<g class="beast">`+L(-8,-8,-9,-1,c,3,'class="dl dl1"')+L(-3,-8,-3,-1,c,3,'class="dl dl2"')+
   `<g class="tail" style="transform-origin:-10px -11px"><path d="M-10 -11 Q-23 -13 -18 -28" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`+
   E(0,-11,10,6,c)+L(5,-8,6,-1,c,3,'class="dl dl3"')+L(9,-8,9,-1,c,3,'class="dl dl4"')+C(11,-15,5,c)+P('M7 -19 L9 -25 L12 -19Z',c)+P('M11 -19 L14 -25 L16 -18Z',c)+C(13,-15.5,.9,'#111')+path_('M-6 -14 q3 -3 6 0','rgba(0,0,0,.25)')+`</g>`;
}
function path_(d,s){return `<path d="${d}" fill="none" stroke="${s}" stroke-width="1.4"/>`}
/* xe đạp hàng rong (bánh mì / kem / xôi) */
function bikeVendorSvg(o={}){
  const kind=o.goods||'banhmi';
  let s=bicycle({shirt:o.shirt||'#e8e1c8',hat:1,coat:1,skin:SKIN[2]});
  if(kind==='kem')s+=R(-58,-104,48,38,'#3a8ad8','rx="3" stroke="#1d4f8a" stroke-width="1.5"')+R(-58,-104,48,8,'#f6f0dc')+C(-34,-84,8,'#f4a8c8','stroke="#a85a7a"')+P('M-40 -80 L-34 -66 L-28 -80Z','#e0b070','stroke="#8a6a30"')+T(-34,-97,'KEM','8','#1d4f8a','f-slab');
  else if(kind==='xoi')s+=E(-34,-96,28,16,'#c9a050','stroke="#8a6a30" stroke-width="2"')+E(-34,-102,22,8,'#f3eed8')+`<g class="steam"><path d="M-34 -108 q-4 -10 2 -16 q6 -6 0 -14" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/></g>`;
  else s+=R(-58,-108,48,42,'#f4f4ee','rx="3" stroke="#8a8470" stroke-width="1.5"')+R(-58,-108,48,8,'#c9322a')+T(-34,-82,'BÁNH MÌ','9','#a3231d','f-slab')+rep(3,i=>E(-48+i*14,-70,6,3,'#e2a640'));
  return s;
}
function cleanerSvg(){
  let s=`<g transform="translate(-58,0)">`+R(-26,-44,46,32,'#2f7a4a','rx="3" stroke="#17502c" stroke-width="2"')+R(-28,-48,50,6,'#256a3e')+rep(2,i=>`<g class="wheel"><circle cx="${-14+i*28}" cy="-8" r="9" fill="none" stroke="#222" stroke-width="3.5"/>${L(-14+i*28,-8,-14+i*28,-16,'#888',1)+L(-14+i*28,-8,-6+i*28,-8,'#888',1)}</g>`)+L(20,-40,40,-56,'#6a4a2a',3)+`</g>`;
  s+=humanSvg({top:'#f08a2a',vest:'#f08a2a',bot:'#3a3f4a',hat:'nonla',hair:'short',sk:SKIN[2]});
  s+=`<g class="broom" style="transform-origin:14px -36px">`+L(14,-36,30,-4,'#8a6a3a',2.6)+P('M24 -8 L44 -8 L48 4 L20 4Z','#c9a85a','stroke="#8a6a3a"')+rep(6,i=>L(24+i*4,-2,23+i*4.6,5,'#8a6a3a',.9))+`</g>`;
  return s;
}
const ROPE_SVG=`<g class="rope"><path d="M-64 0 Q0 -92 64 0" fill="none" stroke="#e8c050" stroke-width="2.6" stroke-linecap="round"/></g>`;
const CAU_SVG=`<g><circle r="3" fill="#f6f0d6" stroke="#aaa" stroke-width=".6"/><path d="M-1 -3 l-3 -7 M0 -3 l0 -8 M1 -3 l3 -7" stroke="#d63a3a" stroke-width="1.6" stroke-linecap="round"/></g>`;
