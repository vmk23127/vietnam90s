'use strict';
/* ===== Người, xe đạp Thống Nhất, Honda Cub, gánh hàng rong ===== */
const SKIN=['#f0c9a0','#e3b184','#d99f73','#f2d2b0'];
const HAIRS=['#1b1410','#2a1c14','#3a2a1e','#161616'];
const nonla=(y=-68)=>`<g class="nonla"><path d="M-21 ${y} L0 ${y-24} L21 ${y} Q0 ${y+5} -21 ${y}Z" fill="#e9d79f" stroke="#b79a52" stroke-width="1.2"/><path d="M-12 ${y-8} Q0 ${y-3} 12 ${y-8}" stroke="#b79a52" fill="none"/><path d="M-9 ${y+2} L-6 ${y+12} M9 ${y+2} L6 ${y+12}" stroke="#a23a3a" stroke-width="1"/></g>`;
const coat=(w=19)=>`<g class="coat"><path d="M-12 -58 Q0 -76 12 -58 L${w+4} -8 Q0 -2 -${w+4} -8Z" fill="rgba(238,208,86,.78)" stroke="rgba(160,130,30,.7)" stroke-width="1"/><path d="M-12 -58 L-${w+16} -26 L-${w-2} -22Z M12 -58 L${w+16} -26 L${w-2} -22Z" fill="rgba(238,208,86,.6)" stroke="rgba(160,130,30,.6)" stroke-width=".8"/><circle cx="0" cy="-66" r="11" fill="rgba(238,208,86,.55)" stroke="rgba(160,130,30,.5)"/></g>`;
/* người đứng/đi/ngồi. gốc (0,0) là chân. */
function person(o={}){
  const sk=o.skin||SKIN[0],sh=o.shirt||'#4b7bb5',pn=o.pants||'#2f2f3a',hr=o.hair||HAIRS[0];
  const pose=o.pose||'stand';let s='';
  if(pose==='bust'){
    s+=R(-9,-56,18,56,sh,'rx="5"')+L(-9,-52,-14,-30,sh,5)+L(9,-52,14,-30,sh,5)+C(-14,-29,3,sk)+C(14,-29,3,sk);
    s+=R(-3,-62,6,8,sk)+C(0,-68,8,sk)+P('M-8.5 -70 Q0 -82 8.5 -70 Q4 -74 -8.5 -70Z',hr);
  }else if(pose==='sit'){
    s+=R(-8,-24,16,24,pn,'opacity="0"');
    s+=P(`M-8 -24 h20 l0 7 h-20Z`,pn)+R(10,-24,6,24,pn)+E(14,1,7,3,'#222')+R(-9,-52,18,30,sh,'rx="5"');
    s+=L(-8,-48,6,-34,sh,5)+L(8,-48,18,-36,sh,5)+C(7,-34,3,sk)+C(19,-36,3,sk);
    s+=R(-3,-58,6,8,sk)+C(0,-64,8,sk)+P('M-8.5 -66 Q0 -78 8.5 -66 Q4 -70 -8.5 -66Z',hr);
  }else{
    const up=pose==='cheer';
    s+=`<g class="legA" style="transform-origin:0 -34px">`+R(-6,-34,5.5,32,pn)+E(-3,-1,6,3,'#222')+`</g><g class="legB" style="transform-origin:0 -34px">`+R(.5,-34,5.5,32,pn)+E(3.5,-1,6,3,'#222')+`</g>`;
    s+=R(-9,-60,18,30,sh,'rx="5"');
    if(up){s+=L(-8,-56,-14,-84,sh,5)+L(8,-56,14,-84,sh,5)+C(-14,-86,3,sk)+C(14,-86,3,sk)}
    else s+=`<g class="armA" style="transform-origin:-8px -56px">`+L(-8,-56,-11,-34,sh,5)+C(-11,-32,3,sk)+`</g><g class="armB" style="transform-origin:8px -56px">`+L(8,-56,11,-34,sh,5)+C(11,-32,3,sk)+`</g>`;
    s+=R(-3,-66,6,8,sk)+C(0,-72,8,sk)+P('M-8.5 -74 Q0 -86 8.5 -74 Q4 -78 -8.5 -74Z',hr);
    if(o.scarf)s+=P('M-8 -62 L8 -62 L2 -50 L-2 -50Z','#d22a2a');
    if(o.hat)s+=nonla(-76);
    if(o.coat)s+=coat();
  }
  if(pose==='bust'||pose==='sit'){if(o.hat)s+=nonla(pose==='sit'?-70:-74)}
  return `<g ${o.tf?`transform="${o.tf}"`:''}>${s}</g>`;
}
function walker(o){
  return `<g class="walk" style="animation-duration:${o.dur||.9}s">${person(Object.assign({pose:'stand'},o))}</g>`;
}
/* thân người ngồi trên xe: dùng cho xe đạp/xe máy */
function rider(o){
  const sk=o.skin||SKIN[1],sh=o.shirt||'#e8e1c8',hr=o.hair||HAIRS[0];let s='';
  s+=P(`M-6 -34 L14 -52 L20 -48 L2 -26Z`,o.pants||'#3b4256');   // đùi
  s+=`<g class="pedal">`+L(14,-50,22,-20,o.pants||'#3b4256',5)+E(24,-16,7,3,'#222')+`</g>`;
  s+=P(`M-10 -34 Q-12 -64 4 -78 L14 -74 Q10 -58 8 -34Z`,sh);
  s+=L(8,-72,28,-54,sh,5)+C(30,-52,3,sk);
  s+=R(2,-86,7,10,sk)+C(7,-92,8.5,sk)+P('M-1.5 -94 Q7 -105 16 -94 Q10 -98 -1.5 -94Z',hr);
  if(o.hat)s+=`<g transform="translate(7,0)">${nonla(-92)}</g>`;
  if(o.coat)s+=`<g class="coat"><path d="M2 -88 Q16 -92 20 -70 L-34 -26 Q-28 -48 -12 -64Z" fill="rgba(238,208,86,.8)" stroke="rgba(160,130,30,.7)"/><path d="M10 -78 L30 -54 L14 -50Z" fill="rgba(238,208,86,.65)"/><circle cx="7" cy="-92" r="11" fill="rgba(238,208,86,.5)"/></g>`;
  return s;
}
function wheel(cx,cy,r,spokes=16){
  let s=`<g class="wheel"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#161616" stroke-width="3.5"/><circle cx="${cx}" cy="${cy}" r="${r-2.5}" fill="none" stroke="#b6b6b6" stroke-width="1"/>`;
  for(let i=0;i<spokes;i++){const a=i/spokes*Math.PI*2;s+=L(cx,cy,cx+Math.cos(a)*(r-3),cy+Math.sin(a)*(r-3),'#9a9a9a',.7)}
  return s+C(cx,cy,3,'#555')+`</g>`;
}
function bicycle(o={}){
  const wr=27;let s='';
  s+=wheel(-40,-wr,wr)+wheel(46,-wr,wr);
  s+=`<path d="M-40 -27 L-12 -58 L24 -58 L46 -27 M-12 -58 L2 -27 L24 -58 M-40 -27 L2 -27 M2 -27 L-12 -58" fill="none" stroke="#141414" stroke-width="3.2" stroke-linejoin="round"/>`;
  s+=L(24,-58,36,-76,'#141414',3)+L(28,-78,46,-76,'#141414',3.2)+L(46,-76,46,-52,'#141414',2.5)+L(-14,-58,-16,-66,'#141414',3)+R(-26,-69,22,6,'#1a1a1a','rx="3"');
  s+=R(-50,-58,34,4,'#222')+R(-48,-70,2,14,'#333');     // baga sau
  s+=P(`M-66 -27 A27 27 0 0 1 -14 -27`,'none','stroke="#aaa" stroke-width="2" transform="translate(26,-8)"')+C(2,-27,7,'none','stroke="#999" stroke-width="2"');
  s+=C(44,-78,3,'#d9d9d9');
  if(!o.norider)s+=rider(o);
  return s;
}
function cub(o={}){
  let s='';
  s+=wheel(-46,-20,20,14).replace('stroke-width="3.5"','stroke-width="6"')+wheel(50,-20,20,14).replace('stroke-width="3.5"','stroke-width="6"');
  s+=P('M-60 -42 Q-62 -52 -44 -52 L-14 -52 Q-6 -40 -2 -30 L30 -30 Q38 -46 40 -62 L52 -64 L58 -36 L50 -20 L40 -20 L28 -24 L-34 -24 L-44 -28Z','#2f8a52','stroke="#145b33" stroke-width="1.5"');
  s+=P('M30 -28 Q36 -54 36 -70 L44 -72 L56 -30Z','#f2ede0','stroke="#c9c3ac"');         // yếm trắng
  s+=R(-34,-58,52,9,'#161616','rx="4"');            // yên
  s+=R(-64,-48,16,6,'#2a2a2a','rx="2"')+C(-66,-44,3,'#d22');                    // đuôi + đèn hậu
  s+=L(46,-68,48,-86,'#222',3)+L(40,-88,58,-86,'#222',4);                       // ghi đông
  s+=C(55,-71,8,'#fff3c0','stroke="#555" stroke-width="2"')+`<circle class="cubLight" cx="55" cy="-71" r="5.4" fill="#fff9d0"/>`;
  s+=P('M-30 -22 L-8 -22 L-10 -16 L-34 -16Z','#8d8d8d');                         // ống pô
  s+=C(52,-86,2.5,'#bbb');
  s+=`<g transform="translate(-10,0) scale(.96)">${rider(Object.assign({pants:'#4a5575',shirt:'#f0ead4'},o))}</g>`;
  return s;
}
/* gánh hàng rong: người gánh + quang gánh */
function vendor(o={}){
  let s=`<g class="gaitBob">`;
  s+=`<g class="legA" style="transform-origin:0 -36px">`+R(-6,-36,6,34,'#3a3a46')+E(-3,-1,7,3,'#222')+`</g><g class="legB" style="transform-origin:0 -36px">`+R(1,-36,6,34,'#3a3a46')+E(4,-1,7,3,'#222')+`</g>`;
  s+=R(-10,-64,20,31,'#8b5a3c','rx="6"')+R(-10,-48,20,4,'#6b3f26');
  s+=`<g class="poleSway">`+L(-66,-62,70,-58,'#9a7a3a',4)+L(-66,-62,-66,-24,'#6a5230',1.4)+L(-50,-62,-50,-24,'#6a5230',1.4)+L(54,-58,54,-22,'#6a5230',1.4)+L(70,-58,70,-22,'#6a5230',1.4);
  s+=P('M-72 -26 Q-58 -8 -44 -26Z','#7a5a30','stroke="#4a3418"')+R(-72,-44,30,18,'#d8d3c4','rx="4" stroke="#8f8a78"')+R(-70,-48,26,5,'#8f8a78');
  s+=P('M48 -24 Q62 -6 76 -24Z','#7a5a30','stroke="#4a3418"')+R(46,-44,32,20,'#b24b2a','rx="3"')+E(62,-44,14,4,'#e7c26a')+`<g class="steam"><path d="M56 -50 q-4 -10 2 -16 q6 -6 0 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/></g>`+`</g>`;
  s+=R(-3,-70,6,8,SKIN[2])+C(0,-76,8,SKIN[2])+P('M-8.5 -78 Q0 -90 8.5 -78 Q4 -82 -8.5 -78Z','#1b1410')+nonla(-80)+`<g class="coat" transform="translate(0,2)"><path d="M-14 -62 Q0 -86 14 -62 L24 -6 Q0 0 -24 -6Z" fill="rgba(238,208,86,.78)" stroke="rgba(160,130,30,.7)"/></g>`;
  return s+`</g>`;
}
function oldMan(){      // bác ngồi uống trà
  return `<g>`+person({pose:'sit',skin:SKIN[2],shirt:'#d7d2c2',pants:'#4d4a3c',hair:'#cfcfcf'})+`</g>`;
}
