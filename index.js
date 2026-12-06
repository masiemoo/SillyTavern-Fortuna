/* Fortuna 0.1: self-contained manual dice companion. No network or chat hooks. */
(() => {
'use strict';
const themes = {ember:'Ember Manuscript',rail:'Midnight Railway',love:'The Love Club',rapture:'Neo-Rapture',blood:'Blood Moon',studio:'Velvet Broadcast',minimal:'Minimal'};
const modes = {free:'Free roll',fate:'Fate',rail:'Midnight Railway',oracle:'Oracle',guesser:'Guesser inspection',skill:'Skill check',custom:'Custom table'};
const inspections = {
 aura: { label: 'Mana resonance', stat: 'INT', modifier: 3 },
 texture: { label: 'Texture grip', stat: 'DEX', modifier: 1 },
 taste: { label: 'Chemical taste', stat: 'CON', modifier: 0 },
 gauge: { label: 'Throat gauge', stat: 'CON', modifier: 0 },
 pressure: { label: 'Lap pressure', stat: 'CHA', modifier: -1 },
};
const routes = ['Velvet','Masquerade','Infernal','Mirror','Sovereign','Obsidian','Reverie','Sensory','Aberrant','Fae','Synthetic','Siren','Oasis','Carnival','Forbidden','Colossus','Phantom','Celestial','Metamorphosis','Wildcard','Horde','Cinder','Glacial','Verdant','Brine','Clockwork','Paper','Gastral','Lunar','Tempest','Mycelial','Draconic','Nocturne','Rust','Prism','Sepulchral','Bureaucratic','Umbra','Porcelain','Municipal Goose'];
const carriages=['Reception / dining','Residential / market','Garden / observation','Archive / workshop','Restricted / service','Frontier / transfer'];
const encounters=['Invitation','Dispute','Trade or discovery','Deception or theft','Supernatural hazard','Hostile NPC encounter'];
const fate = n => n===1?'Calamity':n<=7?'Adversity':n<=13?'Uncertainty':n<=19?'Fortune':'Providence';
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const int = (v,min,max,def) => Number.isFinite(Number(v)) ? Math.min(max,Math.max(min,Math.trunc(Number(v)))) : def;
function die(n) { // rejection sampling: uniform for any supported face count
 if (!globalThis.crypto?.getRandomValues) throw Error('Secure browser randomness unavailable. Open SillyTavern in a supported browser.');
 const a=new Uint32Array(1), limit=Math.floor(4294967296/n)*n;
 do { crypto.getRandomValues(a); } while(a[0]>=limit);
 return a[0]%n+1;
}
const option = (x,y) => `<option value="${esc(x)}">${esc(y)}</option>`;
function settings() {return {theme:'ember',mode:'free',sides:20,count:1,modifier:0,dc:12,inspection:'aura',railType:'roulette',table:'A stranger arrives\nAn unexpected opportunity\nA minor complication\nA useful discovery\nAn unsettling coincidence\nAn unexpected obstacle',speed:900};}
function normalize(x) { const d=settings(); if(!x||typeof x!=='object')return d; return {theme:Object.hasOwn(themes,x.theme)?x.theme:d.theme,mode:Object.hasOwn(modes,x.mode)?x.mode:d.mode,sides:[4,6,8,10,12,20,40,100].includes(+x.sides)?+x.sides:20,count:int(x.count,1,10,1),modifier:int(x.modifier,-100,100,0),dc:int(x.dc,1,120,12),inspection:Object.hasOwn(inspections,x.inspection)?x.inspection:d.inspection,railType:['mystery','roulette','carriage','encounter','transfer'].includes(x.railType)?x.inspection:'aura',railType:'roulette',table:typeof x.table==='string'?x.table.slice(0,20000):d.table,speed:[0,500,900,1500].includes(+x.speed)?+x.speed:900};}
// No settings restoration or card-dependent selection: each page starts at default.
let state=settings(), last=null, busy=false, timer=null, flip=null;
const symbols={studio:'✦',ember:'☀',rail:'✦',love:'♡',rapture:'◇',blood:'☾',minimal:'·'};
const faces=`<svg viewBox="0 0 160 160" aria-hidden="true"><g class="ft-orbit"><circle cx="80" cy="80" r="76"/><circle cx="80" cy="80" r="68" stroke-dasharray="1 6"/><path d="M80 2v10M80 148v10M2 80h10M148 80h10"/></g><g class="ft-poly"><path class="ft-die-body" d="M80 15 136 48 136 112 80 145 24 112 24 48Z"/><path class="ft-facet" d="M80 15 44 54 116 54Z M44 54 116 54 80 126Z M24 48 44 54 24 112 80 126 136 112 116 54 136 48 M80 126V145"/><text class="ft-number" x="80" y="91" text-anchor="middle">?</text></g></svg>`;
let root;
let personaModule;
import('/scripts/personas.js').then(module => { personaModule = module; }).catch(() => {});
const context = () => globalThis.SillyTavern?.getContext?.();
const personaKey = () => personaModule?.user_avatar || '';
let displayedKey = null;
const signed = n => n >= 0 ? '+' + n : String(n);
function savedSheet(key = personaKey()) {
 return context()?.extensionSettings?.fortuna?.personaSheets?.['persona:' + key];
}
function parseSheet(source) {
 const stats = new Map();
 for (const line of source.split(/\r?\n/)) {
   const cleaned = line.replace(/[\\*]/g, '').trim();
   const match = cleaned.match(/^([\p{L}][\p{L}\p{N} ()/'’-]{0,79}):\s*(?:\d+\s*\(([+−-]\d+)\)|([+−-]\d+))\s*$/u);
   if (!match) continue;
   const name = match[1].trim();
   const value = Number((match[2] || match[3]).replace('−','-'));
   if (!Number.isSafeInteger(value) || Math.abs(value)>100) throw Error('Modifier outside supported range: ' + name);
   if (stats.has(name) && stats.get(name)!==value) throw Error('Two modifiers for ' + name);
   stats.set(name,value);
 }
 if (!stats.size) throw Error('Use lines like Investigation: +4 or Intelligence (INT): 18 (+4).');
 return Array.from(stats);
}
function refreshPersona(force = false) {
 const key = personaKey();
 if (!force && displayedKey === key) return false;
 displayedKey = key;
 q('#ft-sheet-status').textContent = '';
 clearTimeout(timer); clearInterval(flip);
 q('.ft-dice').classList.remove('ft-rolling'); lock(false); reset();
 const record = savedSheet(key);
 q('#ft-persona-label').textContent = key ? (context()?.name1 || 'Selected persona') + (record ? ' · sheet linked' : ' · no sheet linked') : 'Waiting for an active persona';
 q('#ft-sheet-editor').value = record?.stats.map(([name,n])=>name + ': ' + signed(n)).join('\n') || '';
 q('#ft-skill-filter').value = '';
 q('#ft-adv').value = 'normal';
 q('#ft-unlink').hidden = !record;
 renderSkills(); renderControls();
 return true;
}
function renderSkills() {
 const select = q('#ft-sheet-skill');
 const previous = select.value;
 const filter = q('#ft-skill-filter').value.toLowerCase();
 select.replaceChildren(new Option('Choose a skill or attribute',''));
 for (const [name,n] of savedSheet()?.stats || []) {
   if (name.toLowerCase().includes(filter)) select.add(new Option(name + ' ' + signed(n),name));
 }
 if (Array.from(select.options).some(o=>o.value===previous)) select.value=previous;
}
function sheetMode() {return Boolean(savedSheet() && ['skill','guesser'].includes(state.mode));}
function setupSheets() {
 q('.ft-controls').insertAdjacentHTML('beforeend', `<div class="ft-wide" id="ft-sheet-check" hidden><label>Find skill or attribute<input id="ft-skill-filter" type="search"></label><label>Check<select id="ft-sheet-skill"></select></label><label>Roll<select id="ft-adv"><option value="normal">Normal</option><option value="advantage">Advantage</option><option value="disadvantage">Disadvantage</option></select></label></div>`);
 q('.ft-options').insertAdjacentHTML('beforebegin', `<details class="ft-options"><summary>Persona sheet</summary><small id="ft-persona-label"></small><button type="button" id="ft-from-persona">Read stats from current persona</button><label>Paste a sheet or edit the modifiers<textarea id="ft-sheet-editor" rows="5"></textarea></label><button type="button" id="ft-review">Preview modifiers</button><button type="button" id="ft-save-sheet">Save to this persona</button><button type="button" id="ft-unlink" hidden>Unlink sheet</button><small role="status" id="ft-sheet-status"></small></details>`);
 q('#ft-skill-filter').addEventListener('input',()=>{renderSkills();reset();});
 function action(fn) {return () => {
   const status = q('#ft-sheet-status');
   try {
     if (busy || refreshPersona() || !personaKey()) throw Error('Check the active persona and try again.');
     status.textContent = fn();
   } catch (err) {status.textContent = err.message;}
 };}
 const editor = q('#ft-sheet-editor');
 function preview(source) {
   const stats = parseSheet(source);
   editor.value = stats.map(([name,n])=>name + ': ' + signed(n)).join('\n');
   return stats.length + ' modifiers ready. Review, then save.';
 }
 q('#ft-from-persona').onclick = action(()=>preview(context()?.getCharacterCardFields?.()?.persona || context()?.powerUserSettings?.persona_description || ''));
 q('#ft-review').onclick = action(()=>preview(editor.value));
 function save(stats) {
   const ctx = context();
   if (!ctx?.extensionSettings || !ctx.saveSettingsDebounced) throw Error('Persona settings are unavailable.');
   const settings = ctx.extensionSettings.fortuna ??= {};
   const sheets = settings.personaSheets ??= {};
   const key = 'persona:' + personaKey();
   if (stats) sheets[key] = { stats }; else delete sheets[key];
   ctx.saveSettingsDebounced();
   refreshPersona(true);
   return stats ? 'Sheet linked to this persona.' : 'Sheet unlinked.';
 }
 q('#ft-save-sheet').onclick = action(()=>save(parseSheet(editor.value)));
 q('#ft-unlink').onclick = action(()=>save(null));
}

function q(id){return root.querySelector(id);}
function setStatus(s){q('.ft-status').textContent=s;}
function reset(){last=null;q('.ft-number').textContent='?';q('.ft-result').textContent='Fortune awaits.';q('.ft-append').disabled=true;setStatus('');}
function readControls(){state=normalize({...state,theme:q('#ft-theme').value,mode:q('#ft-mode').value,sides:q('#ft-sides').value,count:q('#ft-count').value,modifier:q('#ft-mod').value,dc:q('#ft-dc').value,inspection:q('#ft-inspection').value,railType:q('#ft-railtype').value,table:q('#ft-table').value,speed:q('#ft-speed').value});}
function renderControls(){root.dataset.theme=state.theme;q('#ft-inspection').value=state.inspection;q('#ft-theme').value=state.theme;q('#ft-mode').value=state.mode;q('#ft-sides').value=state.sides;q('#ft-count').value=state.count;q('#ft-mod').value=state.modifier;q('#ft-dc').value=state.dc;q('#ft-railtype').value=state.railType;q('#ft-table').value=state.table;q('#ft-speed').value=state.speed;q('.ft-symbol').textContent=symbols[state.theme];q('.ft-subtitle').textContent=themes[state.theme];root.querySelectorAll('[data-modes]').forEach(el=>el.hidden=!el.dataset.modes.split(' ').includes(state.mode));q('#ft-sheet-check').hidden=!sheetMode();if(sheetMode()){q('#ft-mod').parentElement.hidden=true;q('#ft-inspection').parentElement.hidden=true;}}
function makeResult(){let s=state, rolls=[], title='', detail='', msg=''; const add=(n)=>{const v=die(n);rolls.push(v);return v;};
 if(sheetMode()){
   const chosen=savedSheet().stats.find(([name])=>name===q('#ft-sheet-skill').value);
   if(!chosen)throw Error('Choose the skill or attribute for this action.');
   const [name,modifier]=chosen;
   const kind=q('#ft-adv').value;
   let kept=add(20);
   if(kind!=='normal'){const other=add(20);kept=kind==='advantage'?Math.max(kept,other):Math.min(kept,other);}
   const total=kept+modifier, passed=total>=s.dc;
   title=s.mode==='guesser'?(passed?'Clue earned':'Inconclusive'):(passed?'Success':'Failure');
   detail=name+' | '+(kind==='normal'?'D20':kind+' ['+rolls.join(', ')+'], kept')+' '+kept+' '+signed(modifier)+' = '+total+' vs DC '+s.dc;
   msg='(Fortuna '+(s.mode==='guesser'?'inspection':'check')+': '+detail+'. '+title+'.'+(s.mode==='guesser'&&!passed?' The round stays open.':'')+')';
 }
 else if(s.mode==='free'||s.mode==='skill'){const sides=s.mode==='skill'?20:s.sides, count=s.mode==='skill'?1:s.count; for(let i=0;i<count;i++)add(sides);const total=rolls.reduce((a,b)=>a+b,0)+s.modifier;title=s.mode==='skill'?(total>=s.dc?'Success':'Failure'):String(total);detail=`${count}D${sides}: ${rolls.join(' + ')}${s.modifier?` ${s.modifier>0?'+':'−'} ${Math.abs(s.modifier)}`:''} = ${total}${s.mode==='skill'?` · DC ${s.dc}`:''}`;msg=`(OOC: ${s.mode==='skill'?'Skill check':'Dice roll'}: ${detail}${s.mode==='skill'?`. ${title}. Use only as agreed; I write my character's actions and reactions.`:'.'})`;}
 else if(s.mode==='guesser'){
   const check = inspections[s.inspection];
   const raw = add(20);
   const total = raw + check.modifier;
   title = total >= s.dc ? 'Clue earned' : 'Inconclusive';
   detail = `${check.label} · D20: ${raw} ${check.modifier < 0 ? '−' : '+'} ${Math.abs(check.modifier)} = ${total} · DC ${s.dc}`;
   msg = `(Fortuna inspection: ${detail}. ${title}. ${total >= s.dc ? 'Describe the clue through this sense.' : 'Describe what obscures the clue; the round stays open.'})`;
 }
 else if(s.mode==='fate'){const n=add(20);title=fate(n);detail=`D20: ${n} · ${title}`;msg=`(OOC: Fate roll ${n}/20 — ${title}. Apply to external circumstances and NPCs, not my character's thoughts, dialogue or voluntary actions.)`;}
 else if(s.mode==='oracle'){const n=add(6);title=['No, and…','No','No, but…','Yes, but…','Yes','Yes, and…'][n-1];detail=`D6: ${n} · ${title}`;msg=`(OOC: Oracle roll ${n}/6: ${title}. Apply to the question I specified.)`;}
 else if(s.mode==='rail'){let parts=[];if(['mystery','roulette','transfer'].includes(s.railType)){const n=add(40);title=`The ${routes[n-1]} Line`;parts.push(`Route roll: ${n} — ${title}`);}if(['mystery','roulette','carriage','transfer'].includes(s.railType)){const n=add(6);parts.push(`Carriage roll: ${n} — ${carriages[n-1]}`);if(!title)title=carriages[n-1];}if(['roulette','encounter'].includes(s.railType)){const n=add(6);parts.push(`Encounter roll: ${n} — ${encounters[n-1]}`);if(!title)title=encounters[n-1];}detail=parts.join('\n');const kind={mystery:'Mystery Ticket',roulette:'Roulette Ticket',transfer:'Transfer Ticket',carriage:'Carriage roll',encounter:'Encounter roll'}[s.railType];msg=`(OOC: ${kind}. ${parts.join('; ')}. ${['carriage','encounter'].includes(s.railType)?'Retain current line. ':''}Use the matching railway lore; leave my character's actions and responses to me.)`;}
 else {const rows=s.table.split('\n').map(t=>t.trim()).filter(Boolean);if(!rows.length)throw Error('Add at least one outcome to the custom table.');if(rows.length>200)throw Error('Custom tables support up to 200 outcomes.');const n=add(rows.length);title=rows[n-1];detail=`Table entry ${n} / ${rows.length}`;msg=`(OOC: Custom table roll ${n}/${rows.length}: ${title}.)`;}
 return {rolls,title,detail,msg};}
function lock(flag){busy=flag;root.querySelectorAll('select, input, textarea, .ft-roll, .ft-dice, .ft-export, .ft-import-label').forEach(e=>{if('disabled' in e)e.disabled=flag;});q('.ft-append').disabled=flag||!last;}
function roll(){if(refreshPersona()||busy)return;readControls();let r;try{r=makeResult();}catch(e){setStatus(e.message);return;}reset();lock(true);const show=()=>{if(refreshPersona())return;clearInterval(flip);q('.ft-dice').classList.remove('ft-rolling');last=r;q('.ft-number').textContent=r.rolls.join('·');q('.ft-result').textContent=r.title+'\n'+r.detail;lock(false);setStatus('Private until you choose to insert the result.');};const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:state.speed;if(!duration){show();return;}q('.ft-dice').classList.add('ft-rolling');flip=setInterval(()=>{q('.ft-number').textContent='?';},75);timer=setTimeout(show,duration);}
function append(){if(refreshPersona()||!last||busy)return;const box=document.querySelector('#send_textarea');if(!box){setStatus('Could not find the SillyTavern message composer.');return;}const prior=box.value;box.value=prior+(prior.trim()?'\n\n':'')+last.msg;box.dispatchEvent(new Event('input',{bubbles:true}));box.dispatchEvent(new Event('change',{bubbles:true}));box.focus();box.setSelectionRange(box.value.length,box.value.length);setStatus('Added to your draft. Nothing was sent.');}
function mount(){if(document.getElementById('fortuna-root'))return;const composer=document.querySelector('#send_textarea');if(!document.body)return;root=document.createElement('div');root.id='fortuna-root';root.dataset.theme='ember';root.innerHTML=`<button type="button" class="ft-toggle" aria-label="Fortuna dice roller" title="Fortuna dice roller" aria-expanded="false" aria-controls="ft-panel"><span class="ft-symbol">☀</span> <span>Fortuna</span> <span class="ft-chevron">⌃</span></button><section id="ft-panel" hidden aria-label="Fortuna dice roller"><header class="ft-header"><span class="ft-mark">✦</span><div><strong>FORTUNA</strong><small class="ft-subtitle">Ember Manuscript</small></div><button type="button" class="ft-close" aria-label="Close Fortuna">×</button></header><div class="ft-controls"><label>Game mode<select id="ft-mode">${Object.entries(modes).map(([k,v])=>option(k,v)).join('')}</select></label><label data-modes="free">Dice<select id="ft-sides">${[4,6,8,10,12,20,40,100].map(n=>option(n,'D'+n)).join('')}</select></label><label data-modes="free">Quantity<input id="ft-count" type="number" min="1" max="10" value="1"></label><label data-modes="free skill">Modifier<input id="ft-mod" type="number" min="-100" max="100" value="0"></label><label data-modes="guesser" class="ft-wide">Inspection<select id="ft-inspection">${Object.entries(inspections).map(([id, check]) => option(id, check.label + " · " + check.stat + " " + (check.modifier >= 0 ? "+" : "") + check.modifier)).join("")}</select></label><label data-modes="skill guesser">Difficulty<input id="ft-dc" type="number" min="1" max="120" value="12"></label><label data-modes="rail" class="ft-wide">Service<select id="ft-railtype">${Object.entries({mystery:'Mystery ticket',roulette:'Roulette ticket',carriage:'New carriage',encounter:'New encounter',transfer:'Transfer'}).map(([k,v])=>option(k,v)).join('')}</select></label><label data-modes="custom" class="ft-wide">One equally likely outcome per line<textarea id="ft-table" rows="5" maxlength="20000"></textarea></label></div><button class="ft-dice" type="button" aria-label="Roll dice">${faces}</button><div class="ft-result" aria-live="polite">Fortune awaits.</div><button class="ft-roll" type="button">Cast the dice</button><button class="ft-append" type="button" disabled>Insert result into draft</button><div class="ft-status" role="status"></div><details class="ft-options"><summary>Options &amp; presets</summary><label>Visual theme<select id="ft-theme">${Object.entries(themes).map(([k,v])=>option(k,v)).join('')}</select></label><label>Animation<select id="ft-speed"><option value="0">Off</option><option value="500">Quick</option><option value="900">Normal</option><option value="1500">Dramatic</option></select></label><div class="ft-actions"><button class="ft-export" type="button">Export preset</button><label class="ft-import-label">Import preset<input type="file" accept=".json,application/json" class="ft-import"></label></div><small>Manual selection only. No changes to Sola or your card. Rolls are private unless inserted.</small></details></section>`;
 // Mounted on body, avoiding chat layout and custom theme DOM assumptions. Dock position follows composer.
 document.body.append(root);
 setupSheets();
 const sheet = document.createElement('dialog');
 sheet.id = 'fortuna-sheet';
 sheet.setAttribute('aria-label', 'Fortuna dice roller');
 document.body.append(sheet);

 function toggle(open) {
   q('#ft-panel').hidden = !open;
   q('.ft-toggle').setAttribute('aria-expanded', String(open));
   if (open) position();
   else if (sheet.open) sheet.close();
 }

 sheet.addEventListener('close', () => {
   if (sheet.open) return;
   document.body.append(root);
   toggle(false);
 });

 function addMenuEntry() {
   const menu = document.getElementById('extensionsMenu');
   if (!menu || menu.querySelector('#fortuna-menu-entry')) return;
   const entry = document.createElement('div');
   entry.setAttribute('role', 'button');
   entry.tabIndex = 0;
   entry.id = 'fortuna-menu-entry';
   entry.className = 'list-group-item flex-container flexGap5';
   entry.innerHTML = '<div class="fa-fw fa-solid fa-dice-d20 extensionsMenuExtensionButton" aria-hidden="true"></div><span>Fortuna</span>';
   entry.addEventListener('click', () => {
     if (typeof sheet.showModal === 'function' && !sheet.open) {
       sheet.append(root);
       sheet.showModal();
     }
     toggle(true);
     q('.ft-close').focus();
   });
   entry.addEventListener('keydown', event => {
     if (event.key === 'Enter' || event.key === ' ') {
       event.preventDefault();
       if (!event.repeat) entry.click();
     }
   });
   menu.append(entry);
 }

 q('.ft-toggle').addEventListener('click',()=>toggle(q('#ft-panel').hidden));q('.ft-close').addEventListener('click',()=>toggle(false));q('.ft-roll').addEventListener('click',roll);q('.ft-dice').addEventListener('click',roll);q('.ft-append').addEventListener('click',append);
 root.addEventListener('change',e=>{if(e.target.classList.contains('ft-import'))return;if(busy)return;readControls();renderControls();if(e.target.id!=='ft-theme'&&e.target.id!=='ft-speed')reset();});
 q('.ft-export').addEventListener('click',()=>{readControls();const url=URL.createObjectURL(new Blob([JSON.stringify({format:'fortuna-preset',version:1,...state},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Fortuna-preset.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 q('.ft-import').addEventListener('change',async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>100000)throw Error('Preset is too large.');const data=JSON.parse(await file.text());if(data.format!=='fortuna-preset'||data.version!==1)throw Error('Not a Fortuna v1 preset.');if(busy)throw Error('Wait for the current roll to finish.');state=normalize(data);renderControls();reset();setStatus('Preset imported manually.');}catch(err){setStatus(err.message);}finally{e.target.value='';}});
 function position(){
   refreshPersona();
   addMenuEntry();
   const viewport = window.visualViewport;
   const left = viewport?.offsetLeft ?? 0;
   const top = viewport?.offsetTop ?? 0;
   const width = viewport?.width ?? innerWidth;
   const height = viewport?.height ?? innerHeight;
   const bottom = top + height;
   const compact = width <= 640 || matchMedia('(pointer: coarse)').matches;
   const composerBox = document.querySelector('#send_textarea')?.getBoundingClientRect();
   const chatBox = document.querySelector('#chat')?.getBoundingClientRect();
   const gutter = chatBox?.width ? left + width - chatBox.right - 16 : 0;
   const aboveComposer = composerBox?.height && composerBox.top > top && composerBox.top < bottom;
   const dockY = (compact || gutter < 228) && aboveComposer ? composerBox.top - 6 : bottom - 8;

   root.classList.toggle('ft-compact', compact);
   root.style.setProperty('--ft-right', `${Math.max(0, innerWidth - left - width)}px`);
   root.style.setProperty('--ft-bottom', `${Math.max(0, innerHeight - dockY)}px`);
   root.style.setProperty('--ft-maxh', `${Math.max(48, dockY - top - 8)}px`);
   root.style.setProperty('--ft-width', `${width - 12}px`);
   root.style.setProperty('--ft-panel-width', compact ? '360px' : `${gutter >= 228 ? Math.min(276, gutter) : 242}px`);

 }
 window.addEventListener('resize',position);window.addEventListener('scroll',position,{passive:true});window.visualViewport?.addEventListener('resize',position);window.visualViewport?.addEventListener('scroll',position);if(window.ResizeObserver&&composer)new ResizeObserver(position).observe(composer);setInterval(position,1000);position();renderControls();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();let attempts=0;const boot=setInterval(()=>{mount();if(document.getElementById('fortuna-root')||++attempts>60)clearInterval(boot);},500);
})();
