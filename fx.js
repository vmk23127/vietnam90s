'use strict';
/* ===== Động cơ ánh sáng & thời tiết bằng Canvas =====
   4 lớp: shade (tối/ánh sáng hoàng hôn), dapple (bóng lá, multiply), glow (screen), rain (mưa). */
const PRESETS={
  day:{skyTop:[104,184,232],skyMid:[188,226,238],skyBot:[252,234,176],cloud:[255,255,255],tint:[255,236,170],tintA:.06,holes:.1,glow:.45,glowW:.06,lamp:0,stars:0,sunY:150,sunA:1,moonA:0,dapple:.95,shadow:.12,beams:1,dust:1},
  dusk:{skyTop:[92,66,146],skyMid:[232,122,92],skyBot:[255,200,116],cloud:[255,196,160],tint:[255,126,56],tintA:.2,holes:.55,glow:.78,glowW:.55,lamp:.8,stars:.12,sunY:350,sunA:1,moonA:.12,dapple:.9,shadow:1,beams:.75,dust:1,},
  night:{skyTop:[22,30,98],skyMid:[40,56,134],skyBot:[88,94,170],cloud:[88,98,150],tint:[8,12,58],tintA:.62,holes:1,glow:1,glowW:.9,lamp:1,stars:1,sunY:560,sunA:0,moonA:1,dapple:0,shadow:0,beams:0,dust:.5}
};
const mixA=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
function targetFor(tod,rain){
  const p=Object.assign({},PRESETS[tod]);
  ['skyTop','skyMid','skyBot','cloud','tint'].forEach(k=>p[k]=p[k].slice());
  if(rain){
    const n=tod==='night';
    p.skyTop=mixA(p.skyTop,[86,98,118],n?.35:.62);p.skyMid=mixA(p.skyMid,[120,132,146],n?.3:.6);p.skyBot=mixA(p.skyBot,[158,164,168],n?.25:.55);
    p.cloud=mixA(p.cloud,[130,140,152],.7);
    p.tint=mixA(p.tint,[48,62,92],.5);p.tintA=Math.min(.7,p.tintA+(n?.04:.17));
    p.holes=Math.max(p.holes,.6);p.glow=Math.max(p.glow,.7);p.glowW=Math.max(p.glowW,.35);p.lamp=Math.max(p.lamp,.45);
    p.dapple=0;p.beams=0;p.dust=.1;p.stars*=.15;p.sunA*=.15;p.moonA*=.55;
  }
  return p;
}
const NUM_KEYS=['tintA','holes','glow','glowW','lamp','stars','sunY','sunA','moonA','dapple','shadow','beams','dust'];
const ARR_KEYS=['skyTop','skyMid','skyBot','cloud','tint'];
const V=JSON.parse(JSON.stringify(targetFor('day',false)));
function stepVisuals(tgt,dt,rainTarget){
  const k=1-Math.exp(-dt*2.6);
  NUM_KEYS.forEach(n=>{V[n]+=(tgt[n]-V[n])*k});
  ARR_KEYS.forEach(n=>{for(let i=0;i<3;i++)V[n][i]+=(tgt[n][i]-V[n][i])*k});
  V.rainK=(V.rainK||0)+((rainTarget?1:0)-(V.rainK||0))*(1-Math.exp(-dt*1.8));
}
V.rainK=0;
const rgba=(c,a)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;

const FX={
  cv:{},cx:{},W:0,H:0,dpr:1,drops:[],ripples:[],dust:[],leaf:[],t:0,init(){
    ['shade','dapple','glow','rain'].forEach(n=>{this.cv[n]=document.getElementById('cv_'+n);this.cx[n]=this.cv[n].getContext('2d')});
    // hạt bụi nắng + lá
    seed(404);
    for(let i=0;i<150;i++)this.dust.push({x:rr(0,WORLD_W),y:rr(120,760),p:rnd()*6.28,s:rr(.4,1.4),r:rr(.9,2.6),vx:rr(-5,5),vy:rr(-4,3)});
    TREES.forEach((t,ti)=>{const L=[];for(let j=0;j<110;j++){const a=rnd()*6.28,r=Math.sqrt(rnd());L.push({ox:Math.cos(a)*r*230,oy:Math.sin(a)*r*250,r:rr(7,19),ph:rnd()*6.28,road:j>70,k:rnd()})}this.leaf.push(L)});
  },
  resize(W,H){
    this.W=W;this.H=H;this.dpr=Math.min(window.devicePixelRatio||1,1.5);
    for(const n in this.cv){this.cv[n].width=Math.round(W*this.dpr);this.cv[n].height=Math.round(H*this.dpr)}
    const area=W*H;const cnt=Math.min(520,Math.round(area/3600));
    this.drops=[];for(let i=0;i<cnt;i++){const l=i%3;this.drops.push({x:rnd()*W*1.3-W*.15,y:rnd()*H,l,len:[14,24,38][l]*(.7+rnd()*.6),sp:[820,1250,1750][l]*(.85+rnd()*.3)})}
    this.lastClear={};
  },
  clear(n){const c=this.cx[n];c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.cv[n].width,this.cv[n].height)},
  world(n,cam,S,tx,ty){this.cx[n].setTransform(S*this.dpr,0,0,S*this.dpr,tx*this.dpr,ty*this.dpr)},
  screen(n){this.cx[n].setTransform(this.dpr,0,0,this.dpr,0,0)},

  render(dt,cam,S,tx,ty,env){
    this.t+=dt;const t=this.t,W=this.W,H=this.H;
    const vx0=-tx/S,vx1=(W-tx)/S;
    const lights=env.lights,cg=Math.max(0,(V.glow-.5)/.5),lk=V.lamp;
    /* ---- SHADE ---- */
    {const c=this.cx.shade;this.clear('shade');
      if(V.tintA>.004){
        this.screen('shade');c.fillStyle=rgba(V.tint,V.tintA);c.fillRect(0,0,W,H);
        if(V.holes>.04){
          this.world('shade',cam,S,tx,ty);c.globalCompositeOperation='destination-out';
          for(const L of lights){
            if(L.x+L.r<vx0||L.x-L.r>vx1)continue;
            const a=Math.min(1,V.holes*L.k*(L.kind==='lamp'?Math.max(lk,.1):Math.max(cg,.12)));
            if(a<.02)continue;
            const g=c.createRadialGradient(L.x,L.y,0,L.x,L.y,L.r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.5,`rgba(0,0,0,${a*.55})`);g.addColorStop(1,'rgba(0,0,0,0)');
            c.fillStyle=g;c.beginPath();c.ellipse(L.x,L.y,L.r,L.r*(L.ry||1),0,0,6.283);c.fill();
          }
          if(V.moonA>.05){const g=c.createRadialGradient(1150,130,0,1150,130,260);g.addColorStop(0,`rgba(0,0,0,${.85*V.moonA})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(890,-130,520,520)}
          if(env.cub&&V.tintA>.25){const h=env.cub;this.cone(c,h,true)}
          c.globalCompositeOperation='source-over';
        }
      }
    }
    /* ---- DAPPLE (bóng lá + bóng dài) ---- */
    {const c=this.cx.dapple;this.clear('dapple');
      const dk=V.dapple;
      if(dk>.03||V.shadow>.05){
        this.world('dapple',cam,S,tx,ty);
        const len=V.shadow,off=-60-len*330,rot=-len*.62;
        // bóng cột/thân cây trên vỉa hè & lòng đường
        c.lineCap='round';
        if(V.shadow>.02||dk>.03){
          const shArr=[...POLES.map(x=>[x,10,230]),...LAMPS.map(x=>[x,6,190]),...TREES.map(t=>[t.x,20,260])];
          for(const [x,w,hh] of shArr){if(x<vx0-500||x>vx1+500)continue;
            c.strokeStyle=`rgba(20,25,20,${.2*Math.min(1,dk+len*.6)})`;c.lineWidth=w;c.beginPath();c.moveTo(x,CURB-4);c.lineTo(x+off*.8,CURB-4+hh*.18+len*30);c.stroke()}
        }
        if(dk>.03){
          TREES.forEach((tr,ti)=>{
            const cxm=tr.x+off*.6;if(cxm<vx0-420||cxm>vx1+420)return;
            const arr=this.leaf[ti];
            for(const b of arr){
              const sw=Math.sin(t*.9+b.ph)*5,cw=Math.cos(t*.7+b.ph*1.3)*3.5;
              const bx=cxm+b.ox*(1+len*.9)+sw,by=(b.road?790+b.oy*.26:440+b.oy*.95)+cw;
              const rx=b.r*(1+len*1.7),ry=b.r*(b.road?.55:1)*(1-len*.12);
              const a=(.12+.1*b.k)*dk*(.8+.2*Math.sin(t*1.7+b.ph));
              c.fillStyle=len>.5?`rgba(70,28,44,${a})`:`rgba(24,56,34,${a})`;
              c.beginPath();c.ellipse(bx,by,rx,ry,rot,0,6.283);c.fill();
            }
          });
        }
      }
    }
    /* ---- GLOW (screen) ---- */
    {const c=this.cx.glow;this.clear('glow');
      // chùm nắng
      if(V.beams>.03){
        this.screen('glow');const b=V.beams*(.7+.3*Math.sin(t*.6));
        for(let i=0;i<6;i++){
          const x0=W*(.38+i*.14),w=W*(.035+.02*((i*7)%3));
          const g=c.createLinearGradient(x0,0,x0-W*.28,H*.9);g.addColorStop(0,`rgba(255,${230-V.shadow*30|0},${160-V.shadow*50|0},${.17*b*(.6+.4*Math.sin(t*.5+i))})`);g.addColorStop(1,'rgba(255,220,150,0)');
          c.fillStyle=g;c.beginPath();c.moveTo(x0,-20);c.lineTo(x0+w,-20);c.lineTo(x0+w-W*.34,H);c.lineTo(x0-W*.3-w*.4,H);c.closePath();c.fill();
        }
      }
      this.world('glow',cam,S,tx,ty);
      // vòng sáng cửa tiệm & đèn đường
      for(const L of lights){
        if(L.x+L.r<vx0||L.x-L.r>vx1)continue;
        const flick=L.flick?(.85+.15*Math.sin(t*23+L.x)*Math.sin(t*7.3)):1;
        const a=(L.kind==='lamp'?lk:cg)*L.k*flick*(L.gA||.42);
        if(a<.015)continue;
        const col=L.col;const g=c.createRadialGradient(L.x,L.y,0,L.x,L.y,L.r);
        g.addColorStop(0,rgba(col,a));g.addColorStop(.5,rgba(col,a*.4));g.addColorStop(1,rgba(col,0));
        c.fillStyle=g;c.beginPath();c.ellipse(L.x,L.y,L.r,L.r*(L.ry||1),0,0,6.283);c.fill();
      }
      // vũng sáng trên mặt đường/vỉa hè từ đèn đường
      if(lk>.03)for(const x of LAMPS){if(x<vx0-300||x>vx1+300)continue;
        const g=c.createRadialGradient(x+36,770,0,x+36,770,230);g.addColorStop(0,`rgba(255,196,100,${.38*lk})`);g.addColorStop(1,'rgba(255,196,100,0)');
        c.save();c.translate(x+36,770);c.scale(1,.34);c.translate(-x-36,-770);c.fillStyle=g;c.beginPath();c.arc(x+36,770,230,0,6.283);c.fill();c.restore()}
      // phản chiếu ướt trên đường khi mưa
      if(V.rainK>.03){
        const rk=V.rainK;
        for(const L of lights){if(L.kind!=='shop'&&L.kind!=='lamp')continue;if(L.kind==='shop'&&L.y!==575)continue;if(L.x<vx0-200||L.x>vx1+200)continue;
          const base=(L.kind==='lamp'?lk:Math.max(cg,.25))*L.k;if(base<.02)continue;
          const col=L.col,rx0=L.kind==='lamp'?34:70;
          for(let k=0;k<11;k++){
            const y=744+k*13.5,rx=(rx0-k*2.2)*(1+.12*Math.sin(t*2.6+k*1.3+L.x)),
              a=rk*base*(1-k/11)*(.45+.35*Math.sin(t*2.2+k*1.9+L.x*.01))*.55;
            c.fillStyle=rgba(col,Math.max(0,a));c.beginPath();c.ellipse(L.x+Math.sin(t*1.3+k)*3,y,Math.max(4,rx),3.2,0,0,6.283);c.fill()}
        }
        // ánh trời phản chiếu
        const gs=c.createLinearGradient(0,740,0,900);gs.addColorStop(0,`rgba(190,210,230,${.1*rk})`);gs.addColorStop(1,`rgba(190,210,230,${.03*rk})`);c.fillStyle=gs;c.fillRect(vx0,740,vx1-vx0,160);
      }
      // đèn pha Honda Cub
      if(env.cub&&V.tintA>.2){this.cone(c,env.cub,false)}
      // bụi vàng / đom đóm
      if(V.dust>.05){
        const night=V.stars>.5;
        for(const d of this.dust){
          const px=d.x+Math.sin(t*.25*d.s+d.p)*38+t*d.vx*.4,py=d.y+Math.cos(t*.2*d.s+d.p)*24+t*d.vy*.3;
          const x=((px%WORLD_W)+WORLD_W)%WORLD_W;if(x<vx0-20||x>vx1+20)continue;
          if(night&&d.s<.9)continue;
          const a=V.dust*(.25+.55*(.5+.5*Math.sin(t*1.6*d.s+d.p)));
          c.fillStyle=night?`rgba(190,255,170,${a*.55})`:`rgba(255,222,140,${a*.8})`;
          c.beginPath();c.arc(x,py,d.r*(night?.8:1),0,6.283);c.fill();
        }
      }
    }
    /* ---- MƯA ---- */
    {const c=this.cx.rain;this.clear('rain');
      const rk=V.rainK;
      if(rk>.02){
        this.screen('rain');
        const slant=.26,cols=['rgba(205,220,238,','rgba(220,232,246,','rgba(235,244,255,'],al=[.22,.34,.5];
        for(let l=0;l<3;l++){
          c.strokeStyle=cols[l]+al[l]*rk+')';c.lineWidth=[.8,1.15,1.6][l];c.beginPath();
          for(const d of this.drops){if(d.l!==l)continue;
            d.y+=d.sp*dt;d.x-=d.sp*dt*slant;
            if(d.y>H+60){d.y=-60-Math.random()*H*.3;d.x=Math.random()*W*1.3}
            if(d.x<-80)d.x+=W*1.3;
            c.moveTo(d.x,d.y);c.lineTo(d.x+d.len*slant,d.y-d.len);
          }
          c.stroke();
        }
        // gợn nước & bắn tung toé
        this.world('rain',cam,S,tx,ty);
        const rate=Math.min(90,(vx1-vx0)*.045)*rk;
        if(Math.random()<rate*dt*8){for(let n=0;n<Math.ceil(rate*dt);n++){const x=vx0+Math.random()*(vx1-vx0),y=740+Math.random()*145;this.ripples.push({x,y,a:0,life:.9+Math.random()*.6,m:14+Math.random()*26,wb:Math.random()*4})}}
        if(this.ripples.length>260)this.ripples.splice(0,this.ripples.length-260);
        for(let i=this.ripples.length-1;i>=0;i--){const r=this.ripples[i];r.a+=dt;const p=r.a/r.life;if(p>=1){this.ripples.splice(i,1);continue}
          const rr_=r.m*p,al=(1-p)*.55*rk;
          c.strokeStyle=`rgba(225,236,246,${al})`;c.lineWidth=1.4*(1-p)+.4;c.beginPath();c.ellipse(r.x,r.y,rr_,rr_*.3,0,0,6.283);c.stroke();
          if(p<.35){c.strokeStyle=`rgba(225,236,246,${al*.6})`;c.beginPath();c.ellipse(r.x,r.y,rr_*.55,rr_*.17,0,0,6.283);c.stroke()}
          if(p<.22){c.strokeStyle=`rgba(235,244,255,${al})`;c.lineWidth=1;c.beginPath();c.moveTo(r.x-3,r.y);c.lineTo(r.x-5,r.y-8*(1-p*4));c.moveTo(r.x+3,r.y);c.lineTo(r.x+5,r.y-8*(1-p*4));c.stroke()}
        }
      }
    }
  },
  cone(c,h,hole){
    const len=340,spread=90,x0=h.x,y0=h.y,dx=h.dir*len;
    const g=c.createLinearGradient(x0,y0,x0+dx,y0);
    if(hole){g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(1,'rgba(0,0,0,0)')}else{g.addColorStop(0,'rgba(255,240,180,.75)');g.addColorStop(1,'rgba(255,240,180,0)')}
    c.fillStyle=g;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+dx,y0-spread*.35);c.lineTo(x0+dx,y0+spread);c.closePath();c.fill();
    if(!hole){const r=c.createRadialGradient(x0,y0,0,x0,y0,34);r.addColorStop(0,'rgba(255,250,210,.95)');r.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=r;c.beginPath();c.arc(x0,y0,34,0,6.283);c.fill()}
  }
};
/* danh sách nguồn sáng */
function buildLights(){
  const L=[];
  SHOPS.forEach((sh,i)=>{const x=X0+i*SLOT+150;
    L.push({kind:'shop',x,y:575,r:230,ry:.9,k:1,col:i===12?[130,170,255]:[255,190,100],flick:i===12,gA:.4});
    L.push({kind:'shop',x,y:700,r:170,ry:.32,k:.9,col:i===12?[120,160,255]:[255,186,96],flick:i===12,gA:.5});
  });
  LAMPS.forEach(x=>L.push({kind:'lamp',x:x+36,y:285,r:250,k:1,col:[255,196,100],gA:.55}));
  return L;
}
