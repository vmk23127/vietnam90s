'use strict';
/* ===== Âm thanh tổng hợp bằng Web Audio API (không dùng tệp ngoài) ===== */
const AUDIO=(()=>{
  let ac,master,amb,fxBus,musicIn,noiseBuf,on=false,timer=null,started=false;
  const N={};let mood={rain:false,tod:'day'};
  let nextChord=0,chordI=0,nextArp=0,arpI=0,nextBell=0,nextVoice=0,nextCrackle=0;
  const mtof=m=>440*Math.pow(2,(m-69)/12);
  const PROG=[[57,60,64,67],[50,53,57,60],[55,59,62,65],[48,52,55,59],[53,57,60,64],[50,53,57,60],[52,56,59,62],[57,60,64,67]];
  const PENTA=[69,72,74,76,79,81];
  const rand=(a,b)=>a+Math.random()*(b-a);
  function ensure(){
    if(!ac){
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
      ac=new AC();build();
    }
    if(ac.state==='suspended')ac.resume();
    return ac;
  }
  function noise(){const s=ac.createBufferSource();s.buffer=noiseBuf;s.loop=true;s.loopStart=Math.random()*1;return s}
  function build(){
    master=ac.createGain();master.gain.value=.9;
    const comp=ac.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;
    master.connect(comp);comp.connect(ac.destination);
    amb=ac.createGain();amb.gain.value=0;amb.connect(master);
    fxBus=ac.createGain();fxBus.gain.value=.9;fxBus.connect(master);
    noiseBuf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);
    const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    // mưa
    {const s=noise(),hp=ac.createBiquadFilter(),lp=ac.createBiquadFilter(),g=ac.createGain();hp.type='highpass';hp.frequency.value=1200;lp.type='lowpass';lp.frequency.value=9000;g.gain.value=0;s.connect(hp);hp.connect(lp);lp.connect(g);g.connect(amb);s.start();N.rain=g;
     const s2=noise(),l2=ac.createBiquadFilter(),g2=ac.createGain();l2.type='lowpass';l2.frequency.value=380;g2.gain.value=0;s2.connect(l2);l2.connect(g2);g2.connect(amb);s2.start();N.rumble=g2}
    // gió
    {const s=noise(),lp=ac.createBiquadFilter(),g=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain();lp.type='lowpass';lp.frequency.value=480;g.gain.value=.03;lfo.frequency.value=.11;lg.gain.value=.022;lfo.connect(lg);lg.connect(g.gain);s.connect(lp);lp.connect(g);g.connect(amb);s.start();lfo.start();N.wind=g}
    // tiếng người xa xa
    {const s=noise(),bp=ac.createBiquadFilter(),g=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain();bp.type='bandpass';bp.frequency.value=420;bp.Q.value=.9;g.gain.value=.028;lfo.frequency.value=.17;lg.gain.value=.012;lfo.connect(lg);lg.connect(g.gain);s.connect(bp);bp.connect(g);g.connect(amb);s.start();lfo.start();N.mur=g}
    // dế đêm
    {const o=ac.createOscillator(),gate=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain(),out=ac.createGain(),slow=ac.createOscillator(),sg=ac.createGain();
     o.type='sine';o.frequency.value=4300;gate.gain.value=.5;lfo.frequency.value=24;lg.gain.value=.5;lfo.connect(lg);lg.connect(gate.gain);
     out.gain.value=0;slow.frequency.value=.35;sg.gain.value=.006;slow.connect(sg);sg.connect(out.gain);
     o.connect(gate);gate.connect(out);out.connect(amb);o.start();lfo.start();slow.start();N.cric=out}
    // động cơ Cub
    {const o=ac.createOscillator(),pre=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain(),lp=ac.createBiquadFilter(),g=ac.createGain();
     o.type='sawtooth';o.frequency.value=66;pre.gain.value=.55;lfo.frequency.value=15;lg.gain.value=.45;lfo.connect(lg);lg.connect(pre.gain);lp.type='lowpass';lp.frequency.value=380;g.gain.value=0;
     o.connect(pre);pre.connect(lp);lp.connect(g);g.connect(amb);o.start();lfo.start();N.eng=g;N.engO=o}
    // nhạc: rung băng (wow & flutter) -> lowpass -> bus
    {musicIn=ac.createGain();const dl=ac.createDelay(.05),lfo=ac.createOscillator(),lg=ac.createGain(),lp=ac.createBiquadFilter(),mg=ac.createGain();
     dl.delayTime.value=.006;lfo.frequency.value=.55;lg.gain.value=.0016;lfo.connect(lg);lg.connect(dl.delayTime);lfo.start();
     lp.type='lowpass';lp.frequency.value=2500;mg.gain.value=.9;
     musicIn.connect(dl);dl.connect(lp);lp.connect(mg);mg.connect(amb);
     // vang nhẹ
     const fb=ac.createGain(),dl2=ac.createDelay(1);dl2.delayTime.value=.37;fb.gain.value=.28;lp.connect(dl2);dl2.connect(fb);fb.connect(dl2);const eg=ac.createGain();eg.gain.value=.25;dl2.connect(eg);eg.connect(amb);
     // xì băng cassette
     const s=noise(),hp=ac.createBiquadFilter(),g=ac.createGain();hp.type='highpass';hp.frequency.value=5200;g.gain.value=.0045;s.connect(hp);hp.connect(g);g.connect(amb);s.start()}
  }
  /* ---------- công cụ ---------- */
  function tone(f,t,dur,type='sine',vol=.1,o={}){
    const osc=ac.createOscillator(),g=ac.createGain();osc.type=type;osc.frequency.setValueAtTime(f,t);
    if(o.to)osc.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t+dur);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+(o.atk||.005));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    let n=osc;if(o.lp){const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=o.lp;osc.connect(lp);n=lp}
    n.connect(g);g.connect(o.dest||fxBus);osc.start(t);osc.stop(t+dur+.05);
  }
  function burst(t,dur,o={}){
    const s=ac.createBufferSource();s.buffer=noiseBuf;const f=ac.createBiquadFilter(),g=ac.createGain();
    f.type=o.type||'bandpass';f.frequency.setValueAtTime(o.f||1000,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+dur);f.Q.value=o.q||1;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.vol||.1,t+(o.atk||.004));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    s.connect(f);f.connect(g);g.connect(o.dest||fxBus);s.start(t,Math.random()*2,dur+.05);
  }
  function bell(t,vol=.06,dest=amb){
    const pan=ac.createStereoPanner?ac.createStereoPanner():null;let out=dest;if(pan){pan.pan.value=rand(-.7,.7);pan.connect(dest);out=pan}
    [[0,2350],[.17,1960]].forEach(([dt,f])=>{
      [[1,1],[2.41,.5],[4.1,.25]].forEach(([m,a])=>{tone(f*m,t+dt,1.3/m+.2,'sine',vol*a,{dest:out})});
      burst(t+dt,.02,{type:'highpass',f:5000,vol:vol*.6,dest:out});
    });
  }
  function voice(t,dest=amb){
    const f0=rand(420,820);burst(t,rand(.18,.4),{f:f0,to:f0*rand(.8,1.3),q:6,vol:rand(.012,.03),atk:.05,dest});
    if(Math.random()<.6)burst(t+.22,rand(.12,.3),{f:f0*1.4,to:f0*1.1,q:6,vol:rand(.01,.022),atk:.04,dest});
  }
  function chord(t){
    const ch=PROG[chordI%PROG.length];chordI++;const dur=4.4;
    ch.forEach((m,i)=>{
      [-4,4].forEach(cents=>{
        const osc=ac.createOscillator(),g=ac.createGain();osc.type=i%2?'triangle':'sine';osc.frequency.value=mtof(m);osc.detune.value=cents;
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.028,t+.35);g.gain.setValueAtTime(.028,t+dur-1.1);g.gain.linearRampToValueAtTime(0,t+dur+.4);
        osc.connect(g);g.connect(musicIn);osc.start(t);osc.stop(t+dur+.5);
      });
    });
    tone(mtof(ch[0]-12),t,2.4,'sine',.09,{dest:musicIn,atk:.02,lp:400});
    tone(mtof(ch[0]-12),t+2.2,2,'sine',.06,{dest:musicIn,atk:.02,lp:400});
  }
  function arp(t){
    const ch=PROG[(chordI-1+PROG.length)%PROG.length];
    const idx=[0,2,1,3,2,1,3,2][arpI%8];arpI++;
    if(Math.random()<.78)tone(mtof(ch[idx]+12),t,.9,'triangle',.032,{dest:musicIn,lp:2200});
    if(arpI%8===5&&Math.random()<.7){const n=PENTA[Math.floor(Math.random()*PENTA.length)];tone(mtof(n),t,1.5,'sine',.04,{dest:musicIn,atk:.05})}
  }
  function tick(){
    if(!ac||!on)return;const now=ac.currentTime;
    while(nextChord<now+1.2){if(nextChord<now)nextChord=now+.05;chord(nextChord);nextChord+=4.4}
    while(nextArp<now+1.2){if(nextArp<now)nextArp=now+.05;arp(nextArp);nextArp+=.55}
    if(nextBell<now){bell(now+.05,.05);nextBell=now+rand(9,19)}
    if(nextVoice<now){voice(now+.05);if(Math.random()<.4)voice(now+.5);nextVoice=now+rand(1.4,3.8)}
    if(nextCrackle<now){burst(now+.02,.004,{type:'highpass',f:3000,vol:rand(.01,.03),dest:amb});nextCrackle=now+rand(.5,2.6)}
  }
  function applyMood(){
    if(!ac)return;const now=ac.currentTime;
    N.rain.gain.setTargetAtTime(mood.rain?.16:0,now,.7);N.rumble.gain.setTargetAtTime(mood.rain?.05:0,now,.7);
    N.wind.gain.setTargetAtTime(mood.rain?.05:.03,now,1);
    N.mur.gain.setTargetAtTime(mood.rain?.016:(mood.tod==='night'?.016:.03),now,1);
    N.cric.gain.setTargetAtTime(mood.tod==='night'&&!mood.rain?1:0,now,1.5);
  }
  /* ---------- API ---------- */
  const api={
    ensure,
    isOn:()=>on,
    set(v){
      if(!ensure())return false;on=v;
      amb.gain.setTargetAtTime(v?1:0,ac.currentTime,.6);
      if(v){nextChord=ac.currentTime+.2;nextArp=nextChord+.3;nextBell=ac.currentTime+2.2;nextVoice=ac.currentTime+.8;if(!timer)timer=setInterval(tick,250);tick();applyMood()}
      else if(timer){clearInterval(timer);timer=null}
      return true;
    },
    mood(m){Object.assign(mood,m);applyMood()},
    cub(prox){if(!ac||!N.eng)return;N.eng.gain.setTargetAtTime(on?Math.max(0,prox)*prox*.06:0,ac.currentTime,.12)},
    thunder(){if(!ensure()||!on)return;const t=ac.currentTime+.02;burst(t,2.6,{type:'lowpass',f:420,to:70,vol:.5,atk:.05});tone(55,t,2.2,'sine',.25,{to:35,lp:200})},
    vox(kind,prox=.5){if(!ensure()||!on||prox<.05)return;const t=ac.currentTime+.02,v=.05*prox;
      const f0=kind==='mom'?300:kind==='shout'?240:kind==='rao'?170:200;
      const n=kind==='rao'?3:kind==='mom'?4:2;
      for(let i=0;i<n;i++){const f=f0*(1+i*.12*(kind==='rao'?(i%2?-1:1):1));tone(f,t+i*.28,.34,'sawtooth',v,{lp:900,atk:.05,to:f*.92,dest:fxBus})}},
    ping(){if(!ensure())return;bell(ac.currentTime+.02,.07,fxBus)},
    play(name){
      if(!ensure())return;const t=ac.currentTime+.03;const f=FXS[name];if(f)f(t);
    }
  };
  /* ---------- hiệu ứng khi bấm nút hành động ---------- */
  const FXS={
    pho(t){for(let i=0;i<7;i++)tone(rand(160,300),t+i*.11,.1,'sine',.07,{to:rand(300,420)});
      tone(3100,t+.85,.25,'sine',.07);tone(4300,t+.86,.2,'sine',.05);tone(2400,t+1.05,.2,'sine',.05);
      burst(t+1.4,.7,{f:450,to:1500,q:3,vol:.16,atk:.15});burst(t+2.2,.5,{f:600,to:1200,q:3,vol:.12,atk:.1});},
    scale(t){for(let i=0;i<16;i++)burst(t+i*(.03+i*.004),.02,{type:'highpass',f:3200,vol:.09});
      tone(1568,t+.95,.9,'sine',.1);tone(2093,t+.95,.7,'sine',.05);tone(520,t+.95,.15,'triangle',.07);},
    coffee(t){for(let i=0;i<5;i++)tone(rand(880,1000),t+i*.32,.09,'sine',.09,{to:420});
      tone(2600,t+1.9,.25,'sine',.06);tone(3400,t+1.92,.2,'sine',.04);burst(t+2.4,.5,{f:700,to:1100,q:2,vol:.08,atk:.1});},
    sew(t){for(let i=0;i<22;i++){const tt=t+i*.085;burst(tt,.03,{type:'highpass',f:1800,vol:.1});tone(110+(i%2)*40,tt,.06,'square',.05,{lp:500})}},
    camera(t){burst(t,.015,{type:'highpass',f:2500,vol:.2});tone(260,t,.05,'square',.08,{lp:800});burst(t+.07,.04,{type:'highpass',f:1800,vol:.16});tone(180,t+.07,.06,'square',.06,{lp:600});
      tone(5200,t+.12,.5,'sine',.05,{to:1800});},
    cassette(t){tone(130,t,.08,'square',.1,{lp:500});burst(t,.05,{f:900,vol:.16,q:1});burst(t+.15,1.1,{type:'highpass',f:6000,vol:.04,atk:.3});
      const mel=[69,72,76,74,72,69,67,69,72,74,76,79,76,74,72,69];const out=ac.createGain();out.gain.value=1;
      const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;out.connect(lp);lp.connect(fxBus);
      mel.forEach((m,i)=>{tone(mtof(m),t+.7+i*.32,.55,'triangle',.09,{dest:out});tone(mtof(m-12),t+.7+i*.32,.55,'sine',.05,{dest:out})});
      [57,53,55,48].forEach((m,i)=>tone(mtof(m-12),t+.7+i*1.28,1.2,'sine',.08,{dest:out}));},
    cane(t){for(let i=0;i<5;i++){tone(620+i*30,t+i*.28,.24,'sawtooth',.03,{to:880,lp:1400});burst(t+i*.28,.2,{f:1200,to:700,q:2,vol:.06})}
      burst(t+1.5,.6,{f:900,to:1600,q:2,vol:.1,atk:.15});for(let i=0;i<3;i++)tone(3800+i*300,t+2.0+i*.12,.12,'sine',.05);},
    barber(t){for(let i=0;i<8;i++){const tt=t+i*.14;burst(tt,.03,{f:4500,q:3,vol:.12});burst(tt+.05,.025,{f:5200,q:3,vol:.1})}
      tone(122,t+1.3,1.1,'sawtooth',.05,{lp:900});burst(t+1.3,1.1,{type:'highpass',f:3500,vol:.05,atk:.1});},
    pump(t){for(let i=0;i<7;i++){const tt=t+i*.34;burst(tt,.2,{f:900,to:300,q:1.4,vol:.14});burst(tt+.2,.1,{f:400,to:900,q:1.4,vol:.07});tone(180+i*18,tt,.06,'sine',.04)}
      tone(2093,t+2.6,.5,'sine',.07);tone(2637,t+2.75,.5,'sine',.05);},
    bread(t){for(let i=0;i<10;i++)burst(t+i*.05+Math.random()*.03,.03,{type:'highpass',f:2200+Math.random()*1800,vol:.14});
      tone(90,t,.1,'sine',.1);burst(t+.6,.5,{type:'highpass',f:3000,vol:.06,atk:.1});for(let i=0;i<5;i++)burst(t+.7+i*.07,.03,{type:'highpass',f:2600,vol:.1});},
    che(t){burst(t,1,{f:1000,to:2000,q:2,vol:.1,atk:.2});for(let i=0;i<4;i++)tone(rand(3200,4400),t+.8+i*.15,.12,'sine',.06);tone(3600,t+1.6,.4,'sine',.07);
      burst(t+1.9,.5,{type:'highpass',f:2400,vol:.05,atk:.05});},
    book(t){for(let i=0;i<4;i++)burst(t+i*.22,.14,{f:2400,to:900,q:1.2,vol:.1});
      for(const d of [.9,1.05]){const t2=t+d;tone(430,t2,.55,'sine',.06,{to:560,atk:.08});tone(820,t2,.55,'sine',.045,{to:1000,atk:.08});tone(1500,t2,.45,'sine',.02,{atk:.08})}},
    arcade(t){[523,659,784,1047,1319,1568,2093].forEach((f,i)=>tone(f,t+i*.07,.09,'square',.06,{lp:3500}));
      tone(988,t+.7,.08,'square',.07);tone(1319,t+.78,.4,'square',.07);
      [784,988,1175,1568,1175,1568,1976].forEach((f,i)=>tone(f,t+1.3+i*.1,.11,'square',.05,{lp:3500}));},
    tea(t){burst(t,1.1,{f:800,to:1900,q:2,vol:.11,atk:.1});for(let i=0;i<4;i++)tone(rand(3000,4200),t+1.2+i*.1,.12,'sine',.05);
      for(let i=0;i<5;i++)tone(rand(130,190),t+1.7+i*.18,.14,'sine',.07,{to:rand(260,340)});burst(t+1.7,1,{f:300,to:200,q:1,vol:.05,type:'lowpass'});}
  };
  return api;
})();
