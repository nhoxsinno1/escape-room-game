// puzzles.js — game state, hotspot definitions and the escape chain logic.
export const SAFE_CODE = '1847';           // the year on the painting
export const CLOCK_TARGET = { h: 7, m: 25 }; // "tea time" from the torn note

export function newState() {
  return {
    flags: { note:false, oil:false, gear:false, ironKey:false,
             clockSolved:false, safeOpen:false, gearFitted:false,
             oiled:false, escaped:false },
    inventory: [], selected: null,
    clockH: 11, clockM: 58, safeEntry: '',
    panel: null,            // 'clock' | 'safe' | 'note' | 'inspect' | 'win'
    inspect: null, moves: 0, hintsLeft: 3, startedAt: Date.now(),
    log: ['You wake on the workshop floor. The door is locked — three locks deep.'],
  };
}
export const ITEMS = {
  note:    { name:'Torn Note',  icon:'note' },
  oil:     { name:'Oil Can',    icon:'oil' },
  gear:    { name:'Brass Gear', icon:'gear' },
  ironKey: { name:'Iron Key',   icon:'key' },
};
export const HOTSPOTS = [
  { id:'bookshelf', x:222, y:150, w:196, h:330, label:'Bookshelf' },
  { id:'clock',     x:452, y:104, w:132, h:470, label:'Grandfather Clock' },
  { id:'workbench', x:612, y:330, w:300, h:240, label:'Workbench' },
  { id:'painting',  x:735, y:97,  w:164, h:118, label:'Painting' },
  { id:'safe',      x:936, y:356, w:150, h:186, label:'Vault Safe' },
  { id:'door',      x:1104,y:154, w:156, h:420, label:'Locked Door' },
  { id:'window',    x:36,  y:96,  w:150, h:250, label:'Window' },
];
export function say(S, msg) { S.log.push(msg); if (S.log.length > 4) S.log.shift(); }
function give(S, item) { if (!S.inventory.includes(item)) S.inventory.push(item); }

export function clickHotspot(S, id) {
  S.moves++;
  const F = S.flags, sel = S.selected;
  if (id === 'bookshelf') {
    if (!F.note) { F.note = true; give(S,'note'); S.panel='note';
      say(S,'Between two atlases: a torn note in shaky handwriting.'); }
    else say(S,'Horology, astronomy, and one very dull book on escapements.');
  }
  else if (id === 'painting') {
    S.panel='inspect'; S.inspect={ title:'The Painting',
      body:'A brass plaque under the frame reads:\n\n"EST. 1847 — Tempus fugit"\n\nThe workshop was founded in 1847.\nSomeone underlined the year twice.' };
    say(S,'"EST. 1847". The year is underlined twice.');
  }
  else if (id === 'window') say(S,'Moonlight, rooftops, and bars. No way out that way.');
  else if (id === 'workbench') {
    if (!F.oil) { F.oil = true; give(S,'oil');
      say(S,'You take the oil can. Still half full.'); }
    else say(S,'Blueprints, pocket watches, and gears in every size but one.');
  }
  else if (id === 'clock') {
    if (F.clockSolved && !F.gear) { F.gear = true; give(S,'gear');
      say(S,'Inside the compartment: a heavy brass gear.'); }
    else if (F.clockSolved) say(S,'The pendulum swings again. Tick. Tock. Freedom is close.');
    else { S.panel='clock'; say(S,'The clock stopped long ago. Its hands can be moved by hand.'); }
  }
  else if (id === 'safe') {
    if (F.safeOpen && !F.ironKey) { F.ironKey = true; give(S,'ironKey');
      say(S,'You take the iron key from the safe.'); }
    else if (F.safeOpen) say(S,'The safe stands open and empty.');
    else { S.panel='safe'; say(S,'A four-digit keypad. The dial gear turns as you approach.'); }
  }
  else if (id === 'door') {
    if (sel === 'gear' && !F.gearFitted) { F.gearFitted = true; S.selected=null;
      S.inventory = S.inventory.filter(i=>i!=='gear');
      say(S,'The brass gear slots into the door mechanism. It barely turns — rust.'); }
    else if (sel === 'oil' && F.gearFitted && !F.oiled) { F.oiled = true; S.selected=null;
      say(S,'Oil hisses into the mechanism. Gears spin freely now.'); }
    else if (sel === 'ironKey') tryEscape(S);
    else if (!F.gearFitted) say(S,'Three locks: clock, safe, and an empty gear socket in the mechanism.');
    else if (!F.oiled) say(S,'The fitted gear is seized with rust. It needs oil.');
    else say(S,'The mechanism hums. Now the iron key should turn.');
  }
}
export function tryEscape(S) {
  const F = S.flags;
  if (!F.gearFitted) return say(S,'The key turns, but the gear mechanism holds the bolts.');
  if (!F.oiled) return say(S,'The mechanism is rusted solid. Oil it first.');
  if (!F.clockSolved || !F.safeOpen) return say(S,'A lock still holds. Check the three seals on the door.');
  F.escaped = true; S.panel='win'; S.selected=null;
  say(S,'Bolts slide back. Cold night air — you are out!');
}
export function adjustClock(S, dh, dm) {
  S.moves++;
  S.clockH = ((S.clockH + dh - 1 + 12) % 12) + 1;
  S.clockM = ((S.clockM + dm) % 60 + 60) % 60;
  if (S.clockH === CLOCK_TARGET.h && S.clockM === CLOCK_TARGET.m && !S.flags.clockSolved) {
    S.flags.clockSolved = true;
    say(S,'CLICK. The pendulum swings and a compartment springs open below!');
  }
}
export function pressSafeKey(S, key) {
  S.moves++;
  if (key === 'C') { S.safeEntry=''; return; }
  if (key === '⌫') { S.safeEntry = S.safeEntry.slice(0,-1); return; }
  if (S.safeEntry.length >= 4) return;
  S.safeEntry += key;
  if (S.safeEntry.length === 4) {
    if (S.safeEntry === SAFE_CODE) { S.flags.safeOpen = true;
      say(S,'The safe clunks open. Something iron glints inside.'); }
    else { say(S,'Buzz. Wrong code. The keypad resets.'); S.safeEntry=''; }
  }
}
export function useHint(S) {
  if (S.hintsLeft <= 0) return say(S,'No hints left. Trust the ticking.');
  S.hintsLeft--; const F = S.flags;
  if (!F.note) say(S,'Hint: something pale is tucked into the bookshelf.');
  else if (!F.clockSolved) say(S,'Hint: set the grandfather clock to the time in the note.');
  else if (!F.gear) say(S,'Hint: the clock compartment holds what the door is missing.');
  else if (!F.safeOpen) say(S,'Hint: the safe code is a year hiding in plain sight.');
  else if (!F.ironKey) say(S,'Hint: take the iron key from the open safe.');
  else if (!F.gearFitted) say(S,'Hint: select the brass gear, then click the door.');
  else if (!F.oiled) say(S,'Hint: select the oil can, then click the door mechanism.');
  else say(S,'Hint: select the iron key and unlock the door.');
}
export function scoreOf(S) {
  const secs = Math.max(1, Math.round((Date.now()-S.startedAt)/1000));
  const hintsUsed = 3 - S.hintsLeft;
  const stars = hintsUsed===0 && secs<240 ? 3 : hintsUsed<=1 && secs<480 ? 2 : 1;
  return { secs, hintsUsed, stars, points: Math.max(100, 3000 - secs*3 - S.moves*15 - hintsUsed*250) };
}
export function stageScene(S, scene) {
  // Deterministic staging for screenshots (?scene=...&seed=7).
  S.startedAt = Date.now() - 167000; S.moves = 14; S.hintsLeft = 2;
  if (scene === 'workshop') {
    Object.assign(S.flags,{note:true,oil:true,gear:true,clockSolved:true});
    S.inventory=['note','oil','gear']; S.clockH=7; S.clockM=25;
    S.panel='inspect'; S.inspect={ title:'The Torn Note',
      body:'"Tea at seven twenty-five, as always.\nWind the tall clock and mind the safe —\nthe year we began is the year we open."\n\n— E. Hartwell, master clockmaker' };
    S.log=['CLICK. The pendulum swings and a compartment springs open below!',
           'Inside the compartment: a heavy brass gear.'];
  } else if (scene === 'clock') {
    Object.assign(S.flags,{note:true,oil:true}); S.inventory=['note','oil'];
    S.clockH=7; S.clockM=20; S.panel='clock';
    S.log=['The clock stopped long ago. Its hands can be moved by hand.'];
  } else if (scene === 'safe') {
    Object.assign(S.flags,{note:true,oil:true,gear:true,clockSolved:true});
    S.inventory=['note','oil','gear']; S.clockH=7; S.clockM=25;
    S.safeEntry='184'; S.panel='safe';
    S.log=['A four-digit keypad. The dial gear turns as you approach.'];
  } else if (scene === 'win') {
    Object.assign(S.flags,{note:true,oil:true,gear:true,ironKey:true,clockSolved:true,
      safeOpen:true,gearFitted:true,oiled:true,escaped:true});
    S.inventory=['note','oil','ironKey']; S.clockH=7; S.clockM=25; S.panel='win';
    S.log=['Bolts slide back. Cold night air — you are out!'];
  }
}
