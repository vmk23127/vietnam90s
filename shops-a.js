'use strict';
/* ===== 7 tiệm đầu (toạ độ cục bộ 0..300, nền nhà y=650) ===== */
const shopArt=[];
const lantern=(x,y,c='#d52f25')=>L(x,y-14,x,y,'#333',1)+E(x,y+11,9,12,c,'stroke="#7a1410" stroke-width="1"')+R(x-5,y-1,10,3,'#d8a93a')+R(x-5,y+21,10,3,'#d8a93a')+L(x,y+24,x,y+32,'#d8a93a',1.4)+E(x,y+11,9,12,'url(#warm)','class="lit" opacity=".5"');
const stool=(x,y,c='#d2352c')=>P(`M${x-10} ${y-20} h20 l3 20 h-26Z`,c,'stroke="rgba(0,0,0,.35)"')+E(x,y-20,10,3.2,'#e4564c')+L(x-5,y-12,x+5,y-12,'rgba(0,0,0,.25)',1);
const bowl=(x,y,w=11,soup='#c79653')=>P(`M${x-w} ${y-7} h${w*2} q0 11 -${w} 11 q-${w} 0 -${w} -11Z`,'#f6f3ea','stroke="#6a8fb5" stroke-width="1"')+E(x,y-7,w,3,soup)+E(x,y-8,w*.6,1.8,'#d7e6a0');
const tableLow=(x,y,w=58)=>R(x,y-26,w,5,'#9b6a3a','stroke="#5e3d1d" stroke-width="1"')+R(x+4,y-21,3,21,'#6a4524')+R(x+w-7,y-21,3,21,'#6a4524');
const chairLow=(x,y)=>R(x-12,y-18,24,4,'#8a5a30')+R(x-11,y-14,3,14,'#6a4524')+R(x+8,y-14,3,14,'#6a4524')+R(x-12,y-38,3,22,'#6a4524')+R(x-12,y-38,5,3,'#8a5a30')+R(x-12,y-30,18,3,'#8a5a30');
const at=(x,y,inner,flip)=>`<g${y>=690?' class="outSeat"':''} transform="translate(${x},${y})${flip?' scale(-1,1)':''}">${inner}</g>`;
const steamP=(x,y,d=0)=>`<path class="steam" style="animation-delay:${d}s" d="M${x} ${y} q-7 -12 0 -22 q7 -10 0 -22 q-5 -8 0 -16" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;

/* 1. PHỞ BÒ GIA TRUYỀN */
shopArt[0]=()=>{let s='';
  s+=building({h:360,tone:'O',seed:1,roof:'flat',year:'1962',lines:[440]});
  s+=shutterWin(78,330,46,66,{mode:'half',plant:1})+shutterWin(222,330,46,66,{mode:'open',curtain:'#d98a8a'});
  s+=sign(24,446,252,42,{bg:'#a3231d',fg:'#ffd978',text:'PHỞ BÒ GIA TRUYỀN',size:27,sub:'Nước dùng ninh xương suốt đêm',subSize:8.5,cls:'f-slab',dash:'4 3'});
  s+=interior(22,498,256,152)+frameOpen(22,498,256,152)+tube(70,504,90)+tube(180,504,70);
  // tủ kính gỗ
  s+=R(28,520,96,126,'#7a4a24','stroke="#3e230f" stroke-width="2"')+R(34,526,84,92,'#f3d9a8')+R(34,526,84,92,'url(#warmWall)','class="lit" opacity=".7"');
  for(let i=0;i<3;i++){const x=48+i*26;s+=L(x,526,x,544,'#444',1.4)+E(x,556,8,16,'#bf4a45')+E(x-2,550,3,9,'#f0b9a8','opacity=".7"')+L(x-5,540,x+5,540,'#444',1.4)}
  for(let i=0;i<4;i++)s+=P(`M${44+i*20} 596 q-3 -14 3 -22 q6 8 3 22Z`,['#4c9a3c','#6bb04a','#3f8a36','#5eaa44'][i]);
  s+=R(36,604,80,8,'#f4f1e6','rx="3"')+R(34,526,84,92,'url(#glassG)')+L(76,526,76,618,'#7a4a24',2.5)+R(34,620,84,24,'#8a5a30','stroke="#3e230f"')+R(40,624,34,16,'#6a4220')+R(80,624,34,16,'#6a4220');
  // nồi nước dùng
  s+=R(146,626,70,24,'#2a2a2a')+P('M154 646 q6 -14 12 0 q6 -14 12 0 q6 -14 12 0','#ff9a2a','opacity=".9"');
  s+=R(152,590,60,38,'#c3c8cb','rx="4" stroke="#7d8286" stroke-width="1.5"')+R(158,594,8,32,'#eef2f3','opacity=".8"')+E(182,590,32,6,'#aab0b4','stroke="#7d8286"')+E(182,590,28,4,'#7a4a1a')+R(150,586,64,5,'#8f9498','rx="2"');
  s+=steamP(166,584,0)+steamP(184,584,.9)+steamP(202,584,1.7);
  s+=at(246,650,person({pose:'bust',shirt:'#f4f0e2',skin:SKIN[2],hair:'#222'}));
  s+=lantern(34,506)+lantern(266,506);
  // bàn ghế vỉa hè
  s+=stool(34,712);s+=at(66,712,person({pose:'sit',shirt:'#5b7a9a',hair:HAIRS[1]}));
  s+=tableLow(88,712,60)+bowl(110,686)+bowl(132,686,10,'#c89b58')+L(104,680,124,672,'#d9c08a',1.2);
  s+=stool(66,712)+stool(168,712);
  s+=at(244,712,person({pose:'sit',shirt:'#b4543a',skin:SKIN[1],hair:HAIRS[0],hat:0}),1)+stool(244,712)+tableLow(176,712,56)+bowl(196,686,10,'#caa05a')+stool(232,712,'#d2352c');
  return s};

/* 2. TẠP HÓA CÔ HOA */
shopArt[1]=()=>{let s='';
  s+=building({h:350,tone:'C',seed:2,roof:'flat',year:'1957',lines:[430]});
  s+=shutterWin(80,336,46,64,{mode:'open',curtain:'#8fc0d8',plant:1})+shutterWin(220,336,46,64,{mode:'closed'});
  s+=sign(22,438,256,48,{bg:'#2f6b3c',fg:'#fff1c0',text:'TẠP HÓA CÔ HOA',size:30,sub:'Bánh kẹo · Đường sữa · Xà phòng · Dầu gội',subSize:8.5,dash:'5 3'});
  s+=interior(22,498,256,152)+frameOpen(22,498,256,152);
  s+=R(22,498,256,24,'#8d949a')+rep(37,i=>L(26+i*7,498,26+i*7,522,'rgba(0,0,0,.28)',1))+R(22,520,256,4,'#5d6368')+R(130,508,16,7,'#555','rx="2"');   // cửa cuốn
  s+=tube(60,528,100);
  for(const y of [560,592]){s+=R(26,y,248,4,'#7a4a24')+R(26,y+4,248,2,'rgba(0,0,0,.3)')}
  const jc=['#e8405a','#f0a830','#7ac24a','#e2e2e8','#d66ec2','#f27a2a'];
  for(let i=0;i<8;i++){const x=34+i*22;s+=R(x,534,17,26,'rgba(215,236,248,.45)','stroke="#9bb" stroke-width=".8" rx="3"')+rep(6,j=>C(x+4+(j%3)*4.5,540+Math.floor(j/3)*8+3,2.6,jc[(i+j)%6]))+R(x-1,531,19,4,'#c33','rx="1.5"')}
  for(let i=0;i<9;i++){const x=34+i*22;if(i>2)s+=R(x,566,15,26,['#e6d8b8','#f2e3b0','#ead2c0'][i%3],'stroke="#a88" stroke-width=".7"')+R(x,572,15,6,'#d44')}
  for(let r=0;r<3;r++)for(let c=0;c<4-r;c++)s+=R(206+c*13+r*6.5,584-r*14-0,12,14,'#f4f4f0','stroke="#3b6bb5" stroke-width="1"')+R(206+c*13+r*6.5,589-r*14,12,5,'#2f5fb0');
  s+=L(46,528,46,545,'#555',1)+R(40,520,150,2,'#555');
  for(let k=0;k<12;k++)s+=`<g class="sway" style="animation-delay:${(k*.27).toFixed(2)}s"><rect x="${48+k*11}" y="523" width="7" height="22" fill="${['#e85d8a','#4aa3df','#7ac24a','#f2c14e'][k%4]}" stroke="rgba(0,0,0,.25)"/></g>`;
  s+=at(150,600,person({pose:'bust',shirt:'#d65a7a',skin:SKIN[0],hair:'#241812'})+C(0,-80,5.5,'#241812'));
  s+=R(26,600,220,50,'url(#pWood)','stroke="#4b2d14" stroke-width="2"')+R(26,598,222,6,'#b9824a')+R(24,590,226,10,'url(#glassG)')+rep(5,i=>R(34+i*40,610,32,34,'rgba(0,0,0,.18)','rx="2"'));
  s+=`<g><rect x="42" y="568" width="22" height="22" fill="rgba(215,236,248,.5)" stroke="#9bb" rx="4"/><ellipse cx="53" cy="582" rx="8" ry="5" fill="#b5651d"/><rect x="41" y="565" width="24" height="4" fill="#c33"/></g><g><rect x="76" y="568" width="22" height="22" fill="rgba(215,236,248,.5)" stroke="#9bb" rx="4"/><ellipse cx="87" cy="582" rx="8" ry="5" fill="#d93c3c"/><rect x="75" y="565" width="24" height="4" fill="#c33"/></g>`;
  // cân Nhơn Hòa
  s+=R(248,596,32,54,'#2e8b57','rx="5" stroke="#145232" stroke-width="1.5"')+C(264,616,11,'#f6f2e2','stroke="#145232" stroke-width="1.5"')+`<g class="needle" style="transform-origin:264px 616px">`+L(264,616,264,607,'#c22',1.8)+`</g>`+rep(8,i=>L(264+Math.sin(i*.8)*9,616-Math.cos(i*.8)*9,264+Math.sin(i*.8)*10.5,616-Math.cos(i*.8)*10.5,'#555',.7))+R(262,584,4,12,'#888')+E(264,583,22,4,'#c9ced1','stroke="#7d8286"')+R(256,640,16,6,'#145232');
  s+=R(4,622,16,28,'#b38d5c','rx="3"')+R(2,618,20,5,'#8a6a3c');       // bao gạo
  return s};

/* 3. CÀ PHÊ ĐEN - NÂU */
shopArt[2]=()=>{let s='';
  s+=building({h:430,tone:'Y',seed:3,roof:'flat',year:'1936',lines:[352]});
  s+=archWin(62,252,40,80,{shut:1})+archWin(150,252,40,80,{plant:1})+archWin(238,252,40,80,{shut:1});
  for(const cx of [70,150,230])s+=R(cx-22,370,44,74,'#1a1410')+R(cx-22,370,44,74,'url(#warmWall)','class="lit"')+R(cx-22,370,21,74,'url(#pLouG)','stroke="#14281d"')+R(cx+1,370,21,74,'url(#pLouG)','stroke="#14281d"')+R(cx-26,364,52,7,'#e3d29c');
  s+=balcony(36,448,228,{});
  s+=sign(150,458,128,28,{bg:'#3a2a1c',fg:'#f3e3b0',text:'CÀ PHÊ ĐEN - NÂU',size:17,cls:'f-serif',dash:'3 3',pad:18});
  // cửa xanh lá
  s+=R(18,494,126,156,'#e8d6a0')+R(24,500,114,150,'#1b120b')+R(24,500,114,150,'url(#warmWall)','class="lit" opacity=".8"')+R(24,500,56,150,'url(#pLouG)','stroke="#14281d" stroke-width="1.4"')+P('M138 500 L116 508 L116 646 L138 650Z','url(#pLouG)','stroke="#14281d" stroke-width="1.4"')+R(24,500,114,6,'#14281d')+C(74,578,3,'#d9b23a');
  // quầy bar
  s+=interior(152,494,126,156)+R(152,494,126,5,'#6a4a2a')+tube(168,504,70);
  s+=R(158,530,114,4,'#7a4a24')+rep(7,i=>R(162+i*15,512,11,18,['#6a3a1a','#8a5a2a','#d8c8a0'][i%3],'rx="2"'));
  s+=at(214,600,person({pose:'bust',shirt:'#f2eee2',skin:SKIN[2],hair:'#171310'}));
  s+=R(152,598,126,52,'url(#pWood)','stroke="#4b2d14" stroke-width="2"')+R(150,594,130,6,'#b9824a');
  for(let i=0;i<4;i++){const x=170+i*26;s+=R(x,578,12,16,'rgba(225,240,250,.55)','stroke="#9bb" rx="2"')+R(x-2,572,16,7,'#b9bec2','stroke="#6d7276"')+R(x+4,568,4,4,'#9aa0a4')+R(x+1,584,10,8,'#5a3216','opacity=".8"')}
  // hoa giấy
  s+=bougain(34,414,230,34,31)+bougain(170,196,110,46,32);
  // bàn ghế vỉa hè
  s+=chairLow(36,712)+tableLow(46,712,48)+R(60,664,9,16,'rgba(225,240,250,.55)','stroke="#9bb"')+R(58,656,13,7,'#b9bec2','stroke="#6d7276"')+`<circle class="drip" cx="64.5" cy="672" r="1.6" fill="#5a3216"/>`+R(78,672,8,10,'rgba(225,240,250,.5)','stroke="#9bb"')+R(79,676,6,6,'#5a3216');
  s+=at(34,712,person({pose:'sit',shirt:'#6b8a62',skin:SKIN[2],hair:'#cfcfcf'})+R(10,-62,26,30,'#ece6d3','stroke="#8d8570" transform="rotate(-6 20 -46)"')+L(14,-56,32,-58,'#8d8570',1)+L(14,-50,32,-52,'#8d8570',1)+L(14,-44,32,-46,'#8d8570',1),0);
  s+=chairLow(158,712)+tableLow(116,712,56)+R(130,676,8,10,'rgba(225,240,250,.5)','stroke="#9bb"')+R(131,680,6,6,'#5a3216')+R(148,676,8,10,'rgba(225,240,250,.5)','stroke="#9bb"')+R(149,680,6,6,'#5a3216');
  s+=at(168,712,person({pose:'sit',shirt:'#b88a5a',skin:SKIN[1],hair:HAIRS[0],hat:0})+R(18,-46,6,10,'rgba(225,240,250,.6)','stroke="#9bb"'),1);
  s+=at(238,712,person({pose:'sit',shirt:'#4a6f95',skin:SKIN[3],hair:HAIRS[2]}))+chairLow(238,712)+tableLow(246,712,44)+R(268,676,8,10,'rgba(225,240,250,.5)','stroke="#9bb"')+R(269,680,6,6,'#5a3216');
  s+=R(268,672,16,38,'#7a4a24','stroke="#3e230f"')+R(271,676,10,26,'#2b3a32')+T(276,686,'Nâu đá','5','#f6f0d6','f-hand')+T(276,694,'1.500đ','5','#f6f0d6','f-hand');
  return s};

/* 4. NHÀ MAY THU */
const mannequin=(x,c,pant)=>L(x,560,x,645,'#555',3)+E(x,646,15,4,'#333')+E(x,528,6,9,'#e5d2b4')+R(x-2,534,4,6,'#d9c5a5')+P(`M${x-13} 540 Q${x-14} 580 ${x-17} 628 L${x+17} 628 Q${x+14} 580 ${x+13} 540 Q${x} 546 ${x-13} 540Z`,c,'stroke="rgba(0,0,0,.25)"')+L(x,546,x,628,'rgba(0,0,0,.18)',1)+rep(8,i=>C(x-10+(i%4)*7,562+Math.floor(i/4)*26+((i*7)%9),1.7,'#f1d27a','opacity=".85"'))+(pant?R(x-12,628,10,18,pant)+R(x+2,628,10,18,pant):'');
shopArt[3]=()=>{let s='';
  s+=building({h:360,tone:'P',seed:4,roof:'tile',lines:[438]});
  s+=shutterWin(80,342,46,62,{mode:'half',curtain:'#e6c36a',wood:1})+shutterWin(220,342,46,62,{mode:'open',curtain:'#d98aa8',plant:1,wood:1});
  s+=sign(26,444,248,46,{bg:'#7a1f2b',fg:'#f6d98a',text:'NHÀ MAY THU',size:34,cls:'f-script',sub:'Áo dài · Đồ cưới · May đo vừa vặn',subSize:8.5,rim:'#f6d98a',dash:'1 3'});
  s+=interior(22,498,256,152)+frameOpen(22,498,256,152)+R(22,498,150,152,'#efe3c8')+R(22,498,150,152,'url(#warmWall)','class="lit" opacity=".7"')+tube(60,504,80);
  s+=R(22,640,150,10,'#6a4524')+mannequin(70,'#c3262e','#fbf7ea')+mannequin(128,'#e9eef6','#8a6bc2');
  s+=rep(6,i=>L(30+i*24,520,30+i*24,540,'#888',.8)+P(`M${24+i*24} 540 h12 l-2 12 h-8Z`,['#e87aa0','#6ab0d8','#f2c14e','#a77ad8','#6dc48c','#e88a5a'][i]));
  s+=R(22,498,150,152,'url(#glassG)')+L(172,498,172,650,'#e9e4d6',6)+R(18,494,158,6,'#e9e4d6')+R(18,648,158,6,'#e9e4d6');
  // kệ vải lụa
  s+=R(178,502,98,146,'#3a2414');
  [540,584,628].forEach((y,r)=>{s+=R(178,y,98,4,'#8a5a30');for(let i=0;i<4;i++){const x=184+i*23,c=['#c3262e','#2f6bb0','#e8b830','#7a3ea8','#2e9a6a','#e87aa0','#f0e0c0','#d8602a'][(r*4+i)%8];s+=R(x,y-30,20,30,c,'stroke="rgba(0,0,0,.3)"')+E(x+10,y-30,10,3,'rgba(255,255,255,.35)')+R(x+3,y-26,14,2,'rgba(255,255,255,.25)')}});
  // máy may Con Bướm
  s+=at(222,606,person({pose:'bust',shirt:'#6a9a8a',skin:SKIN[0],hair:'#241812'})+C(0,-80,5.5,'#241812'));
  s+=R(194,612,76,5,'#2a2a2a')+P('M200 617 L206 650 L214 650 L210 617Z','#1a1a1a')+P('M254 617 L258 650 L266 650 L262 617Z','#1a1a1a')+R(206,640,50,5,'#222')+`<g class="spinS" style="transform-origin:262px 632px"><circle cx="262" cy="632" r="13" fill="none" stroke="#1a1a1a" stroke-width="3"/>${rep(8,i=>L(262,632,262+Math.cos(i*.785)*12,632+Math.sin(i*.785)*12,'#333',1))}</g>`;
  s+=P('M200 612 h60 v-10 q0 -8 -10 -8 h-36 q-8 0 -8 8 v8Z','#151515')+P('M210 604 q18 -6 36 0','none','stroke="#d4a93a" stroke-width="2"')+R(246,590,4,14,'#1a1a1a')+R(236,590,16,4,'#1a1a1a')+C(242,606,4,'#bbb');
  s+=bulb(60,500,0);
  return s};

/* 5. HIỆU ẢNH ÁNH DƯƠNG */
const frameImg=(x,y,bw,i)=>{const bwc=bw?['#1a1a1a','#f4f0e4']:['#c58b2a','#fdf0c8'];seed(i*5+1);
  let s=R(x,y,26,32,bw?'#222':'#d9a63a','stroke="#3b2511" stroke-width="1.2"')+R(x+3,y+3,20,26,bw?'#b6b6b0':'#f0e6c8');
  s+=bw?R(x+3,y+3,20,26,'#ddd','opacity=".35"')+C(x+13,y+14,5,'#777')+P(`M${x+3} ${y+29} q10 -14 20 0Z`,'#555')
        :R(x+3,y+3,20,26,['#9ac4e0','#e0b6a0','#a8d09a','#e8c47a'][i%4])+C(x+13,y+14,5,['#f0c9a0','#e3b184'][i%2])+P(`M${x+3} ${y+29} q10 -14 20 0Z`,['#d44','#44a','#4a4','#d82'][i%4])+C(x+13,y+10,5.5,['#222','#5a3a22'][i%2],'opacity=".85" transform="translate(0,-2)"').replace('transform="translate(0,-2)"','');
  return s};
shopArt[4]=()=>{let s='';
  s+=building({h:400,tone:'B',seed:5,roof:'flat',year:'1948',lines:[364]});
  for(const cx of [62,150,238])s+=archWin(cx,264,40,80,{shut:cx!==150,plant:cx===150});
  for(const cx of [62,150,238])s+=archWin(cx,384,40,70,{shut:cx===150,plant:cx!==150});
  s+=sign(26,464,248,40,{bg:'#1f3558',fg:'#f3d58a',text:'HIỆU ẢNH ÁNH DƯƠNG',size:23,cls:'f-serif',sub:'Chụp thẻ · Ảnh cưới · Phóng ảnh · Rửa phim',subSize:8,rim:'#f3d58a',dash:'1 3',pad:30});
  s+=interior(22,512,256,138)+frameOpen(22,512,256,138)+R(22,512,152,138,'#e9ddc0')+R(22,512,152,138,'url(#warmWall)','class="lit" opacity=".6"');
  for(let r=0;r<2;r++)for(let c=0;c<4;c++)s+=frameImg(32+c*35,522+r*40,(r+c)%2===0,r*4+c);
  s+=R(22,606,152,44,'#5a3a1f')+R(30,612,136,32,'rgba(255,255,255,.18)','stroke="#c9ab6a"')+rep(5,i=>R(40+i*24,618,18,22,i%2?'#222':'#f0e6c8','opacity=".85"'))+R(22,512,152,138,'url(#glassG)')+L(174,512,174,650,'#e9e4d6',6);
  // phông nền + máy ảnh tripod
  s+=R(180,516,94,132,'#5a6f7a')+P('M180 640 L210 580 L232 610 L252 560 L274 640Z','#3d5a4a')+C(244,544,13,'#f2d27a')+R(180,516,94,132,'rgba(255,230,160,.15)');
  s+=at(222,650,person({pose:'sit',shirt:'#e6e2d2',skin:SKIN[1],hair:HAIRS[0]})+'',0).replace('<g ','<g opacity="0" ');
  s+=L(224,650,232,598,'#5a3a1f',3)+L(246,650,236,598,'#5a3a1f',3)+L(235,650,235,596,'#5a3a1f',3)+R(220,570,30,24,'#7a4a22','stroke="#3e230f" stroke-width="1.5"')+C(250,582,7,'#c9a43a','stroke="#3b2d10"')+C(250,582,3,'#222')+P('M220 570 Q208 584 214 618 L226 596Z','#161616');
  s+=L(266,650,266,570,'#555',2.5)+R(256,552,22,20,'#f4f4ee','stroke="#999"')+R(256,552,22,20,'url(#warm)','class="lit" opacity=".6"');
  s+=`<rect class="flashFx" x="22" y="496" width="256" height="154" fill="#fff" opacity="0"/>`;
  return s};

/* 6. BĂNG NHẠC QUÂN */
const spk=(x,y)=>R(x,y,42,78,'#7a4a24','stroke="#3e230f" stroke-width="2"')+R(x+3,y+3,36,72,'#5e3a1c')+`<g class="spk" style="transform-origin:${x+21}px ${y+52}px"><circle cx="${x+21}" cy="${y+52}" r="15" fill="#161616" stroke="#777" stroke-width="2"/><circle cx="${x+21}" cy="${y+52}" r="6" fill="#444"/></g>`+`<g class="spk" style="transform-origin:${x+21}px ${y+20}px"><circle cx="${x+21}" cy="${y+20}" r="8" fill="#161616" stroke="#777" stroke-width="1.5"/><circle cx="${x+21}" cy="${y+20}" r="3" fill="#555"/></g>`;
shopArt[5]=()=>{let s='';
  s+=building({h:370,tone:'Y',seed:6,roof:'tile',lines:[]});
  s+=shutterWin(80,320,44,62,{mode:'open',curtain:'#cc5555'})+shutterWin(220,320,44,62,{mode:'half',plant:1});
  s+=balcony(34,402,232,{laundry:1});
  s+=sign(14,420,272,62,{bg:'#1d4fa0',fg:'#fff1b8',text:'BĂNG NHẠC QUÂN',size:38,stroke:'#0c2a60',rim:'#fff1b8',dash:'6 3',pad:70});
  s+=R(14,462,272,18,'#c8302a')+T(150,475,'CASSETTE · VIDEO · ĐĨA NHẠC','11','#fff6dc','f-cond','letter-spacing="2"')+C(34,436,13,'#f2c14e','stroke="#7a1410" stroke-width="2"')+T(34,443,'♪','19','#c8302a','f-slab')+C(266,436,13,'#f2c14e','stroke="#7a1410" stroke-width="2"')+T(266,443,'♫','19','#c8302a','f-slab');
  s+=interior(22,496,256,154)+frameOpen(22,496,256,154)+tube(90,502,120);
  [540,576,612].forEach((y,r)=>{s+=R(70,y,160,4,'#7a4a24');seed(r*9+3);for(let i=0;i<10;i++){const x=72+i*15.5;
    if(r===2)s+=R(x,y-24,12,24,'#141414','stroke="#444"')+R(x+2,y-20,8,10,['#e84a4a','#3a9ad8','#f2c14e','#6ac04a'][i%4]);
    else s+=R(x,y-17,13,17,['#d8d0b8','#2a2a2a','#c84a3a','#3a6ab0','#e8c83a'][Math.floor(rnd()*5)],'stroke="rgba(0,0,0,.3)"')+R(x+2,y-12,9,5,'#f4f1e6')+C(x+4,y-9.5,1.4,'#555')+C(x+9,y-9.5,1.4,'#555')}});
  s+=spk(26,572)+spk(232,572);
  s+=at(150,608,person({pose:'bust',shirt:'#6a8ab0',skin:SKIN[1],hair:HAIRS[0]})+R(-8,-72,16,3,'#222')+C(-4,-68,3.5,'none','stroke="#222" stroke-width="1"')+C(4,-68,3.5,'none','stroke="#222" stroke-width="1"'));
  s+=R(86,608,128,42,'url(#pWood)','stroke="#4b2d14" stroke-width="2"')+R(84,604,132,6,'#b9824a')+R(108,586,84,18,'#242424','rx="3"')+rep(2,i=>`<g class="spinS" style="transform-origin:${128+i*44}px 595px"><circle cx="${128+i*44}" cy="595" r="6" fill="#d8d8d8"/><circle cx="${128+i*44}" cy="595" r="2" fill="#333"/>${L(128+i*44-5,595,128+i*44+5,595,'#333',1.2)}</g>`)+C(150,595,2.4,'#e22','class="led"');
  s+=rep(3,i=>`<text class="note" x="${52+i*196/2}" y="560" font-size="18" fill="#ffd36a" style="animation-delay:${i*.9}s">${i%2?'♪':'♫'}</text>`);
  return s};

/* 7. SẠP BÁO & NƯỚC MÍA */
shopArt[6]=()=>{let s='';
  s+=building({h:330,tone:'M',seed:7,roof:'flat',year:'1970',lines:[430]});
  s+=shutterWin(78,330,44,62,{mode:'closed',wood:1})+shutterWin(222,330,44,62,{mode:'open',curtain:'#9ac4a0',wood:1});
  s+=T(150,420,'SỮA · BÁNH · KẸO · THUỐC','15','rgba(90,50,20,.4)','f-slab','letter-spacing="1.5"');
  s+=R(22,448,256,202,'#7d8c82','stroke="#46524a" stroke-width="3"')+rep(29,i=>L(24,452+i*7,276,452+i*7,'rgba(0,0,0,.28)',1))+R(22,448,256,10,'#5f6d65')+T(150,520,'XIN ĐỪNG ĐỂ XE','21','rgba(255,255,255,.55)','f-slab','letter-spacing="2"')+E(70,600,30,40,'#8a4a2a','opacity=".25"')+E(240,560,24,60,'#8a4a2a','opacity=".22"');
  // sạp báo
  s+=R(26,540,5,110,'#6a4524')+R(133,540,5,110,'#6a4524')+P('M18 548 L146 548 L138 528 L26 528Z','#2e5da8')+rep(8,i=>P(`M${24+i*16} 548 L${30+i*16} 548 L${36+i*14} 528 L${28+i*14} 528Z`,'#fff','opacity=".85"'))+R(18,548,128,4,'#14397a');
  s+=L(32,560,132,560,'#6b5a44',1.2);
  for(let i=0;i<7;i++){s+=`<g class="sway" style="animation-delay:${i*.3}s"><rect x="${34+i*14}" y="560" width="11" height="32" fill="${i%2?'#efe6c8':'#f6f0dc'}" stroke="rgba(0,0,0,.3)"/>${L(36+i*14,566,43+i*14,566,'#666',1)+L(36+i*14,572,43+i*14,572,'#999',1)+L(36+i*14,578,43+i*14,578,'#999',1)}</g>`}
  s+=P('M26 604 L138 604 L142 650 L22 650Z','#8a5a33','stroke="#4b2d14" stroke-width="2"');
  const cv=[['Tuổi Trẻ','#efe6c8','#222'],['Hoa Học Trò','#e8508a','#fff'],['Mực Tím','#6a4cc2','#fff'],['Thế Giới','#2f8a6a','#fff'],['Tuổi Trẻ','#efe6c8','#222']];
  cv.forEach((c,i)=>{s+=R(30+i*22,610,19,28,c[1],'stroke="rgba(0,0,0,.4)"')+`<text x="${39.5+i*22}" y="622" font-size="4.6" fill="${c[2]}" text-anchor="middle" class="f-cond">${c[0]}</text>`+R(32+i*22,626,15,8,'rgba(0,0,0,.18)')});
  s+=at(84,606,person({pose:'bust',shirt:'#7a8a5a',skin:SKIN[2],hair:'#bbb'})+R(-2,-46,24,30,'#f0e8d0','stroke="#8d8570"'),0);
  // xe nước mía
  s+=bulb(0,0,0).replace(/.*/,'');
  s+=P('M156 498 Q214 470 272 498Z','#d8352a','stroke="#7a1410" stroke-width="1.5"')+rep(5,i=>P(`M${156+i*23.2} 498 Q${180+i*5} 484 ${214} 477`,'none','stroke="#fff" stroke-width="3" opacity=".7"'))+L(214,477,214,610,'#6a4a2a',3)+T(214,492,'NƯỚC MÍA','10','#fff','f-slab');
  s+=at(150,650,person({pose:'stand',shirt:'#e8c84a',skin:SKIN[1],hair:'#222',hat:1,tf:''}),0).replace('translate(150,650)','translate(152,650)');
  s+=R(164,606,106,24,'url(#pWood)','stroke="#4b2d14" stroke-width="2"')+R(162,602,110,6,'#b9824a')+rep(2,i=>`<g class="wheel"><circle cx="${186+i*58}" cy="636" r="16" fill="none" stroke="#2a2a2a" stroke-width="4"/>${rep(8,j=>L(186+i*58,636,186+i*58+Math.cos(j*.785)*14,636+Math.sin(j*.785)*14,'#777',1))}</g>`)+L(164,616,150,640,'#6a4524',4);
  s+=R(196,552,36,52,'#2a2a2a','stroke="#111"')+C(214,568,10,'#9a9a9a','stroke="#444"')+C(214,586,10,'#9a9a9a','stroke="#444"')+R(200,556,28,4,'#555')+`<g class="spinS crank" style="transform-origin:246px 574px"><circle cx="246" cy="574" r="17" fill="none" stroke="#2a2a2a" stroke-width="4"/>${L(246,574,246,556,'#2a2a2a',3)+L(246,574,232,583,'#2a2a2a',3)+L(246,574,260,583,'#2a2a2a',3)+C(246,556,3.5,'#c33')}</g>`+L(232,574,228,574,'#2a2a2a',4);
  s+=P('M174 600 L204 566 M180 600 L208 568 M168 600 L200 570','none','stroke="#3f8a3a" stroke-width="5" stroke-linecap="round"')+rep(5,i=>L(176+i*5,590-i*5,181+i*5,586-i*5,'#2a5a28',1.2));
  s+=R(240,596,10,16,'rgba(225,240,250,.6)','stroke="#9bb"')+R(241,601,8,10,'#b7d65a','opacity=".9"')+rep(2,i=>R(241+i*3,598+i*3,3,3,'#fff','opacity=".8"'));
  s+=rep(6,i=>L(262+i*3,540+(i%2)*4,264+i*3,610,i%2?'#3f8a3a':'#5a3a7a',4,'stroke-linecap="round"'))+rep(5,i=>L(262,560+i*10,285,560+i*10-1,'rgba(255,255,255,.3)',1))+rep(4,i=>C(256+(i%2)*7,598-Math.floor(i/2)*4,4,'#f28c1c')).replace(/class="wheel"/g,'');
  return s};
