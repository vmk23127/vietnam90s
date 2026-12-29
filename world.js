'use strict';
/* ===== Lắp ráp thế giới + diễn viên chuyển động (xe đạp, Honda Cub, người đi bộ, gánh hàng) ===== */
const SH_H=[360,350,430,360,400,370,330,350,340,340,350,360,340,330];
const ACTORS=[
  {id:'cy1',kind:'cyc',x:380,y:812,v:62,sc:.92,o:{shirt:'#d9cfae',hat:1,coat:1}},
  {id:'cy2',kind:'cyc',x:3100,y:852,v:-54,sc:1.08,o:{shirt:'#6b86b3',skin:SKIN[2],hat:1,coat:1}},
  {id:'cy3',kind:'cyc',x:1650,y:818,v:46,sc:.92,o:{shirt:'#f3efe2',skin:SKIN[0],hat:1,coat:1}},
  {id:'cy4',kind:'cyc',x:4300,y:856,v:-72,sc:1.08,o:{shirt:'#b6544a',hat:1,coat:1}},
  {id:'cub',kind:'cub',x:-220,y:832,v:118,sc:1.02,o:{shirt:'#efe8d2',hat:0,coat:1}}
];
function actorSvg(a){
  if(a.kind==='cyc')return `<g class="act-bike">${bicycle(a.o)}</g>`;
  if(a.kind==='cub')return `<g class="act-cub">${cub(a.o)}</g>`;
  if(a.kind==='vendor')return `<g class="walk" style="animation-duration:.8s">${vendor(a.o)}</g>`;
  return `<g class="walk" style="animation-duration:${(.8+Math.abs(a.v)/90).toFixed(2)}s">${person(a.o)}</g>`;
}
function buildWorld(){
  let s=defs()+`<g id="gBack">${skyLayer()}</g><g id="gFar">${farLayer()}</g>`+groundLayer();
  s+=safe(padLeft,'padL');
  SHOPS.forEach((sh,i)=>{s+=`<g id="sh${i}" class="shopg" transform="translate(${X0+i*SLOT},0)">${safe(()=>shopArt[i](),'shop'+i)}</g>`});
  s+=safe(padRight,'padR');
  s+=`<g id="gShut">`+SHOPS.map((sh,i)=>`<g class="shut" id="shut${i}"><rect x="${X0+i*SLOT+10}" y="${BASE-185}" width="280" height="185" fill="#8d959b" stroke="#3a3f44" stroke-width="3"/>${rep(20,k=>`<rect x="${X0+i*SLOT+10}" y="${BASE-181+k*9}" width="280" height="3" fill="#6c747a"/>`)}<rect x="${X0+i*SLOT+10}" y="${BASE-190}" width="280" height="9" fill="#555b60"/></g>`).join('')+`</g>`;
  s+=`<g id="ropeG" style="opacity:0">${ROPE_SVG}</g><g id="walkL"></g>`;
  s+=POLES.map((x,i)=>safe(()=>poleSvg(x,i),'pole')).join('')+LAMPS.map((x,i)=>safe(()=>lampSvg(x,i),'lamp')).join('')+TREES.map((t,i)=>safe(()=>trunkSvg(t,i),'trunk')).join('');
  s+=`<g id="roadL">`+ACTORS.filter(a=>a.kind==='cyc'||a.kind==='cub').sort((p,q)=>p.y-q.y).map(a=>`<g id="a_${a.id}">${safe(()=>actorSvg(a),a.id)}</g>`).join('')+`</g>`;
  s+=`<g id="gFore"><g id="wireG">${safe(wiresSvg,'wires')}</g>`+TREES.map((t,i)=>safe(()=>canopySvg(t,i),'canopy')).join('')+`</g>`;
  // lớp bấm: highlight + nhãn
  s+=`<g id="hitL">`+SHOPS.map((sh,i)=>{
    const x=X0+i*SLOT+2,top=BASE-SH_H[i]-46,h=CURB-top+4,tagW=Math.max(150,sh.name.length*10.5+46);
    return `<g class="hitg" data-i="${i}" tabindex="0" role="button" aria-label="${sh.name}"><g class="hl"><rect x="${x}" y="${top}" width="296" height="${h}" rx="10" fill="rgba(255,226,140,.10)" stroke="#ffd36a" stroke-width="3.5" stroke-dasharray="10 6"/><g transform="translate(${x+148},${top-14})"><rect x="${-tagW/2}" y="-24" width="${tagW}" height="34" rx="17" fill="#3b2415" stroke="#ffd36a" stroke-width="2"/><text x="0" y="-1.5" text-anchor="middle" font-size="15" fill="#ffe6a8" class="f-slab">${i+1}. ${sh.name}</text></g></g><rect class="hit" x="${x}" y="${top}" width="296" height="${h}"/></g>`}).join('')+`</g>`;
  return s;
}
/* cập nhật chuyển động: trả về vị trí Cub để canvas vẽ đèn pha */
const Actor={els:{},init(){ACTORS.forEach(a=>{a.el=document.getElementById('a_'+a.id);a.dir=a.v<0?-1:1})},
  update(dt){
    for(const a of ACTORS){
      a.x+=a.v*dt;
      if(a.kind==='cyc'||a.kind==='cub'){const lo=-260,hi=WORLD_W+260;if(a.v>0&&a.x>hi)a.x=lo;if(a.v<0&&a.x<lo)a.x=hi}
      else{const[b0,b1]=a.bounds;if(a.x>b1){a.x=b1;a.v=-Math.abs(a.v);a.dir=-1}else if(a.x<b0){a.x=b0;a.v=Math.abs(a.v);a.dir=1}}
      const dir=a.v<0?-1:1;
      if(a.el)a.el.setAttribute('transform',`translate(${a.x.toFixed(1)},${a.y}) scale(${(dir*a.sc).toFixed(3)},${a.sc})`);
      a.dir=dir;
    }
  },
  get(id){return ACTORS.find(a=>a.id===id)}};
