'use strict';
/* ===== 7 tiệm sau ===== */
const kid=(x,y,shirt,flip,book)=>`<g${y>=690?' class="outSeat"':''} transform="translate(${x},${y})${flip?' scale(-1,1)':''}"><g transform="scale(.8)">${person({pose:'sit',shirt,skin:SKIN[(x|0)%4],hair:HAIRS[(x|0)%4]})}${book?R(14,-50,14,17,book,'stroke="rgba(0,0,0,.35)" transform="rotate(-8 20 -42)"'):''}</g></g>`;
const glassCup=(x,y,w=12,h=22,layers=['#8a1f1a','#e8f0e0','#fff'])=>R(x,y,w,h,'rgba(225,240,250,.5)','stroke="#9bb" rx="2"')+layers.map((c,i)=>R(x+1.5,y+h-5-i*5,w-3,5,c,'opacity=".92"')).join('')+L(x+w*.6,y+1,x+w*.9,y-8,'#d22',1.6);

/* 8. TIỆM HỚT TÓC CHÚ TƯ */
shopArt[7]=()=>{let s='';
  s+=building({h:350,tone:'G',seed:8,roof:'tile',lines:[428]});
  s+=shutterWin(90,330,46,60,{mode:'open',curtain:'#e4d27a',plant:1})+shutterWin(220,330,46,60,{mode:'half'});
  s+=sign(40,436,238,44,{bg:'#b22a22',fg:'#fff4d2',text:'TIỆM HỚT TÓC CHÚ TƯ',size:22,sub:'Hớt tóc nam · Gội đầu · Cạo râu',subSize:8.5,rim:'#2c5ba8',dash:'6 2'});
  s+=interior(38,492,240,158)+frameOpen(38,492,240,158)+tube(110,498,100);
  // cột xoay
  s+=R(8,478,22,8,'#c9a43a','rx="3"')+R(8,566,22,8,'#c9a43a','rx="3"')+`<g transform="translate(11,490)"><g clip-path="url(#poleClip)" transform="scale(1,1.08)"><rect class="poleStripes" x="-10" y="-40" width="40" height="190" fill="url(#pStripe)"/></g><rect x="0" y="0" width="16" height="76" rx="8" fill="url(#glassG)" stroke="#9bb"/></g>`+C(19,482,5,'#c9a43a');
  // gương
  s+=R(112,512,136,86,'#5e3c1c','stroke="#2e1c0a" stroke-width="2"')+R(119,519,122,72,'#cfe3e8')+P('M119 519 L160 519 L119 560Z','rgba(255,255,255,.5)')+P('M200 591 L241 550 L241 591Z','rgba(255,255,255,.3)')+E(160,560,11,14,'rgba(90,70,60,.4)')+P('M138 590 q22 -24 44 0Z','rgba(240,240,240,.4)');
  s+=R(112,598,136,5,'#7a4a24')+rep(6,i=>R(120+i*20,582+(i%2)*2,8,16,['#2a9d8f','#e9c46a','#e76f51','#8ab17d','#264653','#f4a261'][i],'rx="2" opacity="0"'))+rep(6,i=>R(120+i*21,584,9,14,['#2a9d8f','#e9c46a','#e76f51','#8ab17d','#6a8ab0','#f4a261'][i],'rx="2"')+R(122+i*21,580,5,4,'#ccc'));
  // bảng dụng cụ
  s+=R(48,520,56,50,'#6a4524','stroke="#3e230f"')+`<g class="snip" style="transform-origin:66px 546px">`+L(60,532,74,560,'#c9ced1',2.4)+L(74,532,60,560,'#c9ced1',2.4)+C(59,564,4,'none','stroke="#9a3a2a" stroke-width="2"')+C(75,564,4,'none','stroke="#9a3a2a" stroke-width="2"')+`</g>`+R(84,528,14,22,'#2a2a2a','rx="3"')+L(88,528,88,522,'#888',2)+L(94,528,94,522,'#888',2)+L(48,520,104,520,'#3e230f',1);
  // ghế hớt tóc + khách + chú Tư
  s+=R(176,636,34,14,'#3a3a3a')+R(188,606,10,32,'#b9bec2','stroke="#777"')+P('M160 608 h56 v10 h-56Z','#a3231d','stroke="#5e1410"')+P('M214 608 L232 548 L246 552 L228 618Z','#a3231d','stroke="#5e1410"')+R(158,614,60,5,'#7a1812')+L(162,622,162,640,'#b9bec2',3)+R(150,636,20,5,'#b9bec2')+P('M170 610 h26 l-2 -26 h-22Z','#f4f4ee')+P('M168 612 q-2 -36 6 -42 l24 0 q8 8 8 42Z','#f2f2ec','stroke="#cfcfc6"');
  s+=C(190,566,9,SKIN[1])+P('M181 564 Q190 553 199 564 Q190 558 181 564Z','#1b1410')+R(185,573,10,5,SKIN[1]);
  s+=at(138,650,person({pose:'stand',shirt:'#f0f0e8',pants:'#2a3050',skin:SKIN[2],hair:'#1b1410'})+P('M-4 -68 q4 3 8 0 l-1 2 q-3 1 -6 0Z','#1b1410')+L(11,-56,28,-74,'#f0f0e8',5)+C(29,-76,3,SKIN[2])+`<g class="snip" style="transform-origin:32px -78px">`+L(30,-80,40,-92,'#c9ced1',2)+L(36,-80,34,-92,'#c9ced1',2)+`</g>`);
  s+=R(240,626,8,24,'#555','opacity="0"');
  // vỉa hè: ghế chờ + radio
  s+=R(52,690,70,6,'#9b6a3a','stroke="#5e3d1d"')+R(56,696,5,16,'#6a4524')+R(112,696,5,16,'#6a4524')+R(52,672,6,18,'#7a4a24')+R(116,672,6,18,'#7a4a24')+R(52,672,70,5,'#9b6a3a');
  s+=at(86,712,person({pose:'sit',shirt:'#b88a5a',skin:SKIN[0],hair:'#bbb'})+R(12,-60,22,27,'#f0e8d0','stroke="#8d8570"'),0).replace(/translate\(86,712\)/,'translate(88,696)');
  s+=plant(260,712,12)+plant(276,712,9);
  return s};

/* 9. SỬA XE ĐẠP - BƠM VÁ */
shopArt[8]=()=>{let s='';
  s+=building({h:340,tone:'Y',seed:9,roof:'flat',year:'1975',lines:[]});
  s+=shutterWin(78,322,44,56,{mode:'closed'})+shutterWin(222,322,44,56,{mode:'half',curtain:'#8fb0d8'});
  s+=sign(34,392,150,30,{bg:'#f6f1e0',fg:'#c22a22',text:'SỬA XE ĐẠP',size:23,frame:'#6a4a2a',rim:'#c22a22'});
  s+=sign(22,432,256,44,{bg:'#5f4126',fg:'#f6f0dc',text:'BƠM VÁ - ÉP BIỂN SỐ',size:26,frame:'#2f1e0f',stroke:'rgba(0,0,0,.3)',rim:'#f6f0dc',dash:'8 4'});
  s+=interior(22,490,152,160)+frameOpen(22,490,152,160)+bulb(100,494,0);
  s+=R(32,506,84,42,'#6a4524','stroke="#3e230f"')+rep(4,i=>L(42+i*18,512,42+i*18,540,'#aaa',2.2))+C(110,526,8,'none','stroke="#bbb" stroke-width="3"')+L(40,508,40,500,'#555',2);
  s+=`<g transform="translate(112,650) scale(.92)">${bicycle({norider:1})}</g>`;
  s+=at(64,650,person({pose:'bust',shirt:'#8a8a7a',skin:SKIN[2],hair:'#171310'}));
  s+=R(30,640,60,10,'#2a2a2a','rx="2"');
  // lốp treo tường + biển số
  for(let i=0;i<6;i++){const x=198+(i%3)*30,y=520+Math.floor(i/3)*60;s+=L(x,y-30,x,y-22,'#444',2)+C(x,y,22,'none','stroke="#161616" stroke-width="8"')+C(x,y,17,'none','stroke="#b9b9b9" stroke-width="1.4"')+(i%2?rep(14,j=>L(x+Math.cos(j*.449)*19,y+Math.sin(j*.449)*19,x+Math.cos(j*.449)*25,y+Math.sin(j*.449)*25,'#333',1.2)):'')}
  for(let i=0;i<3;i=i+1){s+=R(188+i*32,632,28,12,'#f2f2f0','stroke="#555"')+T(202+i*32,641,['29-B1','30-C4','29-T7'][i],'7','#222','f-cond')}
  // bơm tay cao + thau nước
  s+=R(28,572,12,128,'#2f6fb0','stroke="#143a66" stroke-width="1.5"')+R(26,566,16,8,'#c9ced1')+`<g class="pumpH">`+L(34,566,34,540,'#bbb',3)+R(14,536,40,7,'#222','rx="3"')+`</g>`+R(20,700,28,8,'#2a2a2a')+P('M40 690 Q70 700 88 700','none','stroke="#222" stroke-width="3"');
  s+=P('M96 676 h60 l-6 34 h-48Z','#4a7aa8','stroke="#244a70" stroke-width="2"')+E(126,676,30,6,'#8ec6e8')+`<path d="M102 678 q24 -14 48 0" fill="none" stroke="#161616" stroke-width="7"/>`+rep(3,i=>`<circle class="bubble" cx="${118+i*10}" cy="676" r="2.6" fill="#fff" style="animation-delay:${i*.5}s"/>`);
  s+=at(188,712,person({pose:'sit',shirt:'#9a8a6a',skin:SKIN[2],hair:'#171310'})+L(14,-30,2,-8,'#aaa',3),1)+R(176,692,24,4,'#7a4a24')+R(178,696,3,16,'#6a4524')+R(194,696,3,16,'#6a4524');
  return s};

/* 10. BÁNH MÌ & XÔI SÁNG */
const baguette=(x,y,r=0)=>`<g transform="rotate(${r} ${x} ${y})"><path d="M${x-26} ${y} q0 -7 8 -7 h36 q8 0 8 7 q0 7 -8 7 h-36 q-8 0 -8 -7Z" fill="#e2a640" stroke="#a8701e" stroke-width="1"/>${rep(4,i=>L(x-14+i*10,y-5,x-8+i*10,y+3,'#f8e6a8',2))}</g>`;
shopArt[9]=()=>{let s='';
  s+=building({h:340,tone:'O',seed:10,roof:'flat',year:'1968',lines:[420]});
  s+=shutterWin(78,318,46,60,{mode:'open',curtain:'#e8e0c0'})+shutterWin(222,318,46,60,{mode:'closed',wood:1});
  s+=sign(24,430,252,42,{bg:'#8a5a2a',fg:'#fff0c0',text:'BÁNH MÌ NÓNG GIÒN - XÔI SÁNG',size:19,cls:'f-slab',sub:'Pa-tê · chả · xôi lạc · xôi xéo',subSize:8.5,frame:'#3e230f',dash:'3 3',pad:22});
  s+=interior(22,484,256,166)+frameOpen(22,484,256,166);
  for(let i=0;i<16;i++)s+=R(24+i*8,486,8,162,i<8?'url(#pWood)':'none',i<8?'stroke="#3e230f" stroke-width="1"':'');
  s+=R(150,486,126,162,'#1e130a')+R(150,486,126,162,'url(#warmWall)','class="lit" opacity=".9"')+tube(170,492,70);
  s+=chalk(160,520,90,36,['Bánh mì 500đ','Xôi · Trà đá 100đ'],{sz:10});
  s+=R(150,592,126,6,'#7a4a24')+rep(5,i=>R(158+i*22,568,18,24,'#d8c08a','stroke="#8a6a30"')+R(158+i*22,568,18,4,'#c33'));
  // xe bánh mì kính
  s+=P('M24 586 Q84 548 144 586Z','#e8e0cc','stroke="#8a8470" stroke-width="2"')+rep(6,i=>P(`M${24+i*20} 586 Q${40+i*14} 560 ${84} 556 Q${70+i*10} 570 ${44+i*20} 586Z`,'#c9322a','opacity=".55"'))+L(84,556,84,670,'#6a4524',3);
  s+=R(30,594,108,70,'rgba(220,238,246,.35)','stroke="#6a4524" stroke-width="4"')+R(30,594,108,70,'url(#warmWall)','class="lit" opacity=".35"');
  [[56,604],[92,604],[124,604],[48,622],[84,622],[120,622],[56,640],[94,640],[126,640]].forEach(([x,y],i)=>{s+=baguette(x,y+4,i%2?-8:6)});
  s+=R(30,594,108,70,'url(#glassG)')+L(84,594,84,664,'#6a4524',2)+R(26,664,116,18,'url(#pWood)','stroke="#3e230f" stroke-width="2"')+rep(2,i=>`<g class="wheel"><circle cx="${52+i*64}" cy="694" r="18" fill="none" stroke="#2a2a2a" stroke-width="4"/>${rep(8,j=>L(52+i*64,694,52+i*64+Math.cos(j*.785)*16,694+Math.sin(j*.785)*16,'#777',1))}</g>`)+L(142,672,168,700,'#6a4524',4)+R(34,682,100,8,'#7a4a24');
  s+=at(104,712,'','').replace(/<g.*<\/g>/,'');
  // xôi gói lá chuối
  s+=stool(204,712,'#3b6bb5');
  s+=E(204,668,38,14,'#d8b36a','stroke="#8a6a30" stroke-width="2"')+P('M166 668 Q168 700 204 702 Q240 700 242 668Z','#c9a050','stroke="#8a6a30" stroke-width="2"')+rep(12,i=>L(170+i*6.5,672,172+i*6.2,700,'rgba(90,60,20,.4)',1.2))+E(204,668,32,9,'#f3eed8')+rep(4,i=>`<g><path d="M${186+i*10} 662 l7 -3 l7 5 l-4 7 l-9 -1Z" fill="#4f9a3c" stroke="#2f6a26"/>${L(188+i*10,663,200+i*10,662,'#e8d9a0',1)}</g>`)+steamP(196,656,.3)+steamP(214,656,1.2);
  s+=at(248,712,person({pose:'sit',shirt:'#c25a7a',skin:SKIN[0],hair:HAIRS[0],hat:1}),1)+stool(248,712,'#3b6bb5');
  s+=R(266,658,20,54,'#2d7a8a','rx="4" stroke="#17505c" stroke-width="1.5"')+R(268,654,16,6,'#8a8a8a')+R(262,684,6,5,'#bbb')+R(270,666,12,8,'rgba(255,255,255,.35)')+glassCup(262,698,7,12,['#d8b060']);
  return s};

/* 11. CHÈ THẬP CẨM - SINH TỐ */
shopArt[10]=()=>{let s='';
  s+=building({h:350,tone:'B',seed:11,roof:'flat',year:'1965',lines:[428]});
  s+=shutterWin(80,330,46,58,{mode:'half',curtain:'#f0b8c8',plant:1})+shutterWin(220,330,46,58,{mode:'open',curtain:'#cfe8c8'});
  s+=sign(22,436,256,44,{bg:'#f6bccd',fg:'#7a1f4a',text:'CHÈ THẬP CẨM - SINH TỐ',size:19,cls:'f-serif',pad:78,sub:'Đậu xanh · đậu đỏ · sương sáo · thạch dừa',subSize:8.5,rim:'#7a1f4a',dash:'2 3',frame:'#7a1f4a'});
  s+=C(36,458,10,'#fff','stroke="#7a1f4a" stroke-width="1.5"')+C(264,458,10,'#fff','stroke="#7a1f4a" stroke-width="1.5"');
  s+=interior(22,492,256,158)+frameOpen(22,492,256,158)+tube(60,498,70)+tube(170,498,70);
  s+=R(26,514,248,58,'#fdf0d6','opacity=".18"');
  s+=at(150,586,person({pose:'bust',shirt:'#e4709a',skin:SKIN[0],hair:'#241812'})+C(0,-80,5,'#241812'));
  // tủ kính chè
  s+=R(30,586,240,64,'#e8e4da','stroke="#9a968a" stroke-width="2"')+R(36,590,228,40,'#f9f6ec')+R(36,590,228,40,'url(#warmWall)','class="lit" opacity=".5"');
  const cols=['#e8c84a','#8a1f1a','#1a1a1a','#f4f0e0','#7ac24a','#f09ab0','#e8f0e0','#a98ad0'];
  for(let i=0;i<8;i++){const x=44+i*28;s+=P(`M${x-11} 606 h22 q0 14 -11 14 q-11 0 -11 -14Z`,'#f6f3ea','stroke="#6a8fb5" stroke-width="1"')+E(x,606,11,3.4,cols[i])+rep(5,j=>C(x-6+j*3,604,1.4,cols[(i+j)%8],'opacity=".85"'))+E(x-3,603,3,1,'rgba(255,255,255,.55)')}
  s+=R(36,590,228,40,'url(#glassG)')+L(36,590,264,590,'#8a867a',2)+R(30,632,240,18,'#d86a8f')+rep(10,i=>C(46+i*24,641,5,'#fff','opacity=".8"'));
  // ly cao + máy bào đá + máy xay
  [[44,'#8a1f1a'],[62,'#7ac24a'],[80,'#f4f0e0']].forEach(([x,c],i)=>{s+=glassCup(x,556,13,28,[c,'#e8f0e0','#fff','#fff'])});
  s+=R(214,552,34,34,'#c5c9cc','stroke="#7d8286"')+R(222,540,18,14,'rgba(235,245,250,.8)','stroke="#9bb"')+`<g class="spinS" style="transform-origin:254px 570px"><circle cx="254" cy="570" r="9" fill="none" stroke="#333" stroke-width="3"/>${L(254,570,254,561,'#333',2.5)}</g>`+R(180,560,26,26,'rgba(215,236,248,.5)','stroke="#9bb"')+R(184,546,18,16,'#6a4524')+rep(3,i=>E(190+i*5,590,0,0,'none'));
  s+=chalk(104,520,64,38,['Chè 800đ','Sinh tố 1.500đ'],{sz:9.5,bg:'#3a2a40'});
  // học sinh ăn chè
  s+=stool(70,712,'#4a7ac8')+kid(68,712,'#f4f2ec',0,null)+R(84,682,6,10,'rgba(225,240,250,.5)','stroke="#9bb"')+R(85,686,4,6,'#8a1f1a')+stool(226,712,'#4a7ac8')+kid(224,712,'#f4f2ec',1,null)+tableLow(142,712,50)+glassCup(152,676,9,16,['#7ac24a','#e8f0e0'])+glassCup(172,676,9,16,['#8a1f1a','#fff']);
  s+=stool(150,712,'#e4709a')+R(0,0,0,0,'none');
  return s};

/* 12. HIỆU SÁCH CŨ & TRUYỆN TRANH */
shopArt[11]=()=>{let s='';
  s+=building({h:360,tone:'M',seed:12,roof:'tile',lines:[434]});
  s+=shutterWin(84,338,46,60,{mode:'open',curtain:'#e8d8a8',wood:1})+shutterWin(216,338,46,60,{mode:'half',plant:1,wood:1});
  s+=sign(22,442,256,46,{bg:'#e6d3a0',fg:'#4a2f14',text:'HIỆU SÁCH CŨ &amp; TRUYỆN TRANH',size:19,cls:'f-serif',sub:'Thuê truyện · Đổi sách · Sách giáo khoa cũ',subSize:8.5,frame:'#4a2f14',rim:'#4a2f14',dash:'4 2'});
  s+=interior(22,498,256,152)+frameOpen(22,498,256,152)+bulb(150,498,0);
  const covers=[['Đôrêmon','#3a8ad8','#fff'],['Dũng Sĩ Hesman','#7a3ea8','#ffe36a'],['7 Viên Ngọc Rồng','#e8802a','#fff'],['Đôrêmon','#3a8ad8','#fff'],['Hesman','#7a3ea8','#ffe36a']];
  for(const [x0,w] of [[26,92],[182,92]]){
    s+=R(x0,504,w,146,'#5e3a1c','stroke="#2e1c0a" stroke-width="2"');
    [504+34,504+68,504+102,650-4].forEach((y,r)=>{s+=R(x0,y,w,4,'#7a4a24');seed(r*7+x0);let x=x0+4;while(x<x0+w-8){const bw=rr(5,11),bh=rr(20,30);const lean=rnd()<.1;s+=R(x,y-bh,bw,bh,['#c84a3a','#3a6ab0','#e8c83a','#4a8a5a','#8a5a9a','#d8d0b8','#e87a2a','#2a2a3a'][Math.floor(rnd()*8)],`stroke="rgba(0,0,0,.3)" ${lean?`transform="rotate(8 ${x} ${y})"`:''}`)+R(x+1,y-bh+4,bw-2,2,'rgba(255,255,255,.55)');x+=bw+1}});
    covers.slice(0,3).forEach((c,i)=>{const cx=x0+6+i*28,cy=626-(x0>100?0:0);s+=R(cx,cy-30,24,32,c[1],'stroke="rgba(0,0,0,.4)"')+`<path d="M${cx+12} ${cy-26} l3 7 l7 1 l-5 5 l2 7 l-7 -4 l-7 4 l2 -7 l-5 -5 l7 -1Z" fill="${c[2]}" opacity=".35"/><text x="${cx+12}" y="${cy-2}" font-size="4.8" fill="${c[2]}" text-anchor="middle" class="f-cond">${c[0]}</text>`});
  }
  s+=R(124,520,52,40,'#2a1c10','stroke="#6a4524" stroke-width="2"')+L(150,520,150,560,'#6a4524',1)+chalk(116,570,68,36,['THUÊ TRUYỆN','200đ / cuốn'],{sz:9,bg:'#2f3a2a',cls:'f-hand'});
  s+=rep(5,i=>R(126+i*10,572-i*0,0,0,'none'));
  // sách giáo khoa cũ chồng + giá xoay
  s+=rep(5,i=>R(138-(i%2)*3,642-i*6,26,6,['#4a8a5a','#c84a3a','#3a6ab0','#e8c83a','#8a5a9a'][i],'stroke="rgba(0,0,0,.35)"'));
  s+=R(2,600,22,112,'#7a4a24','stroke="#3e230f"')+rep(4,i=>R(5,606+i*26,16,22,['#e84a4a','#3a9ad8','#f2c14e','#6ac04a'][i],'stroke="rgba(0,0,0,.4)"'));
  // trẻ con ngồi đọc
  s+=stool(80,712,'#3b6bb5')+kid(80,712,'#e4a34a',0,'#e8508a')+stool(138,712,'#d2352c')+kid(138,712,'#6a9ad8',1,'#3a8ad8')+stool(214,712,'#3b8a5b')+kid(214,712,'#f0e4d0',1,'#e8802a')+stool(256,712,'#d2352c')+kid(256,712,'#d86a6a',1,'#7a3ea8');
  return s};

/* 13. ĐIỆN TỬ BĂNG (4 NÚT) */
const crt=(x,y,k)=>{let s='';
  s+=R(x,y,78,64,'#d6cfb8','stroke="#8a826a" stroke-width="2" rx="6"')+R(x+7,y+6,52,44,'#0e0e12','rx="8"')+C(x+68,y+18,3.2,'#6a6450')+C(x+68,y+30,3.2,'#6a6450')+R(x+63,y+40,10,6,'#8a826a')+L(x+30,y,x+14,y-22,'#888',1.6)+L(x+36,y,x+56,y-24,'#888',1.6)+C(x+14,y-22,2,'#aaa')+C(x+56,y-24,2,'#aaa');
  s+=`<g class="crt" clip-path="inset(0)"><rect x="${x+9}" y="${y+8}" width="48" height="40" fill="${k===0?'#6ac8f0':'#070b1c'}" rx="6"/>`;
  if(k===0){
    s+=E(x+20,y+18,7,3,'#fff','opacity=".9"')+E(x+44,y+14,6,2.6,'#fff','opacity=".9"')+R(x+9,y+38,48,10,'#7a4a24')+`<g class="pixScroll">${rep(8,i=>R(x+9+i*8,y+38,4,5,'#a8652f')+R(x+13+i*8,y+43,4,5,'#a8652f')+R(x+9+i*8,y+36,8,2,'#4ca838'))}</g>`;
    s+=R(x+24,y+26,10,2,'#7a4a24')+R(x+24,y+24,10,2,'#e8c84a','opacity="0"')+rep(3,i=>R(x+16+i*11,y+16+(i%2)*3,3,3,'#ffd23a'));
    s+=`<g class="pixRun">${R(x+11,y+28,6,2,'#e85a2a')+R(x+10,y+30,8,5,'#f4f0e0')+R(x+11,y+35,2,3,'#2a3a8a')+R(x+15,y+35,2,3,'#2a3a8a')+R(x+17,y+31,2,2,'#f0c9a0')}</g>`+R(x+47,y+33,6,5,'#8a3ea8')+R(x+48,y+31,4,2,'#8a3ea8');
  }else{
    s+=rep(14,i=>R(x+11+(i*7)%44,y+10+(i*11)%22,1.5,1.5,'#fff','opacity=".8"'));
    s+=`<g class="pixInv">${rep(3,r=>rep(5,c=>R(x+14+c*8,y+12+r*7,5,4,['#e84a4a','#e8c83a','#6ac04a'][r])))}</g>`+R(x+31,y+40,8,3,'#6ac04a')+R(x+34,y+37,2,3,'#6ac04a')+`<rect class="pixShot" x="${x+34.5}" y="${y+36}" width="1.5" height="4" fill="#fff"/>`;
  }
  s+=`</g><rect x="${x+9}" y="${y+8}" width="48" height="40" fill="${k===0?'#6ac8f0':'#9ab8ff'}" opacity=".18" rx="6" class="tvGlowRect"/>`;
  return s};
const pad=(x,y)=>R(x,y,26,12,'#8a8a8a','stroke="#444" rx="3"')+R(x+4,y+5,8,2.4,'#222')+R(x+7.3,y+2,2.4,8,'#222')+C(x+17,y+6,2.4,'#c22')+C(x+22,y+6,2.4,'#c22')+R(x+13,y+9,4,1.8,'#444');
shopArt[12]=()=>{let s='';
  s+=building({h:340,tone:'G',seed:13,roof:'flat',year:'1980',lines:[418]})+R(4,310,292,340,'rgba(20,30,70,.22)');
  s+=shutterWin(80,318,46,58,{mode:'closed',wood:1})+shutterWin(220,318,46,58,{mode:'half',wood:1,curtain:'#5a6aa8'});
  s+=sign(24,430,252,48,{bg:'#14172c',fg:'#ffd23a',text:'ĐIỆN TỬ BĂNG (4 NÚT)',size:22,cls:'f-chon',rim:'#ff5a8a',dash:'2 5',frame:'#3a1f55',stroke:'#c22a6a',pad:30});
  s+=rep(20,i=>C(30+i*12.6,430-4+(i%2)*0,2.6,i%2?'#ff5a8a':'#ffd23a',`class="blink" style="animation-delay:${(i%4)*.25}s"`))+rep(20,i=>C(30+i*12.6,482,2.6,i%2?'#ffd23a':'#ff5a8a',`class="blink" style="animation-delay:${(i%4)*.25}s"`));
  s+=R(22,490,256,160,'#0d1020')+R(22,490,256,160,'rgba(70,110,230,.18)','class="litBlue"')+frameOpen(22,490,256,160);
  s+=R(30,510,34,22,'#c22a22','stroke="#fff" stroke-width="1.5"')+T(47,520,'CẤM','7','#fff','f-slab')+T(47,528,'CÁ ĐỘ','6.5','#fff','f-slab')+chalk(70,508,72,36,['500đ / 30 phút','1.000đ / giờ'],{sz:9,bg:'#141a3a',fg:'#ffd23a'});
  s+=R(34,606,236,8,'#7a4a24','stroke="#3e230f"')+R(40,614,6,36,'#5e3a1c')+R(258,614,6,36,'#5e3a1c');
  s+=crt(50,544,0)+crt(172,544,1);
  s+=R(130,592,44,14,'#bdb59c','stroke="#756f58"')+R(134,596,10,6,'#2a2a2a')+R(148,596,10,6,'#2a2a2a')+C(166,599,3,'#c22')+`<path d="M${130+2} 606 q-30 40 -60 46 M160 606 q20 46 60 46" fill="none" stroke="#222" stroke-width="1.5" opacity=".8"/>`;
  s+=pad(100,655).replace(/y="655"/g,'y="640"');
  s+=stool(78,712,'#3b6bb5')+kid(78,712,'#e4a34a',0,null)+pad(96,670)+stool(210,712,'#3b8a5b')+kid(210,712,'#6aaad8',1,null)+pad(166,672);
  s+=`<g class="cheer">${at(130,712,person({pose:'cheer',shirt:'#e86a6a',skin:SKIN[1],hair:HAIRS[0],pants:'#3a4a7a'}))}</g><g class="cheer" style="animation-delay:.2s">${at(160,712,person({pose:'cheer',shirt:'#6ac07a',skin:SKIN[3],hair:HAIRS[2],pants:'#4a4a4a'}),1)}</g><g class="cheer" style="animation-delay:.35s">${at(246,712,person({pose:'cheer',shirt:'#f2c14e',skin:SKIN[0],hair:HAIRS[1],pants:'#5a3a3a'}))}</g>`;
  return s};

/* 14. GÁNH HÀNG RONG & TRÀ ĐÁ */
shopArt[13]=()=>{let s='';
  s+=building({h:330,tone:'Y',seed:14,roof:'flat',year:'1959',lines:[]});
  s+=shutterWin(80,314,46,60,{mode:'half',plant:1})+shutterWin(220,314,46,60,{mode:'open',curtain:'#d8a0a8'});
  s+=P('M44 420 H256 V470 Q240 478 226 470 Q212 478 198 470 Q184 478 170 470 Q156 478 142 470 Q128 478 114 470 Q100 478 86 470 Q72 478 58 470 Q50 474 44 470Z','#f4efe0','stroke="#c9bb96" stroke-width="1"')+L(50,420,50,412,'#555',2)+L(250,420,250,412,'#555',2)+T(150,452,'TRÀ ĐÁ · NƯỚC CHÈ XANH','15','#b22a22','f-slab','textLength="184" lengthAdjust="spacingAndGlyphs"')+T(150,466,'Nóng · Mát · Giải khát','8','#2c5ba8','f-cond');
  s+=R(150,486,128,164,'#1b120b')+R(150,486,128,164,'url(#warmWall)','class="lit" opacity=".7"')+R(150,486,60,164,'url(#pLouG)','stroke="#14281d" stroke-width="1.4"')+R(214,486,60,164,'url(#pLouG)','stroke="#14281d" stroke-width="1.4"')+R(144,478,136,8,'#e3d29c')+C(206,580,3,'#d9b23a')+R(26,494,116,86,'#c9b06a','stroke="#6a4524" stroke-width="3"')+rep(15,i=>L(30+i*7.5,496,30+i*7.5,578,'rgba(90,60,20,.55)',1.4))+R(22,488,124,8,'#6a4524')+R(26,520,116,3,'rgba(90,60,20,.5)')+R(26,552,116,3,'rgba(90,60,20,.5)')+R(60,600,60,34,'#e8dcc0','stroke="#8a7a50"')+T(90,614,'NƯỚC','9','#2c5ba8','f-slab')+T(90,628,'SÂM · CHÈ','8','#b22a22','f-cond');
  s+=R(30,500,100,10,'#6a4a2a','opacity="0"');
  // bàn trà
  s+=tableLow(52,712,100)+R(40,684,124,4,'rgba(0,0,0,.2)');
  s+=R(60,656,26,30,'#c93a3a','rx="4" stroke="#7a1410" stroke-width="1.4"')+R(62,648,22,9,'#c8b27a','stroke="#7a6a3a"')+L(86,662,96,666,'#888',2)+L(96,666,96,678,'#888',2)+rep(5,i=>C(66+(i%3)*7,666+(i>2?8:0),2.6,['#f4b8c8','#f2e0a0','#fff'][i%3]));
  s+=P('M104 686 q-2 -14 12 -14 q14 0 12 14Z','#f6f6f0','stroke="#4a6ab0"')+R(104,672,24,3,'#f6f6f0')+L(128,678,138,672,'#f6f6f0',3)+C(116,666,3,'#4a6ab0');
  s+=rep(4,i=>glassCup(138+i*7,672,6,13,['#d8b060']).replace(/<line[^>]*>/,''));
  s+=`<g><rect x="96" y="660" width="56" height="7" rx="3" fill="#c9b06a" stroke="#8a7230" transform="rotate(-18 96 664)"/>${L(104,654,106,668,'#8a7230',1)}${L(122,648,124,662,'#8a7230',1)}<ellipse cx="94" cy="679" rx="7" ry="5" fill="#8a7230"/><path class="smokeP" d="M144 628 q-6 -10 2 -18 q6 -6 0 -14" stroke="#ddd" stroke-width="2.5" fill="none" opacity="0"/></g>`.replace('transform="rotate(-18 96 664)"','transform="rotate(-18 96 664)" x="96"');
  s+=at(44,712,person({pose:'sit',shirt:'#d7d2c2',pants:'#4d4a3c',skin:SKIN[2],hair:'#cfcfcf'}))+stool(44,712,'#3b6bb5');
  s+=at(176,712,person({pose:'sit',shirt:'#8a9a72',pants:'#3d3a2e',skin:SKIN[1],hair:'#bdbdbd'}),1)+stool(176,712,'#3b6bb5');
  s+=R(216,640,18,12,'#8a5a30','opacity="0"')+rep(3,i=>R(226+i*13,704-i*0,10,8,'#2d7a8a','opacity="0"'));
  s+=R(246,660,40,52,'#7a4a24','stroke="#3e230f"')+R(250,666,32,6,'#c9b06a')+T(266,694,'Trà đá','9','#f6f0d6','f-hand')+T(266,704,'100đ','9','#f6f0d6','f-hand');
  s+=`<g class="teaStream" opacity="0"><path d="M100 640 q6 10 4 30" stroke="#c89b3a" stroke-width="3" fill="none"/></g>`;
  return s};
