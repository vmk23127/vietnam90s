'use strict';
/* ===== Hệ thống đời sống phố: mỗi nhân vật có trạng thái & logic theo buổi/thời tiết ===== */
const rnd1=(a,b)=>a+Math.random()*(b-a),pk=a=>a[Math.floor(Math.random()*a.length)];
const SIDEW=706,DOORY=702;
const OPEN={day:[0,1,2,3,4,5,6,7,8,9,10,11,12,13],dusk:[0,1,2,3,4,5,6,7,8,10,11,12,13],night:[0,1,2,10,12,13]};
const SHOP_LINES=[['Cho tô phở tái nạm!','Thêm hành, ít bánh nhé'],['Cân giúp cháu lạng đường','Mua gói mì tôm, chai nước mắm'],['Một ly nâu đá!','Cà phê đen, đừng ngọt'],['Cô may giúp cháu áo dài','Lấy số đo giùm em'],['Chụp tấm ảnh 3x4!','Rửa ảnh hộ cháu'],['Cho mượn băng Quang Linh','Thu băng bài này nhé'],['Một tờ báo Thanh Niên','Ly nước mía ít đá'],['Cắt tóc cạo râu ạ','Gội đầu luôn chú ơi'],['Bơm giùm cái bánh xe','Vá xăm xe đạp nè'],['Ổ bánh mì pa-tê','Hai gói xôi xéo'],['Ly chè thập cẩm','Sinh tố bơ nhé'],['Thuê bộ Doraemon','Có Thần đồng đất Việt không?'],['Cho 5 xu băng 4 nút','Chơi Contra nhé!'],['Cốc trà đá, cô ơi','Hột vịt lộn mấy hào?']];
const CALLS={rau:['Ai rau muống, cải xanh đê!','Rau tươi đây…'],trai:['Ai ổi, mận, xoài không…','Cam, quýt đê!'],xoi:['Ai xôi nóng đê…','Xôi xéo, xôi lạc!'],tauphu:['Tào phớ đê…','Ai tào phớ không…'],banhmi:['Bánh mì nóng giòn đây!','Bánh mì pa-tê!'],kem:['Kem Tràng Tiền đê!','Ai kem không…'],vit:['Ai hột vịt lộn không…','Hột vịt lộn đê…']};
const KID_LINES=['Chơi tiếp đi!','Một, hai, ba…','Hà hà, đuổi không kịp!','Tao được rồi nè!','Cho chơi với!','Nhảy cao lên!'];
const BUBL=document.createElement('div');BUBL.id='bubL';
const Life={A:[],bubbles:[],mode:'day',rain:false,wasRain:false,flash:0,fl:{t:0,next:6},slots:[],mom:0,openK:{},lights:[],roadLights:[],
  init(layer,stage){this.layer=layer;stage.appendChild(BUBL);
    for(let i=0;i<14;i++)[48,108,192,252].forEach(o=>this.slots.push({x:X0+i*SLOT+o,y:DOORY+rnd1(-4,4),by:null}));
    this.spawnAll();this.setMode('day',false,true)},
  mk(o){const a=Object.assign({alpha:0,x:0,y:SIDEW,sc:1.3,dir:1,v:20,st:'walk',t:0,modes:['day','dusk','night'],bounds:[40,4780],pose:'walk',kind:'person'},o);
    const g=document.createElementNS(NS,'g');g.setAttribute('class','agent');
    g.innerHTML=`<ellipse class="shd" cx="0" cy="0" rx="${a.kind==='beast'?20:15}" ry="4"/><g class="hm walk">${a.svg}</g>`;
    this.layer.appendChild(g);a.el=g;a.hm=g.querySelector('.hm');a.alpha=0;g.style.opacity=0;this.A.push(a);return a},
  person(o,a={}){const kid=a.kid;return this.mk(Object.assign({svg:humanSvg(Object.assign({sk:pk(SKIN),hc:pk(HAIRS),top:pk(TOPS),bot:pk(BOTS),hair:pk(['short','short','pony','bob','bun']),hat:'nonla'},o)),sc:kid?1.0:1.3,v:rnd1(14,24)*(Math.random()<.5?-1:1)},a))},
  spawnAll(){
    /* người đi bộ */
    for(let i=0;i<6;i++){const w=this.person({hat:Math.random()<.4?'nonla':'cap',bt:i%3===2?'skirt':'pants',pack:i%3===0?'#7a4a2a':null,scarf:i===1&&0},{role:'walker',x:rnd1(100,4700),y:SIDEW+rnd1(-6,10),modes:i<3?['day','dusk','night']:i<5?['day','dusk']:['day'],canBuy:true});w.umb=Math.random()<.5}
    [0,1].forEach(i=>this.person({scarf:1,top:'#f4efe2',bot:'#2a3a6a',pack:'#c0392b',hat:null,hair:'bob'},{role:'walker',x:rnd1(200,4600),modes:['day'],canBuy:true,v:18*(i?-1:1),umb:true,student:true}));
    /* hàng rong sáng */
    [['rau',900,'#5a8a3a'],['trai',2500,'#d98a2a'],['xoi',3600,'#8a6a3a'],['tauphu',4300,'#c9b690']].forEach(([g,x,c],i)=>{
      const v=this.person({pole:1,goods:g,top:c,hat:'nonla',sk:SKIN[2],bt:'shorts'},{role:'vendor',goods:g,x,v:11*(i%2?-1:1),sc:1.2,modes:['day'],sellT:rnd1(3,8),bounds:[60,4740]})});
    this.mk({svg:bikeVendorSvg({goods:'banhmi'}),kind:'bike',role:'bikev',goods:'banhmi',x:600,y:748,sc:.85,v:30,modes:['day'],sellT:6,pose:'ride'});
    this.mk({svg:bikeVendorSvg({goods:'kem'}),kind:'bike',role:'bikev',goods:'kem',x:3000,y:748,sc:.85,v:-28,modes:['dusk'],sellT:6,pose:'ride'});
    this.mk({svg:cleanerSvg(),role:'cleaner',x:1500,y:SIDEW+8,v:12,sc:1.2,modes:['day'],pose:'walk'});
    /* cụ già tập dưỡng sinh */
    this.person({hair:'grey',top:'#e8e0cc',bot:'#8a8a7a',hat:null,sk:SKIN[2]},{role:'tai',x:80,y:SIDEW+4,v:0,st:'tai',modes:['day'],sc:1.3,fixed:true});
    /* thú cưng */
    this.mk({svg:dogSvg(),kind:'beast',role:'dog',x:2400,y:SIDEW+14,sc:1.1,v:26,modes:['day','dusk','night']});
    this.mk({svg:catSvg(),kind:'beast',role:'cat',x:3350,y:SIDEW+10,sc:1.1,v:12,modes:['dusk','night']});
    /* trẻ con chiều */
    const kid=(o,a)=>this.person(Object.assign({hair:pk(['short','pony','bob']),hat:null,bt:pk(['shorts','shorts','skirt'])},o),Object.assign({role:'kid',kid:1,modes:['dusk'],sc:1.02,v:0,st:'play',fixed:true},a));
    /* nhảy dây */
    const rope=this.rope={x:1000,y:742,el:null};
    kid({},{game:'rope',gx:rope.x-64,gy:742,turner:1});kid({},{game:'rope',gx:rope.x+64,gy:742,turner:1,gdir:-1});kid({},{game:'rope',gx:rope.x,gy:742,jumper:1});
    /* đá cầu */
    [-52,0,52].forEach((d,i)=>kid({},{game:'cau',gx:2250+d,gy:746+(i===1?-6:0),idx:i}));
    /* đuổi bắt */
    [0,1].forEach(i=>kid({},{game:'chase',gx:3100+i*90,gy:746+i*10,gb:[2820,3400],run:1,v:70*(i?1:-1)*-1}));
    /* bóng */
    [-40,40].forEach((d,i)=>kid({top:pk(['#d33','#38b']),bt:'shorts'},{game:'ball',gx:3900+d,gy:748,idx:i}));
    this.mom=this.person({hair:'bun',top:'#c0728a',bt:'skirt',hat:null},{role:'mom',x:2900,y:SIDEW,v:0,st:'idle',modes:['dusk'],fixed:true,sc:1.3,momT:rnd1(10,16)});
    /* đêm */
    [0,1].forEach(i=>this.person(i?{hair:'long',top:'#d98a9a',bt:'skirt'}:{top:'#4a5a7a'},{role:'couple',x:3200+i*34,y:SIDEW+2,v:16,modes:['night'],couple:true,hat:null,canBuy:false,bounds:[2800,3800],sc:1.3}));
    this.person({pole:1,goods:'lantern',top:'#8a7a5a',hat:'nonla',sk:SKIN[2],bt:'shorts'},{role:'vendor',goods:'vit',x:3900,v:9,sc:1.2,modes:['night'],sellT:5,bounds:[3600,4500]});
    this.A.forEach(a=>{a.ox=a.x;a.dir=a.v<0?-1:1;a.hv=Math.abs(a.v)||20});
  },
  shelterSlot(a){let best=null,bd=1e9;for(const s of this.slots){if(s.by&&s.by!==a)continue;const d=Math.abs(s.x-a.x)+Math.random()*30;if(d<bd){bd=d;best=s}}if(best){this.slots.forEach(s=>{if(s.by===a)s.by=null});best.by=a}return best},
  free(a){this.slots.forEach(s=>{if(s.by===a)s.by=null})},
  setMode(m,rain,init){
    const mc=m!==this.mode||init;this.mode=m;
    this.A.forEach(a=>{
      const on=a.modes.includes(m);
      if(on&&!a.active){a.active=true;a.show=true;
        if(init){a.alpha=1}else{
          if(a.game||a.role==='mom'){const door=X0+Math.round((a.gx||a.x-150)/SLOT-.5)*SLOT+150;const tx=a.gx||a.x;a.x=Math.max(60,Math.min(4740,door));a.y=DOORY;a.alpha=1;a.st='goto';a.tx=tx;a.ty=a.gy||a.y;a.sp=85;a.then=()=>{a.st=a.role==='mom'?'idle':'play'}}
          else if(a.role==='vendor'||a.role==='walker'||a.role==='cleaner'||a.role==='bikev'){a.x=a.v>0?-40:4840;a.alpha=1}else a.alpha=1}
        if(a.role==='tai')a.st='tai';else if(!a.game&&a.role!=='mom'&&a.st==='leave')a.st='walk';
      }else if(!on&&a.active){a.active=false;a.free&&0;this.free(a);a.st='leave';a.leaveTo=(a.game||a.role==='mom')?X0+Math.round((a.x-150)/SLOT)*SLOT+150:(a.x>2400?4880:-80);a.fixed=false}
    });
    this.openTarget=new Set(OPEN[m]);
    if(m==='dusk'&&!init)this.bubble(this.mom,'Về ăn cơm thôi các con!',3);
  },
  setRain(r){
    if(r===this.rain)return;this.rain=r;
    if(r){this.A.forEach(a=>{if(!a.active||a.st==='leave'||a.st==='inside')return;
        if(a.role==='tai'||a.role==='cleaner'||a.role==='dog'||a.role==='cat'||a.role==='kid'||a.role==='mom'||a.role==='vendor'||a.role==='bikev'||(a.role==='walker'&&!a.umb)||a.role==='couple'){this.flee(a)}
        else if(a.role==='walker'){a.hm.classList.add('umb');a.keep=true}});
      AUDIO.vox&&AUDIO.vox('shout',.5);
    }else{
      this.A.forEach(a=>{a.hm.classList.remove('umb','cover');if(a.st==='shelter'||a.st==='inside'){a.st='wait';a.t=rnd1(2,8);if(a.st==='inside')a.alpha=1}})}
  },
  flee(a){const s=this.shelterSlot(a);if(!s){a.st='leave';a.leaveTo=a.x>2400?4880:-80;return}
    a.fixed=false;a.prev=a.st==='play'?'play':null;a.st='goto';a.tx=s.x;a.ty=s.y;a.sp=a.kind==='beast'?120:100;a.pose='run';a.hm.classList.add('cover');
    a.then=()=>{a.st='shelter';a.hm.classList.remove('run');a.t=0;if(Math.random()<.35&&a.kind==='person'){a.st='inside';a.insideT=0;a.alpha=0}else if(a.kind==='person'&&Math.random()<.6)this.bubble(a,pk(['Mưa to quá!','Trú tí đã!','Ướt hết rồi!']),2.2)}},
  bubble(a,txt,dur=3){if(!a||!txt)return;this.bubbles=this.bubbles.filter(b=>b.a!==a);
    const el=document.createElement('div');el.className='bub';el.textContent=txt;BUBL.appendChild(el);this.bubbles.push({a,el,t:dur,txt})},
  move(a,tx,ty,sp,dt){const dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy);if(d<4)return true;const m=Math.min(d,sp*dt);a.x+=dx/d*m;a.y+=dy/d*m;if(Math.abs(dx)>3)a.dir=dx<0?-1:1;return false},
  update(dt,env){
    this.time=(this.time||0)+dt;const T=this.time;
    /* sấm sét */
    this.fl.t+=dt;if(this.rain&&this.fl.t>this.fl.next){this.fl.t=0;this.fl.next=rnd1(9,22);this.flash=1;setTimeout(()=>AUDIO.thunder&&AUDIO.thunder(),rnd1(500,1400))}
    this.flash=Math.max(0,this.flash-dt*(this.flash>.5?4:2));
    /* mở/đóng cửa */
    for(let i=0;i<14;i++){const open=this.openTarget.has(i)?1:0;const k=(this.openK[i]=(this.openK[i]??open));this.openK[i]+=(open-k)*Math.min(1,dt*1.2)}
    const cx=env.cx,vw=env.vw;
    this.dist=Math.abs;
    for(const a of this.A){
      /* alpha */
      const want=(a.active&&a.st!=='inside')?1:0;a.alpha+= (want-a.alpha)*Math.min(1,dt*(want?4:3));
      if(a.alpha<.02&&!a.active){a.el.style.display='none';continue}a.el.style.display='';
      let moving=false,speed=0;
      switch(a.st){
        case 'walk':{
          if(a.fixed){break}
          const sp=a.hv*(a.hm.classList.contains('umb')?.8:1);
          a.x+=a.dir*sp*dt;speed=sp;moving=true;
          const[b0,b1]=a.bounds;if(a.x>b1){a.x=b1;a.dir=-1}else if(a.x<b0){a.x=b0;a.dir=1}
          if(a.role==='walker'||a.role==='vendor'||a.role==='bikev'||a.role==='cleaner'||a.role==='dog'||a.role==='cat'){
            a.t-=dt;
            if(a.role==='walker'&&a.t<0&&!this.rain){a.t=rnd1(4,9);
              const si=Math.floor((a.x-X0)/SLOT);if(si>=0&&si<14&&this.openTarget.has(si)&&Math.random()<.45&&a.canBuy){const sx=X0+si*SLOT+150+rnd1(-40,40);a.st='goto';a.tx=sx;a.ty=DOORY;a.sp=a.hv;a.then=()=>{a.st='buy';a.t=rnd1(3,5);this.bubble(a,pk(SHOP_LINES[si]),2.6);a.si=si}}
              else if(Math.random()<.15){a.st='idle';a.t=rnd1(2,4)}}
            if((a.role==='vendor'||a.role==='bikev')&&a.t<0&&!this.rain){a.t=rnd1(9,16);a.st='sell';a.sellLeft=a.sellT;this.bubble(a,pk(CALLS[a.goods]),3.2);AUDIO.vox&&AUDIO.vox('rao',this.prox(a,cx,vw))}
            if(a.role==='dog'&&a.t<0){a.t=rnd1(5,10);if(Math.random()<.5){a.st='idle';a.t=rnd1(2,5)}else a.dir*=-1}
            if(a.role==='cat'&&a.t<0){a.t=rnd1(4,9);a.st='idle';a.t=rnd1(3,8)}
          }
          if(a.role==='cleaner'){a.sweep=true}
          break}
        case 'goto':{const arrived=this.move(a,a.tx,a.ty,a.sp,dt);moving=true;speed=a.sp;if(arrived){moving=false;const f=a.then;a.then=null;a.pose=null;f&&f()}break}
        case 'idle':a.t-=dt;if(a.role==='mom'){a.momT-=dt;if(a.momT<0&&this.mode!=='day'){a.momT=rnd1(12,20);this.bubble(a,'Về ăn cơm thôi các con!',3);AUDIO.vox&&AUDIO.vox('mom',this.prox(a,cx,vw))}}else if(a.t<0)a.st='walk';break;
        case 'buy':a.t-=dt;if(a.t<0){a.st='walk';a.dir=Math.random()<.5?1:-1}break;
        case 'sell':a.sellLeft-=dt;
          if(!a.cust&&Math.random()<dt*.3&&this.mode!=='night'){const w=this.A.find(w=>w.role==='walker'&&w.active&&w.st==='walk'&&Math.abs(w.x-a.x)<260&&Math.abs(w.x-a.x)>40);if(w){a.cust=w;w.st='goto';w.tx=a.x+a.dir*34;w.ty=a.y+(a.kind==='bike'?-6:0);w.sp=w.hv*1.6;w.then=()=>{w.st='buy';w.t=3;this.bubble(w,'Cho tôi một phần!',2.4)}}}
          if(a.sellLeft<0){a.cust=null;a.st='walk'}break;
        case 'wait':a.t-=dt;if(a.t<0){a.hm.classList.remove('cover');this.free(a);if(a.prev==='play'||a.game){a.st='goto';a.tx=a.gx;a.ty=a.gy;a.sp=90;a.then=()=>{a.st='play'}}else{a.st='walk';a.hm.classList.remove('run')}}break;
        case 'shelter':break;
        case 'inside':break;
        case 'tai':break;
        case 'play':break;
        case 'leave':{const tx=a.leaveTo;moving=true;speed=a.hv*1.8;const d=tx-a.x;a.dir=d<0?-1:1;a.x+=a.dir*Math.min(Math.abs(d),speed*dt);
          if(a.game||a.role==='mom'){a.y+=(DOORY-a.y)*dt*2}
          if(Math.abs(d)<4){a.alpha=Math.max(0,a.alpha-dt*4);if(a.alpha<.03)a.el.style.display='none'}break}
      }
      if(a.st==='walk'&&a.role==='walker'&&this.rain&&a.keep===undefined){}
      /* hoạt động trò chơi */
      let hop=0;
      if(a.st==='play'){
        const p=T*(a.game==='rope'?1.8:1.4);
        if(a.game==='rope'){a.x=a.gx;a.y=a.gy;if(a.jumper){hop=Math.max(0,Math.sin(p*Math.PI))*26;a.dir=1}else a.dir=a.gdir||1}
        else if(a.game==='cau'){a.x=a.gx+Math.sin(T*.8+a.idx)*6;a.y=a.gy;a.dir=a.idx===2?-1:1;hop=Math.max(0,Math.sin(T*2.2+a.idx*2))*10}
        else if(a.game==='chase'){const[b0,b1]=a.gb;a.x+=a.v*dt;if(a.x>b1){a.x=b1;a.v=-Math.abs(a.v)}else if(a.x<b0){a.x=b0;a.v=Math.abs(a.v)}a.dir=a.v<0?-1:1;a.y=a.gy+Math.sin(T*.6+(a.idx||0))*4;moving=true;speed=70}
        else if(a.game==='ball'){a.x=a.gx+Math.sin(T*1.2+a.idx*3)*18;a.dir=a.idx?-1:1;a.y=a.gy;hop=Math.max(0,Math.sin(T*2.4+a.idx*1.6))*8}
        if(Math.random()<dt*.12&&this.inView(a,cx,vw))this.bubble(a,pk(KID_LINES),2.4);
      }
      /* lớp lớp pose */
      let pose=a.st==='tai'?'tai':a.st==='shelter'||a.st==='wait'||a.st==='buy'||a.st==='sell'||a.st==='idle'?'idle':(moving?(a.pose==='run'||speed>60?'run':'walk'):'idle');
      if(a.game==='rope'&&a.jumper&&a.st==='play')pose='hop';
      if(a.game==='rope'&&a.turner&&a.st==='play')pose='tai2';
      if(a.game==='cau'&&a.st==='play')pose='hop';
      if(a.game==='ball'&&a.st==='play')pose='run2';
      if(a.pose==='ride')pose='ride';
      const cls=`hm ${pose}${a.hm.classList.contains('cover')?' cover':''}${a.hm.classList.contains('umb')?' umb':''}`;
      if(a._c!==cls){a.hm.setAttribute('class',cls);a._c=cls}
      if(a.role==='cleaner')a.hm.classList.toggle('sweep',a.st==='walk');
      a.el.setAttribute('transform',`translate(${a.x.toFixed(1)},${a.y.toFixed(1)})`);
      a.hm.style.transform=`translateY(${-hop.toFixed(1)}px) scale(${a.dir*a.sc},${a.sc})`;
      a.hm.style.transformBox='';
      a.el.style.opacity=a.alpha.toFixed(2);
      const sh=a.el.firstChild;sh.setAttribute('transform',`scale(${a.sc})`);
      a.el.style.setProperty('--hop',hop);
    }
    /* sợi dây nhảy */
    const rp=this.rope;if(rp){if(!rp.el)rp.el=document.getElementById('ropeG');if(rp.el){const ph=Math.sin(T*1.8*Math.PI);rp.el.setAttribute('transform',`translate(${rp.x},${rp.y}) scale(1,${(ph*1.0).toFixed(2)})`);rp.el.style.opacity=this.mode==='dusk'&&this.A.some(a=>a.game==='rope'&&a.st==='play')?1:0}}
    /* chọn z-order */
    this.zt=(this.zt||0)+dt;if(this.zt>.4){this.zt=0;[...this.A].filter(a=>a.alpha>.02).sort((p,q)=>p.y-q.y).forEach(a=>this.layer.appendChild(a.el));}
    /* bong bóng thoại */
    let shown=0;
    for(const b of this.bubbles){b.t-=dt;const a=b.a;const p=env.w2s(a.x,a.y-105*a.sc);
      const vis=b.t>0&&a.alpha>.3&&p.x>-40&&p.x<env.W+40&&shown<5;
      if(vis){shown++;b.el.style.opacity=1;b.el.style.transform=`translate(${p.x.toFixed(0)}px,${p.y.toFixed(0)}px) translate(-50%,-100%)`;b.el.style.fontSize=Math.max(11,Math.min(15,12*env.S/1.1))+'px'}else b.el.style.opacity=0}
    this.bubbles=this.bubbles.filter(b=>{if(b.t<=-.5){b.el.remove();return false}return true});
    /* ánh sáng động: đèn lồng người bán đêm */
    this.lights.length=0;for(const a of this.A){if(a.goods==='vit'&&a.active&&a.alpha>.3)this.lights.push({kind:'shop',x:a.x+a.dir*60,y:a.y-40,r:150,ry:.8,k:a.alpha,col:[255,170,80],gA:.5})}
  },
  prox(a,cx,vw){return Math.max(0,1-Math.abs(a.x-cx)/(vw*.8))},
  inView(a,cx,vw){return Math.abs(a.x-cx)<vw*.6},
  rainK(){return this.rain}
};
