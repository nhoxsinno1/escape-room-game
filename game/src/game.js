// game.js — The Clockmaker's Vault: HUD, inventory, panels and input.
import { drawRoom, gear, rr, grad, drawKeyShape } from './render-room.js';
import { newState, HOTSPOTS, ITEMS, clickHotspot, adjustClock, pressSafeKey,
         useHint, scoreOf, stageScene, say } from './puzzles.js';

const cv = document.getElementById('game'), c = cv.getContext('2d');
const S = newState();
const params = new URLSearchParams(location.search);
if (params.get('scene')) stageScene(S, params.get('scene'));
let mouse = { x:-99, y:-99 }, buttons = [];

function fmtTime(ms){ const s=Math.floor(ms/1000); return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`; }
function button(x,y,w,h,label,fn,opts={}){ buttons.push({x,y,w,h,fn});
  const hov = mouse.x>=x&&mouse.x<x+w&&mouse.y>=y&&mouse.y<y+h;
  grad(c,x,y,w,h,opts.sel?[[0,'#8a6a34'],[1,'#6b4a1f']]:hov?[[0,'#4a3a26'],[1,'#33261a']]:[[0,'#33261a'],[1,'#241a10']]);
  c.strokeStyle=opts.sel?'#ffd97a':'#8a6a34';c.lineWidth=opts.sel?2.5:1.5;rr(c,x,y,w,h,7);c.stroke();
  c.fillStyle=opts.col||'#e8dcc0';c.font=`bold ${opts.size||16}px Georgia`;c.textAlign='center';
  c.fillText(label,x+w/2,y+h/2+(opts.size||16)*0.36); }

function drawHUD(t){
  grad(c,0,0,1280,54,[[0,'#1d140c'],[1,'#120c07']]);
  c.fillStyle='#c9a45c';c.fillRect(0,53,1280,2);
  gear(c,34,27,15,8,t*0.4,'#c9a45c','#1d140c');
  c.fillStyle='#f0dfae';c.font='bold 25px Georgia';c.textAlign='left';
  c.fillText("THE CLOCKMAKER'S VAULT",62,37);
  c.font='italic 14px Georgia';c.fillStyle='#b49b6d';
  c.fillText('an escape room in three locks',392,37);
  const locks=[['CLOCK',S.flags.clockSolved],['SAFE',S.flags.safeOpen],['GEAR',S.flags.gearFitted&&S.flags.oiled]];
  locks.forEach(([n,open],i)=>{ const x=640+i*104;
    c.fillStyle=open?'#2e4a2a':'#4a2226';rr(c,x,12,94,30,6);c.fill();
    c.strokeStyle=open?'#7ee2a0':'#c96a5a';c.lineWidth=1.5;rr(c,x,12,94,30,6);c.stroke();
    c.fillStyle='#e8dcc0';c.font='bold 13px Georgia';c.textAlign='center';
    c.fillText(`${open?'✓':'🔒'} ${n}`,x+47,32); });
  c.fillStyle='#e8dcc0';c.font='bold 19px monospace';c.textAlign='right';
  c.fillText('⏱ '+fmtTime(Date.now()-S.startedAt),1160,36);
  c.font='15px Georgia';c.fillStyle='#b49b6d';c.fillText(`${S.moves} moves`,1262,36);
}
function drawItemIcon(icon,x,y,s,t){
  if(icon==='gear') gear(c,x,y,20*s,9,t*0.3,'#d9b45c','#241a10');
  else if(icon==='key') drawKeyShape(c,x,y,1.15*s,'#d9d9de');
  else if(icon==='note'){ c.save();c.translate(x,y);c.rotate(-0.1);c.fillStyle='#e8dcc0';c.fillRect(-15*s,-20*s,30*s,40*s);
    c.strokeStyle='#8a6a34';c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-10*s,(-11+i*8)*s);c.lineTo(10*s,(-11+i*8)*s);c.stroke();}c.restore(); }
  else if(icon==='oil'){ c.save();c.translate(x,y);c.fillStyle='#3d5a34';rr(c,-12*s,-15*s,24*s,32*s,4);c.fill();
    c.fillStyle='#c9a45c';c.fillRect(-4*s,-25*s,8*s,11*s);
    c.beginPath();c.moveTo(4*s,-23*s);c.lineTo(18*s,-33*s);c.lineTo(20*s,-29*s);c.lineTo(6*s,-17*s);c.closePath();c.fill();
    c.fillStyle='#e8dcc0';c.font=`bold ${10*s}px Georgia`;c.textAlign='center';c.fillText('OIL',0,5*s);c.restore(); }
}
function drawBottomBar(t){
  grad(c,0,720,1280,80,[[0,'#1d140c'],[1,'#120c07']]);
  c.fillStyle='#c9a45c';c.fillRect(0,720,1280,2);
  c.fillStyle='#b49b6d';c.font='bold 13px Georgia';c.textAlign='left';c.fillText('INVENTORY',18,742);
  for(let i=0;i<6;i++){ const x=18+i*86,y=748;
    c.fillStyle='#241a10';rr(c,x,y,76,44,7);c.fill();
    c.strokeStyle='#4a3a26';c.lineWidth=1.5;rr(c,x,y,76,44,7);c.stroke();
    const item=S.inventory[i];
    if(item){ const sel=S.selected===item;
      if(sel){c.strokeStyle='#ffd97a';c.lineWidth=2.5;rr(c,x,y,76,44,7);c.stroke();}
      drawItemIcon(ITEMS[item].icon,x+38,y+21,0.72,t);
      buttons.push({x,y,w:76,h:44,fn:()=>{ S.selected=sel?null:item;
        if(item==='note'&&!sel){S.panel='note';}
        say(S,sel?`Put away the ${ITEMS[item].name}.`:`Selected: ${ITEMS[item].name}. Click where to use it.`); }}); } }
  // message log
  c.fillStyle='rgba(0,0,0,0.35)';rr(c,548,730,470,62,8);c.fill();
  c.strokeStyle='#4a3a26';rr(c,548,730,470,62,8);c.stroke();
  c.textAlign='left';S.log.slice(-2).forEach((m,i)=>{
    c.fillStyle=i===S.log.slice(-2).length-1?'#f0dfae':'#9a8560';c.font='15px Georgia';
    c.fillText(m.length>58?m.slice(0,57)+'…':m,562,754+i*24); });
  button(1032,736,110,48,`💡 Hint ×${S.hintsLeft}`,()=>useHint(S),{size:16});
  button(1154,736,110,48,'↺ Restart',()=>location.search='',{size:16});
}
function panelBox(w,h,title){ const x=(1280-w)/2,y=(720-h)/2+30;
  c.fillStyle='rgba(5,3,2,0.62)';c.fillRect(0,54,1280,666);
  grad(c,x,y,w,h,[[0,'#3a2b1a'],[1,'#241a10']]);
  c.strokeStyle='#c9a45c';c.lineWidth=3;rr(c,x,y,w,h,14);c.stroke();
  c.strokeStyle='rgba(201,164,92,0.4)';c.lineWidth=1.5;rr(c,x+8,y+8,w-16,h-16,10);c.stroke();
  c.fillStyle='#f0dfae';c.font='bold 27px Georgia';c.textAlign='center';c.fillText(title,x+w/2,y+46);
  button(x+w-52,y+14,38,38,'✕',()=>{S.panel=null;},{size:18});
  return {x,y}; }
function drawClockPanel(t){ const {x,y}=panelBox(520,470,'The Grandfather Clock');
  const cx=x+260,cy=y+212;
  c.fillStyle='#efe3c2';c.beginPath();c.arc(cx,cy,118,0,7);c.fill();
  c.strokeStyle='#8a6a34';c.lineWidth=8;c.beginPath();c.arc(cx,cy,118,0,7);c.stroke();
  c.fillStyle='#33220f';c.font='bold 24px Georgia';c.textAlign='center';
  ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((n,i)=>{
    const a=i/12*Math.PI*2-Math.PI/2;c.fillText(n,cx+Math.cos(a)*92,cy+Math.sin(a)*92+8);});
  for(let i=0;i<60;i++){const a=i/60*Math.PI*2;c.fillStyle='#8a6a34';
    c.fillRect(cx+Math.cos(a)*108-1,cy+Math.sin(a)*108-1,2,2);}
  const ha=((S.clockH%12)+S.clockM/60)/12*Math.PI*2-Math.PI/2,ma=S.clockM/60*Math.PI*2-Math.PI/2;
  c.strokeStyle='#241708';c.lineCap='round';
  c.lineWidth=11;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ha)*64,cy+Math.sin(ha)*64);c.stroke();
  c.lineWidth=7;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ma)*96,cy+Math.sin(ma)*96);c.stroke();
  c.fillStyle='#8a6a34';c.beginPath();c.arc(cx,cy,10,0,7);c.fill();
  c.fillStyle='#f0dfae';c.font='bold 30px monospace';
  c.fillText(`${S.clockH}:${String(S.clockM).padStart(2,'0')}`,cx,y+382);
  button(x+56,y+398,86,48,'H −',()=>adjustClock(S,-1,0));
  button(x+152,y+398,86,48,'H +',()=>adjustClock(S,1,0));
  button(x+282,y+398,86,48,'M −5',()=>adjustClock(S,0,-5));
  button(x+378,y+398,86,48,'M +5',()=>adjustClock(S,0,5));
  c.fillStyle='#b49b6d';c.font='italic 15px Georgia';
  c.fillText('Set the hands to the time the note remembers…',cx,y+78); }
function drawSafePanel(t){ const {x,y}=panelBox(440,520,'The Vault Safe');
  gear(c,x+92,y+150,52,10,t*0.25,'#8a6a34','#2c2118');
  c.fillStyle='#101216';rr(c,x+170,y+104,210,64,8);c.fill();
  c.strokeStyle='#3c4148';c.lineWidth=2;rr(c,x+170,y+104,210,64,8);c.stroke();
  c.fillStyle=S.flags.safeOpen?'#7ee2a0':'#ffd97a';c.font='bold 42px monospace';c.textAlign='center';
  c.fillText(S.flags.safeOpen?'OPEN':S.safeEntry.padEnd(4,'·'),x+275,y+150);
  const keys=['1','2','3','4','5','6','7','8','9','C','0','⌫'];
  keys.forEach((k,i)=>{ const kx=x+92+(i%3)*92,ky=y+196+Math.floor(i/3)*72;
    button(kx,ky,80,60,k,()=>pressSafeKey(S,k),{size:26}); });
  c.fillStyle='#b49b6d';c.font='italic 15px Georgia';
  c.fillText('Four digits. A year hiding in plain sight…',x+220,y+500); }
function drawTextPanel(title,body){ const {x,y}=panelBox(560,400,title);
  c.fillStyle='#e8dcc0';rr(c,x+60,y+76,440,240,6);c.fill();
  c.fillStyle='#3a2b1a';c.font='19px Georgia';c.textAlign='center';
  body.split('\n').forEach((line,i)=>c.fillText(line,x+280,y+122+i*30));
  button(x+205,y+332,150,46,'Close',()=>{S.panel=null;}); }
function drawWinPanel(t){ const {x,y}=panelBox(620,480,'You Escaped!');
  const sc=scoreOf(S);
  for(let i=0;i<3;i++){ const sx=x+190+i*120,sy=y+140;
    c.fillStyle=i<sc.stars?'#ffd97a':'#4a3a26';c.font='84px Georgia';c.textAlign='center';
    c.fillText('★',sx,sy); }
  c.fillStyle='#f0dfae';c.font='bold 30px Georgia';
  c.fillText(`${sc.points} points`,x+310,y+216);
  c.font='20px Georgia';c.fillStyle='#e8dcc0';
  c.fillText(`Time ${fmtTime(sc.secs*1000)}   ·   ${S.moves} moves   ·   ${sc.hintsUsed} hints used`,x+310,y+262);
  c.font='italic 17px Georgia';c.fillStyle='#b49b6d';
  c.fillText('The clock strikes seven twenty-five behind you. Tea is served — outside.',x+310,y+306);
  gear(c,x+110,y+392,34,9,t*0.5,'#c9a45c','#241a10');gear(c,x+510,y+392,34,9,-t*0.5,'#c9a45c','#241a10');
  button(x+210,y+362,200,54,'Play Again',()=>location.search='',{size:20}); }

function frame(now){ const t=now/1000; buttons=[];
  drawRoom(c,S,t);
  // hotspot hover glow + label
  if(!S.panel&&!S.flags.escaped){ for(const h of HOTSPOTS){
    if(mouse.x>=h.x&&mouse.x<h.x+h.w&&mouse.y>=h.y&&mouse.y<h.y+h.h){
      c.strokeStyle='rgba(255,217,122,0.85)';c.lineWidth=2.5;c.setLineDash([8,6]);
      rr(c,h.x,h.y,h.w,h.h,10);c.stroke();c.setLineDash([]);
      c.font='bold 16px Georgia';const tw=c.measureText(h.label).width+24;
      const lx=Math.min(1280-tw-8,Math.max(8,mouse.x-tw/2));
      c.fillStyle='rgba(20,13,7,0.92)';rr(c,lx,h.y-40,tw,30,7);c.fill();
      c.strokeStyle='#c9a45c';c.lineWidth=1.5;rr(c,lx,h.y-40,tw,30,7);c.stroke();
      c.fillStyle='#f0dfae';c.textAlign='center';c.fillText(h.label,lx+tw/2,h.y-19); } } }
  drawHUD(t); drawBottomBar(t);
  if(S.panel==='clock')drawClockPanel(t);
  else if(S.panel==='safe')drawSafePanel(t);
  else if(S.panel==='note')drawTextPanel('The Torn Note',
    '"Tea at seven twenty-five, as always.\nWind the tall clock and mind the safe —\nthe year we began is the year we open."\n\n— E. Hartwell, master clockmaker');
  else if(S.panel==='inspect'&&S.inspect)drawTextPanel(S.inspect.title,S.inspect.body);
  else if(S.panel==='win')drawWinPanel(t);
  requestAnimationFrame(frame); }
requestAnimationFrame(frame);

function pos(e){ const r=cv.getBoundingClientRect();
  return { x:(e.clientX-r.left)*1280/r.width, y:(e.clientY-r.top)*800/r.height }; }
cv.addEventListener('mousemove',e=>{ mouse=pos(e); });
cv.addEventListener('click',e=>{ const p=pos(e); mouse=p;
  for(let i=buttons.length-1;i>=0;i--){ const b=buttons[i];
    if(p.x>=b.x&&p.x<b.x+b.w&&p.y>=b.y&&p.y<b.y+b.h){ b.fn(); return; } }
  if(S.panel||S.flags.escaped)return;
  for(const h of HOTSPOTS) if(p.x>=h.x&&p.x<h.x+h.w&&p.y>=h.y&&p.y<h.y+h.h){ clickHotspot(S,h.id); return; } });
addEventListener('keydown',e=>{
  if(S.panel==='safe'&&/^[0-9]$/.test(e.key))pressSafeKey(S,e.key);
  else if(S.panel==='safe'&&e.key==='Backspace')pressSafeKey(S,'⌫');
  else if(e.key==='Escape')S.panel=null;
  else if(e.key==='h'||e.key==='H')useHint(S); });
