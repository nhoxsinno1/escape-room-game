// render-room.js — draws the clockmaker's workshop, all art in code.
export function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
export function grad(c,x,y,w,h,stops){const g=c.createLinearGradient(x,y,x,y+h);for(const[o,col]of stops)g.addColorStop(o,col);c.fillStyle=g;c.fillRect(x,y,w,h);}
export function gear(c,x,y,r,teeth,rot,col,hole){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=col;
  for(let i=0;i<teeth;i++){c.save();c.rotate(i/teeth*Math.PI*2);c.fillRect(-r*0.14,-r*1.18,r*0.28,r*0.34);c.restore();}
  c.beginPath();c.arc(0,0,r,0,7);c.fill();c.fillStyle=hole;c.beginPath();c.arc(0,0,r*0.42,0,7);c.fill();
  c.strokeStyle=col;c.lineWidth=r*0.16;for(let i=0;i<4;i++){const a=i*Math.PI/2+0.4;c.beginPath();c.moveTo(Math.cos(a)*r*0.4,Math.sin(a)*r*0.4);c.lineTo(Math.cos(a)*r*0.92,Math.sin(a)*r*0.92);c.stroke();}
  c.fillStyle=col;c.beginPath();c.arc(0,0,r*0.2,0,7);c.fill();c.restore();}
function flame(c,x,y,t,s=1){const f=Math.sin(t*9+x)*2;c.save();c.translate(x+f*0.4,y);
  const g=c.createRadialGradient(0,0,1,0,0,26*s);g.addColorStop(0,'rgba(255,214,120,0.95)');g.addColorStop(0.35,'rgba(255,150,50,0.55)');g.addColorStop(1,'rgba(255,120,30,0)');
  c.fillStyle=g;c.beginPath();c.arc(0,0,26*s,0,7);c.fill();
  c.fillStyle='#ffd97a';c.beginPath();c.ellipse(0,-4*s,3.4*s,8*s,0,0,7);c.fill();
  c.fillStyle='#fff3c4';c.beginPath();c.ellipse(0,-2*s,1.7*s,4.4*s,0,0,7);c.fill();c.restore();}
function candleAt(c,x,y,h,t){c.fillStyle='#3a2c1c';c.fillRect(x-9,y-3,18,5);
  grad(c,x-5,y-h,10,h,[[0,'#f2e7cb'],[1,'#c9b48c']]);c.fillStyle='#a98f63';c.fillRect(x-5,y-h,3,h);
  flame(c,x,y-h-6,t);}
function bookRow(c,x,y,w,seed){let bx=x;const cols=['#7a2e2e','#2e4a6b','#3d5a34','#6b4a1f','#4a2e5a','#8a5a2b','#274156','#5e2129'];
  for(let i=0;bx<x+w-14;i++){const bw=13+((seed*i*7)%9),bh=44+((seed*i*13)%16);
    c.fillStyle=cols[(seed+i)%cols.length];c.fillRect(bx,y-bh,bw,bh);
    c.fillStyle='rgba(232,201,138,0.8)';c.fillRect(bx+2,y-bh+6,bw-4,2);c.fillRect(bx+2,y-10,bw-4,2);
    bx+=bw+2;}}
export function drawRoom(c,S,t){
  // wall + wainscot + floor
  grad(c,0,54,1280,520,[[0,'#3d2d1e'],[0.6,'#52402a'],[1,'#3a2b1a']]);
  c.fillStyle='rgba(0,0,0,0.25)';for(let x=0;x<1280;x+=160)c.fillRect(x,54,3,520);
  grad(c,0,470,1280,104,[[0,'#241a10'],[1,'#1a120a']]);
  c.fillStyle='#4a3620';c.fillRect(0,466,1280,6);
  for(let x=20;x<1280;x+=160){c.strokeStyle='rgba(120,90,55,0.5)';c.lineWidth=2;c.strokeRect(x,486,120,72);}
  grad(c,0,574,1280,146,[[0,'#4d3822'],[1,'#2e2013']]);
  c.strokeStyle='rgba(0,0,0,0.45)';c.lineWidth=2;
  for(let i=0;i<7;i++){c.beginPath();c.moveTo(0,574+i*22);c.lineTo(1280,574+i*22);c.stroke();}
  for(let x=0;x<1280;x+=190){c.beginPath();c.moveTo(x,574);c.lineTo(x-60,720);c.stroke();}
  // rug
  c.save();c.translate(640,668);c.scale(1,0.32);
  c.fillStyle='#5e2129';c.beginPath();c.arc(0,0,330,0,7);c.fill();
  c.strokeStyle='#c9a45c';c.lineWidth=7;c.beginPath();c.arc(0,0,306,0,7);c.stroke();
  c.strokeStyle='#8a5a2b';c.lineWidth=4;c.beginPath();c.arc(0,0,262,0,7);c.stroke();
  gear(c,0,0,86,12,t*0.05,'rgba(201,164,92,0.55)','#5e2129');c.restore();
  // window with moonlight (left)
  c.fillStyle='#141c2a';rr(c,36,96,150,250,70);c.fill();
  c.fillStyle='#e9e4c8';c.beginPath();c.arc(140,150,24,0,7);c.fill();
  c.fillStyle='#141c2a';c.beginPath();c.arc(152,142,20,0,7);c.fill();
  c.fillStyle='#fff';for(let i=0;i<26;i++){const sx=48+((i*53)%126),sy=110+((i*37)%210);c.globalAlpha=0.4+((i*29)%60)/100;c.fillRect(sx,sy,2,2);}
  c.globalAlpha=1;c.strokeStyle='#4a3620';c.lineWidth=9;rr(c,36,96,150,250,70);c.stroke();
  c.lineWidth=5;c.beginPath();c.moveTo(111,96);c.lineTo(111,346);c.moveTo(36,220);c.lineTo(186,220);c.stroke();
  const mg=c.createLinearGradient(186,150,560,720);mg.addColorStop(0,'rgba(160,190,255,0.13)');mg.addColorStop(1,'rgba(160,190,255,0)');
  c.fillStyle=mg;c.beginPath();c.moveTo(70,346);c.lineTo(186,346);c.lineTo(600,720);c.lineTo(230,720);c.closePath();c.fill();
  // paintings — clue in plain sight: founding year 1847
  painting(c,742,104,150,104,'#31435c');c.fillStyle='#e8c98a';c.font='bold 30px Georgia';c.textAlign='center';
  c.fillText('EST. 1847',817,150);c.font='italic 15px Georgia';c.fillText('Tempus fugit',817,178);
  painting(c,916,104,110,140,'#3c2f4a');gear(c,971,158,34,10,t*0.1,'#c9a45c','#3c2f4a');
  c.fillStyle='#e8c98a';c.font='italic 14px Georgia';c.fillText('the first gear',971,222);
  drawBookshelf(c,S);drawGrandfatherClock(c,S,t);drawWorkbench(c,S,t);drawSafe(c,S,t);drawDoor(c,S,t);
  // chandelier
  c.strokeStyle='#2a1f14';c.lineWidth=4;c.beginPath();c.moveTo(640,54);c.lineTo(640,96);c.stroke();
  gear(c,640,116,30,10,t*0.07,'#8a6a34','#2c2118');
  for(const dx of[-120,-60,60,120]){c.strokeStyle='#8a6a34';c.lineWidth=4;c.beginPath();c.moveTo(640,116);c.quadraticCurveTo(640+dx,150,640+dx,112);c.stroke();candleAt(c,640+dx,112,26,t+dx);}
  candleAt(c,640,92,30,t);
  // density pass: small wall clocks, hanging keys, dust in the moonbeam, floor clutter
  for(const[wx,wy,wr,wa]of[[262,96,26,2.1],[640,300,20,5.4],[1058,96,24,0.7]]){
    c.fillStyle='#241a10';c.beginPath();c.arc(wx,wy,wr+5,0,7);c.fill();
    c.fillStyle='#e9dfc4';c.beginPath();c.arc(wx,wy,wr,0,7);c.fill();
    c.strokeStyle='#8a6a34';c.lineWidth=3;c.beginPath();c.arc(wx,wy,wr,0,7);c.stroke();
    c.fillStyle='#3a2c1c';for(let i=0;i<12;i++){const a=i*Math.PI/6;c.fillRect(wx+Math.cos(a)*(wr-5)-1,wy+Math.sin(a)*(wr-5)-1,2,2);}
    c.strokeStyle='#241a10';c.lineWidth=3;c.beginPath();c.moveTo(wx,wy);
    c.lineTo(wx+Math.cos(wa)*wr*0.55,wy+Math.sin(wa)*wr*0.55);c.stroke();
    c.lineWidth=2;c.beginPath();c.moveTo(wx,wy);
    c.lineTo(wx+Math.cos(wa*2.7)*wr*0.8,wy+Math.sin(wa*2.7)*wr*0.8);c.stroke();}
  for(let i=0;i<4;i++){const kx=196+i*26,ky=392+((i*17)%14);
    c.strokeStyle='rgba(201,164,92,0.75)';c.lineWidth=2;
    c.beginPath();c.moveTo(kx,378);c.lineTo(kx,ky);c.stroke();
    drawKeyShape(c,kx,ky+12,0.55,'#c9a45c');}
  c.fillStyle='rgba(220,232,255,0.5)';
  for(let i=0;i<46;i++){const dx=120+((i*67)%430),dy=330+((i*41)%360)+Math.sin(t*0.6+i)*4;
    c.globalAlpha=0.12+((i*23)%40)/100;c.beginPath();c.arc(dx,dy,1.6,0,7);c.fill();}
  c.globalAlpha=1;
  gear(c,330,694,26,10,0.6,'rgba(138,106,52,0.85)','#2e2013');
  gear(c,958,700,20,9,1.9,'rgba(138,106,52,0.8)','#2e2013');
  c.save();c.translate(520,700);c.rotate(-0.18);c.fillStyle='#d9c9a3';c.fillRect(-34,-12,68,24);
  c.strokeStyle='rgba(90,70,40,0.8)';c.lineWidth=1.5;
  for(let i=0;i<4;i++){c.beginPath();c.moveTo(-28,-6+i*5);c.lineTo(24,-6+i*5);c.stroke();}c.restore();
  c.save();c.translate(770,706);c.rotate(0.24);c.fillStyle='#cdbb92';c.fillRect(-28,-10,56,20);
  c.strokeStyle='rgba(90,70,40,0.8)';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-22,-4+i*5);c.lineTo(18,-4+i*5);c.stroke();}c.restore();
  // vignette
  const v=c.createRadialGradient(640,400,340,640,400,860);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,0.55)');
  c.fillStyle=v;c.fillRect(0,54,1280,666);
}
function painting(c,x,y,w,h,bg){c.fillStyle='#6b4a1f';c.fillRect(x-7,y-7,w+14,h+14);c.fillStyle='#c9a45c';c.fillRect(x-3,y-3,w+6,h+6);
  grad(c,x,y,w,h,[[0,bg],[1,'#171310']]);}
function drawBookshelf(c,S){const x=222,y=150,w=196,h=330;
  grad(c,x,y,w,h,[[0,'#4a3320'],[1,'#2e2013']]);c.fillStyle='#1d140c';c.fillRect(x+12,y+12,w-24,h-24);
  for(let s=0;s<4;s++){const sy=y+86+s*78;bookRow(c,x+18,sy,w-36,s+3);
    c.fillStyle='#4a3320';c.fillRect(x+8,sy,w-16,8);}
  // hourglass + skull-ish jar on top shelf
  c.strokeStyle='#c9a45c';c.lineWidth=3;c.beginPath();c.moveTo(x+150,y+22);c.lineTo(x+172,y+22);c.lineTo(x+154,y+52);c.lineTo(x+168,y+52);c.closePath();c.stroke();
  c.fillStyle='#e8c98a';c.beginPath();c.moveTo(x+156,y+46);c.lineTo(x+166,y+46);c.lineTo(x+161,y+34);c.closePath();c.fill();
  if(!S.flags.note){c.save();c.translate(x+52,y+196);c.rotate(-0.16);c.fillStyle='#e8dcc0';c.fillRect(-17,-23,34,46);
    c.fillStyle='#7a2e2e';c.font='bold 19px Georgia';c.textAlign='center';c.fillText('?',0,7);c.restore();}
}
function drawGrandfatherClock(c,S,t){const x=452,y=118,w=132,h=456;
  grad(c,x,y,w,h,[[0,'#5a3d22'],[0.5,'#46301b'],[1,'#33220f']]);
  c.fillStyle='#6b4a28';rr(c,x-8,y-14,w+16,34,8);c.fill();gear(c,x+w/2,y+2,13,8,t*0.2,'#c9a45c','#46301b');
  c.fillStyle='#171008';rr(c,x+14,y+34,w-28,128,60);c.fill();
  const cx=x+w/2,cy=y+98;c.fillStyle='#efe3c2';c.beginPath();c.arc(cx,cy,52,0,7);c.fill();
  c.strokeStyle='#8a6a34';c.lineWidth=5;c.beginPath();c.arc(cx,cy,52,0,7);c.stroke();
  c.fillStyle='#33220f';c.font='bold 15px Georgia';c.textAlign='center';
  const rn=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  rn.forEach((n,i)=>{const a=i/12*Math.PI*2-Math.PI/2;c.fillText(n,cx+Math.cos(a)*40,cy+Math.sin(a)*40+5);});
  const ha=((S.clockH%12)+S.clockM/60)/12*Math.PI*2-Math.PI/2,ma=S.clockM/60*Math.PI*2-Math.PI/2;
  c.strokeStyle='#241708';c.lineCap='round';
  c.lineWidth=7;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ha)*28,cy+Math.sin(ha)*28);c.stroke();
  c.lineWidth=4.5;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ma)*42,cy+Math.sin(ma)*42);c.stroke();
  c.fillStyle='#8a6a34';c.beginPath();c.arc(cx,cy,6,0,7);c.fill();
  // pendulum cabinet
  c.fillStyle='#1d130a';rr(c,x+20,y+182,w-40,196,8);c.fill();c.strokeStyle='#6b4a28';c.lineWidth=4;rr(c,x+20,y+182,w-40,196,8);c.stroke();
  const swing=S.flags.clockSolved?Math.sin(t*2.2)*0.32:0.12;
  c.save();c.translate(cx,y+196);c.rotate(swing);c.strokeStyle='#c9a45c';c.lineWidth=4;
  c.beginPath();c.moveTo(0,0);c.lineTo(0,128);c.stroke();
  c.fillStyle='#c9a45c';c.beginPath();c.arc(0,140,21,0,7);c.fill();
  c.fillStyle='#8a6a34';c.beginPath();c.arc(0,140,12,0,7);c.fill();c.restore();
  for(const dx of[-34,34]){c.strokeStyle='rgba(201,164,92,0.7)';c.lineWidth=3;c.beginPath();c.moveTo(cx+dx,y+196);c.lineTo(cx+dx,y+320);c.stroke();
    c.fillStyle='#8a6a34';c.fillRect(cx+dx-6,y+320,12,34);}
  // secret compartment
  if(S.flags.clockSolved){c.fillStyle='#0f0a05';c.fillRect(x+26,y+392,w-52,52);
    if(!S.flags.gear)gear(c,cx,y+418,21,9,t*0.3,'#d9b45c','#0f0a05');
    c.strokeStyle='#c9a45c';c.lineWidth=2;c.strokeRect(x+26,y+392,w-52,52);}
  else{c.strokeStyle='rgba(201,164,92,0.45)';c.lineWidth=2;c.strokeRect(x+26,y+392,w-52,52);
    c.fillStyle='#c9a45c';c.font='12px Georgia';c.fillText('· sealed ·',cx,y+422);}
  c.fillStyle='#2a1c0e';c.fillRect(x-6,y+h-16,w+12,16);
}
function drawWorkbench(c,S,t){const x=612,y=392,w=300;
  grad(c,x,y,w,20,[[0,'#6b4a28'],[1,'#4a3320']]);
  c.fillStyle='#3a2817';c.fillRect(x+16,y+20,26,150);c.fillRect(x+w-42,y+20,26,150);
  c.fillStyle='#2e2013';c.fillRect(x+52,y+26,w-104,64);
  c.strokeStyle='#6b4a28';c.lineWidth=3;c.strokeRect(x+58,y+32,w-116,52);
  c.fillStyle='#c9a45c';c.beginPath();c.arc(x+w/2,y+58,7,0,7);c.fill();
  // tools + gears + blueprint on top
  c.save();c.translate(x+70,y-8);c.rotate(-0.06);c.fillStyle='#274156';c.fillRect(-52,-40,104,42);
  c.strokeStyle='rgba(190,215,240,0.85)';c.lineWidth=1.6;c.beginPath();c.arc(0,-19,15,0,7);c.stroke();
  c.beginPath();c.arc(0,-19,6,0,7);c.stroke();
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;c.beginPath();c.moveTo(Math.cos(a)*6,-19+Math.sin(a)*6);c.lineTo(Math.cos(a)*15,-19+Math.sin(a)*15);c.stroke();}
  c.beginPath();c.moveTo(-44,-6);c.lineTo(44,-6);c.moveTo(-44,-32);c.lineTo(-20,-32);c.stroke();c.restore();
  gear(c,x+196,y-16,24,9,t*0.15,'#a87f3d','#2c2118');gear(c,x+240,y-10,16,8,-t*0.22,'#8a6a34','#2c2118');
  gear(c,x+158,y-8,12,7,-t*0.3,'#c9a45c','#2c2118');
  // pocket watches
  for(const[wx,wy]of[[x+120,y-12],[x+268,y-26]]){c.fillStyle='#d9b45c';c.beginPath();c.arc(wx,wy,13,0,7);c.fill();
    c.fillStyle='#efe3c2';c.beginPath();c.arc(wx,wy,10,0,7);c.fill();
    c.strokeStyle='#33220f';c.lineWidth=2;c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+5,wy-6);c.moveTo(wx,wy);c.lineTo(wx-6,wy+2);c.stroke();}
  // screwdriver + hammer
  c.save();c.translate(x+96,y+2);c.rotate(0.5);c.fillStyle='#7a2e2e';c.fillRect(-4,-26,8,20);c.fillStyle='#b8bcc2';c.fillRect(-2,-6,4,20);c.restore();
  c.save();c.translate(x+282,y-4);c.rotate(-0.7);c.fillStyle='#8a5a2b';c.fillRect(-3,-4,6,34);c.fillStyle='#6a6e75';c.fillRect(-13,-14,26,12);c.restore();
  candleAt(c,x+34,y-2,44,t);candleAt(c,x+w-24,y-2,34,t+2);
  if(!S.flags.oil){c.save();c.translate(x+222,y-24);c.fillStyle='#3d5a34';rr(c,-11,-16,22,32,4);c.fill();
    c.fillStyle='#c9a45c';c.fillRect(-4,-26,8,11);c.beginPath();c.moveTo(4,-24);c.lineTo(17,-34);c.lineTo(19,-30);c.lineTo(6,-18);c.closePath();c.fill();
    c.fillStyle='#e8dcc0';c.font='bold 9px Georgia';c.textAlign='center';c.fillText('OIL',0,4);c.restore();}
  // stool + crate of gears
  c.fillStyle='#4a3320';c.fillRect(x+96,y+128,74,12);c.fillRect(x+104,y+140,10,34);c.fillRect(x+152,y+140,10,34);
  c.fillStyle='#5a3d22';c.fillRect(x+238,y+112,64,58);c.strokeStyle='#33220f';c.lineWidth=3;c.strokeRect(x+238,y+112,64,58);
  gear(c,x+262,y+112,17,8,t*0.1,'#a87f3d','#2c2118');gear(c,x+290,y+116,13,7,-t*0.14,'#8a6a34','#2c2118');
}
function drawSafe(c,S,t){const x=936,y=356,w=150,h=170;
  grad(c,x,y,w,h,[[0,'#3c4148'],[1,'#22262c']]);
  c.strokeStyle='#12151a';c.lineWidth=4;rr(c,x+8,y+8,w-16,h-16,10);c.stroke();
  c.fillStyle='#c9a45c';for(const[rx,ry]of[[x+16,y+16],[x+w-16,y+16],[x+16,y+h-16],[x+w-16,y+h-16]]){c.beginPath();c.arc(rx,ry,4,0,7);c.fill();}
  if(S.flags.safeOpen){c.fillStyle='#0c0e11';rr(c,x+18,y+18,w-36,h-36,8);c.fill();
    if(!S.flags.ironKey){c.save();c.translate(x+w/2,y+92);c.rotate(0.5);drawKeyShape(c,0,0,1.5,'#d9d9de');c.restore();}
    c.fillStyle='#e8c98a';c.font='13px Georgia';c.textAlign='center';c.fillText('OPEN',x+w/2,y+40);}
  else{gear(c,x+44,y+62,27,10,t*0.06,'#8a6a34','#22262c');
    c.fillStyle='#101216';rr(c,x+84,y+30,52,26,4);c.fill();
    c.fillStyle='#7ee2a0';c.font='bold 17px monospace';c.textAlign='center';
    c.fillText(S.safeEntry.padEnd(4,'·'),x+110,y+49);
    c.fillStyle='#2c3038';for(let r=0;r<3;r++)for(let col=0;col<3;col++){rr(c,x+86+col*17,y+66+r*17,14,14,3);c.fill();}
    c.fillStyle='#c9a45c';c.font='bold 13px Georgia';c.fillText('VAULT',x+w/2,y+h-16);}
  c.fillStyle='#171a1f';c.fillRect(x+10,y+h,22,16);c.fillRect(x+w-32,y+h,22,16);
}
export function drawKeyShape(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=col;c.fillStyle=col;c.lineWidth=5;
  c.beginPath();c.arc(-16,0,10,0,7);c.stroke();c.fillRect(-7,-2.6,36,5.2);c.fillRect(20,2,5,11);c.fillRect(11,2,5,8);c.restore();}
function drawDoor(c,S,t){const x=1116,y=170,w=132,h=404;
  c.fillStyle='#241708';c.fillRect(x-12,y-16,w+24,h+16);
  if(S.flags.escaped){grad(c,x,y,w,h,[[0,'#ffe9b0'],[1,'#c98a3d']]);
    c.fillStyle='rgba(255,255,255,0.75)';c.beginPath();c.arc(x+w/2,y+150,44,0,7);c.fill();}
  else{grad(c,x,y,w,h,[[0,'#4f3620'],[1,'#33220f']]);
    for(let i=0;i<4;i++){c.strokeStyle='rgba(0,0,0,0.4)';c.lineWidth=3;c.beginPath();c.moveTo(x+33*(i+1),y);c.lineTo(x+33*(i+1),y+h);c.stroke();}
    for(const py of[y+34,y+168,y+302]){c.strokeStyle='#6b4a28';c.lineWidth=4;c.strokeRect(x+18,py,w-36,104);}
    c.fillStyle='#171008';c.beginPath();c.arc(x+w/2,y+58,34,0,7);c.fill();
    c.strokeStyle='#8a6a34';c.lineWidth=4;c.beginPath();c.arc(x+w/2,y+58,34,0,7);c.stroke();
    c.fillStyle='#e9e4c8';c.beginPath();c.arc(x+w/2+12,y+46,9,0,7);c.fill();
    // three locks down the door edge
    const locks=[['clock',S.flags.clockSolved],['safe',S.flags.safeOpen],['gear',S.flags.gearFitted]];
    locks.forEach(([name,open],i)=>{const ly=y+150+i*86;
      c.fillStyle=open?'#3d5a34':'#5e2129';rr(c,x+8,ly,44,34,6);c.fill();
      c.strokeStyle='#c9a45c';c.lineWidth=3;c.beginPath();c.arc(x+30,ly+2,11,Math.PI,open?Math.PI*1.7:0);c.stroke();
      c.fillStyle='#e8dcc0';c.font='bold 10px Georgia';c.textAlign='center';c.fillText(name.toUpperCase(),x+30,ly+22);});
    // gear mechanism plate + keyhole
    c.fillStyle='#22262c';rr(c,x+66,y+196,56,86,8);c.fill();c.strokeStyle='#8a6a34';c.lineWidth=3;rr(c,x+66,y+196,56,86,8);c.stroke();
    if(S.flags.gearFitted)gear(c,x+94,y+228,20,9,t*(S.flags.oiled?0.9:0.12),'#d9b45c','#22262c');
    else{c.strokeStyle='rgba(201,164,92,0.6)';c.setLineDash([5,5]);c.beginPath();c.arc(x+94,y+228,20,0,7);c.stroke();c.setLineDash([]);}
    c.fillStyle='#0c0e11';c.beginPath();c.arc(x+94,y+262,7,0,7);c.fill();c.fillRect(x+91,y+262,6,12);
    c.fillStyle=S.flags.oiled?'#7ee2a0':'#e08a5a';c.font='bold 10px Georgia';c.textAlign='center';
    c.fillText(S.flags.oiled?'OILED':'RUSTY',x+94,y+294);
    c.fillStyle='#c9a45c';c.beginPath();c.arc(x+w-18,y+240,9,0,7);c.fill();}
}
