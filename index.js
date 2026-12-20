/* Fortuna 0.1: self-contained manual dice companion. No network or chat hooks. */
(() => {
'use strict';
const themes = {ember:'Ember Manuscript',rail:'Midnight Railway',love:'The Love Club',rapture:'Neo-Rapture',blood:'Blood Moon',studio:'Velvet Broadcast',minimal:'Minimal'};
const modes = {free:'Free roll',fate:'Fate',rail:'Midnight Railway',after:'After Hours',oracle:'Oracle',guesser:'Guesser inspection',skill:'Skill check',custom:'Custom table'};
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
const ahPools = {
 public:routes.map(name=>'The '+name+' Line'),
 local:['Metropolitan Express','Nightlife Circuit','Tech Corridor','Suburban Serenity','Scenic Coastal Line','Academic Pathway'],
 hidden:["The Lost Line", "The Doppelg\u00e4nger Line", "The Menagerie Line", "The Paradox Line", "The Junction", "The Conductor\u2019s Private Car"]
};
ahPools.all = [...ahPools.public,...ahPools.local,...ahPools.hidden];
const ahTypes={full:'Full ticket',stop:'Next stop',route:'Route only',carriage:'Carriage only',toy:'Toy only',game:'Game only',encounter:'Encounter only',passenger:'Passenger only',complication:'Complication only',rarity:'Rarity only',returning:'Returning passenger'};
const ahDecks={
  "carriage": [
    "Supper club",
    "Toy boutique",
    "Glass conservatory",
    "Fantasy library",
    "Equipment workshop",
    "Rotating guest suite",
    "Burlesque balcony",
    "Silk hammock loft",
    "Roulette salon",
    "Masked ballroom",
    "Perfume atelier",
    "Moonlit bathhouse",
    "Velvet cinema",
    "Private recording booth",
    "Mirrored maze",
    "Champagne bar",
    "Sleeper penthouse",
    "Costume vault",
    "Starlight observatory",
    "Piano cabaret",
    "Steam garden",
    "Neon arcade",
    "Secret auction room",
    "Dressing room",
    "Crystal grotto",
    "Lace showroom",
    "Rooftop dance floor",
    "Midnight kitchen",
    "Dream studio",
    "Rosewood games parlour"
  ],
  "toy": [
    "Wireless vibrator",
    "Silk blindfold",
    "Massage wand",
    "Padded cuffs",
    "Satin sash",
    "Synced pair",
    "Suction toy",
    "Glass dildo",
    "Feather tickler",
    "Bullet vibrator",
    "Silicone plug",
    "Textured sleeve",
    "Velvet mask",
    "Ribbon collar",
    "Quick-release wrist ties",
    "Satin mitts",
    "Feather fan",
    "Faux fur paddle",
    "Leather paddle",
    "Velvet flogger",
    "Velvet rope harness",
    "Lace garter",
    "Crystal pendant remote",
    "Pulse anklet",
    "Finger vibrator",
    "Palm vibrator",
    "Mini wand",
    "Curved wand",
    "Cooling glass wand",
    "Flexible wand",
    "Wearable vibrator",
    "Vibrating ring",
    "Remote egg",
    "Couples vibrator",
    "Butterfly vibrator",
    "Lipstick vibrator",
    "Pebble massager",
    "Rabbit vibrator",
    "Vibrating plug",
    "Pulse sleeve",
    "Rose suction stimulator",
    "Air pulse wand",
    "Dual motor vibrator",
    "Music reactive vibrator",
    "Oscillating massager",
    "Velvet massage glove",
    "Silicone massage brush",
    "Jade roller",
    "Massage candle",
    "Scented body oil",
    "Flavoured gloss",
    "Body paint pen",
    "Silk scarf",
    "Lace eye mask",
    "Plush hand muff",
    "Crystal massage sphere",
    "Rose petal brush",
    "Cooling steel roller",
    "Soft teasing wheel",
    "Silk tassel",
    "Harness dildo",
    "Silicone dildo",
    "Dual density dildo",
    "Suction base dildo",
    "Curved glass toy",
    "Beaded wand",
    "Metal plug",
    "Heart jewel plug",
    "Tail plug",
    "Inflatable cushion",
    "Position wedge",
    "Plush bolster",
    "Satin swing seat",
    "Velvet kneeling pillow",
    "Mirrored vanity tray",
    "Waist chain",
    "Bell choker",
    "Clip-on body jewels",
    "Magnetic costume clasps",
    "Light-up corset",
    "Rhythm remote",
    "Twin dial controller",
    "Countdown controller",
    "Touch ring remote",
    "Voice reactive pendant",
    "Haptic glove",
    "Pressure sensing ribbon",
    "Sound cue headphones",
    "Silk screen projector",
    "Vibrating seat cushion",
    "Echo crystal",
    "Dream veil",
    "Illusion perfume",
    "Moonlight beads",
    "Enchanted opera gloves",
    "Prismatic body glitter",
    "Spellbound lipstick",
    "Floating feather",
    "Desire dice",
    "Clockwork pleasure box"
  ],
  "game": [
    "Remote Roulette",
    "Silk Census",
    "The Quiet Car",
    "Strip Poker",
    "Velvet Vice",
    "Body Language",
    "Double Trouble",
    "Confession Booth",
    "The Pleasure Cabinet",
    "Kiss and Tell",
    "Edge of Midnight",
    "Private Show",
    "House of Blushes",
    "Lip Service",
    "Gentle Orders",
    "Pulse Thief",
    "Blind Auction",
    "Satin Switch",
    "Hot Seat",
    "Two Remotes",
    "Unlace the Riddle",
    "Velvet Dominoes",
    "Dare Dealer",
    "Sweet Talk",
    "Feather Forecast",
    "Afterglow Radio",
    "Red Light Waltz",
    "Boudoir Bingo",
    "Secret Menu",
    "Silhouette",
    "Slow Burn",
    "The Last Button",
    "Breathless Verse",
    "House of Mirrors",
    "Scent Memory",
    "Glove Test",
    "High Stakes Hearts",
    "Play Director",
    "Switchboard",
    "Velvet Escape",
    "Lucky Dip",
    "Encore",
    "Counterfeit Kiss",
    "Midnight Duet",
    "All That Glitters",
    "The Decoy",
    "Bedroom Charades",
    "Electric Memory",
    "Dealer’s Choice",
    "Last Call"
  ],
  "encounter": [
    "A rival wagers a private dance on a rematch",
    "An admirer sends a blindfold with a handwritten challenge",
    "The host needs a volunteer to demonstrate a new remote",
    "A regular offers to trade a fantasy card for a secret",
    "Two dancers compete for the opening number",
    "An anonymous note asks for a kiss at the next station",
    "A guest asks for coaching before a first club date",
    "A champion invites a challenger to beat their time",
    "Someone offers to play the villain in a fantasy",
    "A pair of lovers seek a guest judge",
    "The cabinet opens on a prototype signed by the designer",
    "A duplicate remote appears in the champagne bucket",
    "Someone swapped the labels on the toy cases",
    "The demonstration model plays a familiar love song",
    "A booth offers a mystery upgrade in exchange for a review",
    "A collector recognises a rare toy from a forbidden catalogue",
    "Three velvet cases bear the same claim number",
    "A maker needs a name for a new pleasure device",
    "A dial reveals a hidden setting marked duet",
    "A display case opens only to a whispered compliment",
    "A shy favourite wants to try leading",
    "An expert asks to play as a beginner",
    "An old flame of the host challenges their perfect score",
    "A flirt sends two incompatible invitations",
    "A rival offers a temporary alliance",
    "A guest requests an entirely silent round",
    "A self-proclaimed mind reader offers a prediction",
    "Someone wants to recreate a scene from a romance novel",
    "A regular offers a lesson in reading tells",
    "An admirer wants to exchange masks before introductions",
    "A love letter is sewn inside a costume",
    "A lipstick print identifies the mysterious dealer",
    "A hotel key turns up inside a deck of cards",
    "A programme lists tonight’s game under a false name",
    "A trail of rose petals ends at a sealed invitation",
    "A secret ballot produces two winners",
    "A confession contains a clue to a missing prize",
    "A perfume sample carries a coded address",
    "A stage name matches the code on a locker",
    "A receipt lists a fantasy nobody remembers ordering",
    "The host proposes a strip-or-chip side bet",
    "A table offers a dare in exchange for a hint",
    "A high roller stakes an occupied time slot in the spa",
    "Two rivals ask for a tie-break performance",
    "An admirer bets they can guess a favourite sensation",
    "A bookmaker offers odds on who laughs first",
    "The house wagers a bespoke costume",
    "A guest proposes a duel of compliments",
    "A mystery bidder buys the next song dedication",
    "A challenger bets a bottle on perfect timing",
    "A private booth opens onto a moonlit stage",
    "A portrait offers flirtation advice",
    "The velvet seats hum the winning rhythm",
    "An enchanted fan translates gestures into verse",
    "A deck of cards deals itself a hand",
    "A shadow requests a dance lesson",
    "A chandelier projects a fantasy landscape",
    "A music box plays the last winner’s theme",
    "A glass slipper prints a seating assignment",
    "A curtain reveals a lounge from tomorrow",
    "A duet partner has forgotten the choreography",
    "A cabaret needs an improvised encore",
    "The dealer requests a dramatic reading of the rules",
    "A costume designer offers two wildly different personas",
    "A singer needs a muse for a sultry verse",
    "A masked audience offers three anonymous prompts",
    "A piano player challenges the room to match the tempo",
    "The host wants a voice for a late-night advert",
    "A burlesque star offers to teach a signature move",
    "A stage manager asks for a surprise finale",
    "An admirer sends a cocktail named after a blush",
    "A dinner guest has a three-question flirting ritual",
    "A handwritten menu lists fantasies instead of food",
    "A confectioner offers a blind taste wager",
    "The bartender slides over a truth-or-dare coaster",
    "A champagne cork reveals a tiny invitation",
    "Two strangers order the same secret drink",
    "A dessert tray hides a matching pair of keys",
    "A guest requests a toast to a secret crush",
    "A chef offers a tasting menu based on the game",
    "A scorekeeper asks for help spotting a fake victory",
    "An anonymous player keeps matching every point",
    "A guest offers to reveal a losing strategy",
    "A former dealer knows a loophole",
    "A rival challenges the house to change the rules",
    "A fan club sends a lucky charm",
    "A contestant asks to switch from competition to cooperation",
    "A mystery sponsor offers a prize for style",
    "The previous winner left a warning in lipstick",
    "The host calls for a playful practice round",
    "A guest offers a private tour after the game",
    "A forgotten wager finally comes due for the dealer",
    "A stranger asks to trade fantasy playlists",
    "A novelist wants a new ending for a romantic scene",
    "A courier brings a sealed request for a second date",
    "The club offers a personalised mystery box",
    "A passenger has booked the entire lounge for a surprise",
    "An invitation arrives with a blank space for a dare",
    "A guest wants to play under a new alias",
    "The host offers to reveal the origin of the game"
  ],
  "passenger": [
    "Mara, a competitive perfumer",
    "Jules, a lawyer with a terrible bluff",
    "Rin, a shy cabaret pianist",
    "Dax, a former strip poker champion",
    "Nia, a toy designer testing a prototype",
    "Vale, a masked duelist",
    "Sol, a sunset photographer",
    "Kit, a flirtatious locksmith",
    "Inez, a meticulous costumer",
    "Bruno, a tenderhearted bouncer",
    "Vesper, a DJ with stage fright",
    "Ash, a silver-tongued illusionist",
    "Noor, an anonymous advice columnist",
    "Briar, a fae florist who hates riddles",
    "Cleo, a retired stage magician",
    "Hugo, a hopeless romantic chef",
    "Tess, a deadpan comedian",
    "Theo, a meticulous watchmaker",
    "Mina, a rebellious etiquette coach",
    "Ren, a ballroom instructor",
    "Zara, a discreet matchmaker",
    "Luca, a dramatic opera singer",
    "Max, a thrill-seeking statistician",
    "Ivy, a botanist collecting scents",
    "Seb, an elegant cardsharp",
    "June, a daring radio host",
    "Aster, an astronomer chasing eclipses",
    "Dahlia, a burlesque headliner",
    "Otis, a skeptical ghost hunter",
    "Paz, a competitive bartender",
    "Wren, a curious dream cartographer",
    "Lark, a runaway court favourite",
    "Esme, a velvet merchant",
    "Kai, an amateur detective",
    "Rhea, a mischievous archivist",
    "Ari, a soft-spoken sculptor",
    "Gwen, a retired racing driver",
    "Luz, a spontaneous poet",
    "Fox, a cheeky stagehand",
    "Opal, a vintage jewellery dealer",
    "Cass, an exacting game critic",
    "Orion, a sentimental android",
    "Bea, a daring chocolatier",
    "Leo, a charming translator",
    "Yara, a tattoo artist with a secret",
    "Nico, a restless travel writer",
    "Vi, a practical effects specialist",
    "Finn, a shy lingerie designer",
    "Uma, a mischievous diplomat",
    "Sage, a returning champion in disguise"
  ],
  "complication": [
    "Only gestures until the bell",
    "All clues arrive backwards",
    "One prop has a decoy twin",
    "The dealer answers only in rhyme",
    "A mirror runs five seconds early",
    "An extra clue costs a harmless confession",
    "The music keeps changing tempo",
    "One colour disappears from view",
    "The clock skips every third beat",
    "The lights switch to violet",
    "A rival offers contradictory advice",
    "Each hint is a perfume note",
    "The scoreboard shows aliases",
    "The props arrive in identical cases",
    "A hidden bell rings on every bluff",
    "A velvet curtain splits the stage",
    "One instruction is a pun",
    "Roles may swap at half time",
    "Gravity tilts the game table",
    "The instructions are missing a verb",
    "A second soundtrack competes for attention",
    "The house insists on theatrical nicknames",
    "A bonus clue is sealed in ice",
    "Reflections mime a different solution",
    "The props glow when moved",
    "A broken speaker repeats the last word",
    "A costume change is offered mid-round",
    "The host can only say yes or no",
    "A rival predicts the wrong ending",
    "The choice of music becomes a wager",
    "The stage rotates slowly",
    "A tiny rain cloud follows the dealer",
    "The clock counts kisses instead of seconds",
    "A signature scent masks another clue",
    "A spare controller is decorative",
    "A second set of rules is forged",
    "A hologram imitates the host",
    "A hint vanishes when read aloud",
    "Every whisper gets a musical echo",
    "A secret admirer sends a cryptic tip"
  ]
};
const ahHooks=[
  "A duelist offers the house ribbon for a perfectly timed bow",
  "A mask whispers the alias of its last lover",
  "A devil auctions one loophole in the house wager",
  "The reflection offers a rival performance five seconds early",
  "The royal favourite offers a private coronation rehearsal",
  "A black glass carving reveals a hidden role when warmed",
  "A dream host offers a second ending to the date",
  "A perfumer bottles the sound of a kiss",
  "A cabinet grows a new drawer when someone blushes",
  "A fae dealer offers a clue in exchange for a nickname until dawn",
  "An android asks to calibrate the game to a heartbeat",
  "A siren hides a confession in a three-note refrain",
  "A mirage offers an alternate partner for a fictional scene",
  "The carousel awards a private tent to the best improviser",
  "A banned page turns up in the etiquette manual",
  "A miniature stage mirrors every grand gesture",
  "An invisible pianist challenges the host to a duet",
  "An eclipse opens a starlit balcony for one round",
  "A wardrobe tailors itself to the chosen stage persona",
  "A joker offers to replace the dealer with an illusion",
  "A rival guild challenges the club to a cheer contest",
  "A phoenix invitation rewrites itself in glowing ash",
  "A frost sculpture records the last winning pose",
  "A rose blooms whenever the host tells a half-truth",
  "A tide pool delivers a message in a perfume bottle",
  "A mechanical valet offers a spare minute inside a pocket watch",
  "An origami admirer unfolds into a love letter",
  "A dessert chef creates a flavour named after the winning move",
  "A second moon offers a competing forecast",
  "Thunder marks the beat of a surprise dance",
  "A luminous mushroom ring responds to whispered compliments",
  "A dragon banker offers a jewelled trophy for the boldest bluff",
  "An all-night radio host offers an anonymous dedication",
  "A salvaged control panel awakens an old cabaret routine",
  "A prism splits a fantasy into three colour-coded versions",
  "A memorial theatre revives a forgotten romantic comedy",
  "A clerk offers an express permit for outrageous compliments",
  "A shadow puppeteer stages the dealer’s secret wish",
  "A porcelain dollhouse reveals a tiny replica of the prize suite",
  "A municipal inspector leaves a ludicrous flirtation licence at the door",
  "A rush-hour billboard offers a private rooftop reservation",
  "A nightclub wristband unlocks a secret encore",
  "A matchmaking kiosk prints the designer’s own secret profile",
  "A commuter betting circle reveals a scandalous prediction",
  "The sunset repeats with one changed detail in the invitation",
  "A lecturer offers a disputed translation of a love poem",
  "A vanished platform returns for a single midnight dance",
  "A double claims to have played the same game yesterday",
  "A human botanist offers a private tasting of otherworldly fruit",
  "Tomorrow’s dealer arrives with yesterday’s losing slip",
  "Two platform hosts compete to recruit the same performer",
  "The Conductor brings out the first ticket ever punched"
];
const ahSecrets=['The gilded ticket opens a hidden costume salon','An invisible orchestra offers one private encore','A secret society sends a wax-sealed challenge','The midnight vault reveals an unreleased toy','The station clock offers a date outside time','The founder’s mask unlocks a forgotten fantasy theatre','A ruby key opens the lounge between stations','A phantom champion offers a masterclass','An unsigned invitation grants a tour of the dream workshop','A black envelope holds the club’s first game rules'];
const ahTiers=['Common','Uncommon','Rare','Epic','Legendary'];
const ahFields=['route',...Object.keys(ahDecks),'rarity'];
const ahLabel=k=>k[0].toUpperCase()+k.slice(1);
const journeys=new Map();
function ahKey(){
 const c=context();
 return JSON.stringify([personaKey(),c?.groupId,c?.characterId,c?.getCurrentChatId?.()??c?.chatId]);
}
function journey(){
 const key=ahKey();
 if(!journeys.has(key))journeys.set(key,{recent:{},cast:[],route:null});
 return journeys.get(key);
}
function ahRemember(item){
 if(!item?.ticket||item.key!==ahKey())return;
 const j=journey(),t=item.ticket;
 if(t.route)j.route=t.route.label;
 if(t.passenger)j.cast=[t.passenger.label,...j.cast.filter(x=>x!==t.passenger.label)].slice(0,12);
}
function ahDraw(s,add,previous,only){
 const j=journey(),type=s.ahType;
 const keys=type==='full'?ahFields:type==='stop'?ahFields.slice(1):[type==='returning'?'passenger':type];
 const ticket={};
 function pick(k,deck,omit){
   const recent=j.recent[k]??=[];
   const valid=deck.filter(x=>x!==omit);
   const fresh=valid.filter(x=>!recent.includes(x));
   const pool=fresh.length?fresh:valid.length?valid:deck;
   const value=pool[add(pool.length)-1];
   j.recent[k]=[value,...recent.filter(x=>x!==value)].slice(0,Math.min(5,deck.length-1));
   return value;
 }
 if(type==='returning'&&!j.cast.length)throw Error('Insert a passenger into a draft first to start this ride’s guest list.');
 for(const k of keys){
   if(only&&k!==only){ticket[k]=previous[k];continue;}
   if(k==='rarity'){
     const n=add(100),i=[50,78,93,99,100].findIndex(limit=>n<=limit);
     ticket[k]={n,label:ahTiers[i],extra:i>2?pick('secret',ahSecrets):''};
     continue;
   }
   const deck=k==='route'?ahPools[s.ahPool]:ahDecks[k];
   const returning=k==='passenger'&&(type==='returning'||(j.cast.length>0&&add(4)===1));
   const fresh=k==='passenger'?deck.filter(x=>!j.cast.includes(x)):deck;
   const old=only?previous?.[k]?.label:null;
   const pool=returning&&!(j.cast.length===1&&j.cast[0]===old&&type!=='returning')?j.cast:fresh;
   const label=pick(k,pool,old);
   ticket[k]={n:deck.indexOf(label)+1,label,returning:pool===j.cast};
 }
 const line=ticket.route?.label??j.route;
 const parts=keys.map(k=>{
   const row=ticket[k];
   let text=ahLabel(k)+' '+(k==='rarity'?'d100 ':'#')+row.n+' · '+row.label;
   if(row.returning)text+=' (returning)';
   if(row.extra)text+=' — Secret: '+row.extra;
   if(k==='route'){
     const h=ahHooks[ahPools.all.indexOf(line)];
     if(h)text+=' — '+h;
   }
   return text;
 });
 const scope=type==='full'?'Use this ticket.':type==='stop'?'Keep the current line and score. Continue the existing route thread without repeating the opening.':'Change only this field and keep the score.';
 const msg='(OOC: Midnight Railway After Hours. '+scope+' '+parts.join('; ')+'. Combine the hooks into one scene. Toys optional. Leave my choices to me. No skill roll.)';
 return {key:ahKey(),ticket,title:'After Hours · '+ahTypes[type],detail:parts.join('\n'),msg,rolls:keys.map(k=>ticket[k].n)};
}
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
function settings() {return {theme:'ember',mode:'free',ahType:'full',ahPool:'public',sides:20,count:1,modifier:0,dc:12,inspection:'aura',railType:'roulette',table:'A stranger arrives\nAn unexpected opportunity\nA minor complication\nA useful discovery\nAn unsettling coincidence\nAn unexpected obstacle',speed:900};}
function normalize(x) { const d=settings(); if(!x||typeof x!=='object')return d; return {ahType:Object.hasOwn(ahTypes,x.ahType)?x.ahType:d.ahType,ahPool:Object.hasOwn(ahPools,x.ahPool)?x.ahPool:d.ahPool,theme:Object.hasOwn(themes,x.theme)?x.theme:d.theme,mode:Object.hasOwn(modes,x.mode)?x.mode:d.mode,sides:[4,6,8,10,12,20,40,100].includes(+x.sides)?+x.sides:20,count:int(x.count,1,10,1),modifier:int(x.modifier,-100,100,0),dc:int(x.dc,1,120,12),inspection:Object.hasOwn(inspections,x.inspection)?x.inspection:d.inspection,railType:['mystery','roulette','carriage','encounter','transfer'].includes(x.railType)?x.railType:d.railType,table:typeof x.table==='string'?x.table.slice(0,20000):d.table,speed:[0,500,900,1500].includes(+x.speed)?+x.speed:900};}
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
 if(last?.ticket&&last.key!==ahKey())reset();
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
function reset(){q('.ft-ah-redraw').hidden=true;last=null;q('.ft-number').textContent='?';q('.ft-result').textContent='Fortune awaits.';q('.ft-append').disabled=true;setStatus('');}
function readControls(){state=normalize({...state,ahType:q('#ft-ah-type').value,ahPool:q('#ft-ah-pool').value,theme:q('#ft-theme').value,mode:q('#ft-mode').value,sides:q('#ft-sides').value,count:q('#ft-count').value,modifier:q('#ft-mod').value,dc:q('#ft-dc').value,inspection:q('#ft-inspection').value,railType:q('#ft-railtype').value,table:q('#ft-table').value,speed:q('#ft-speed').value});}
function renderControls(){root.dataset.theme=state.theme;root.dataset.mode=state.mode;
 q('#ft-ah-type').value=state.ahType;
 q('#ft-ah-pool').value=state.ahPool;
 q('#ft-ah-network').hidden=state.mode!=='after'||!['full','route'].includes(state.ahType);
 q('#ft-inspection').value=state.inspection;q('#ft-theme').value=state.theme;q('#ft-mode').value=state.mode;q('#ft-sides').value=state.sides;q('#ft-count').value=state.count;q('#ft-mod').value=state.modifier;q('#ft-dc').value=state.dc;q('#ft-railtype').value=state.railType;q('#ft-table').value=state.table;q('#ft-speed').value=state.speed;q('.ft-symbol').textContent=symbols[state.theme];q('.ft-subtitle').textContent=themes[state.theme];root.querySelectorAll('[data-modes]').forEach(el=>el.hidden=!el.dataset.modes.split(' ').includes(state.mode));q('#ft-sheet-check').hidden=!sheetMode();if(sheetMode()){q('#ft-mod').parentElement.hidden=true;q('#ft-inspection').parentElement.hidden=true;}}
function makeResult(only){let s=state, rolls=[], title='', detail='', msg=''; const add=(n)=>{const v=die(n);rolls.push(v);return v;};
 if(s.mode==='after')return ahDraw(s,add,last?.ticket,only);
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
function roll(only){if(last?.ticket&&last.key!==ahKey()){reset();return;}if(typeof only!=='string')only=null;if(refreshPersona()||busy)return;readControls();let r;try{r=makeResult(only);}catch(e){setStatus(e.message);return;}reset();lock(true);const show=()=>{if(refreshPersona())return;clearInterval(flip);q('.ft-dice').classList.remove('ft-rolling');last=r;
 const redraw=q('.ft-ah-redraw');
 redraw.hidden=!r.ticket||r.rolls.length<2;
 for(const button of redraw.querySelectorAll('button'))button.hidden=!r.ticket?.[button.dataset.field];
 q('.ft-number').textContent=r.ticket?r.rolls[0]:r.rolls.join('·');q('.ft-result').scrollTop=0;q('.ft-result').textContent=r.title+'\n'+r.detail;lock(false);setStatus('Private until you choose to insert the result.');};const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:state.speed;if(!duration){show();return;}q('.ft-dice').classList.add('ft-rolling');flip=setInterval(()=>{q('.ft-number').textContent='?';},75);timer=setTimeout(show,duration);}
function append(){if(refreshPersona()||!last||busy)return;const box=document.querySelector('#send_textarea');if(!box){setStatus('Could not find the SillyTavern message composer.');return;}if(last.ticket&&last.key!==ahKey()){reset();setStatus('Chat changed. Roll a new ticket.');return;}
 ahRemember(last);const prior=box.value;box.value=prior+(prior.trim()?'\n\n':'')+last.msg;box.dispatchEvent(new Event('input',{bubbles:true}));box.dispatchEvent(new Event('change',{bubbles:true}));box.focus();box.setSelectionRange(box.value.length,box.value.length);setStatus('Added to your draft. Nothing was sent.');}
function mount(){if(document.getElementById('fortuna-root'))return;const composer=document.querySelector('#send_textarea');if(!document.body)return;root=document.createElement('div');root.id='fortuna-root';root.dataset.theme='ember';root.innerHTML=`<button type="button" class="ft-toggle" aria-label="Fortuna dice roller" title="Fortuna dice roller" aria-expanded="false" aria-controls="ft-panel"><span class="ft-symbol">☀</span> <span>Fortuna</span> <span class="ft-chevron">⌃</span></button><section id="ft-panel" hidden aria-label="Fortuna dice roller"><header class="ft-header"><span class="ft-mark">✦</span><div><strong>FORTUNA</strong><small class="ft-subtitle">Ember Manuscript</small></div><button type="button" class="ft-close" aria-label="Close Fortuna">×</button></header><div class="ft-controls"><label>Game mode<select id="ft-mode">${Object.entries(modes).map(([k,v])=>option(k,v)).join('')}</select></label><label data-modes="free">Dice<select id="ft-sides">${[4,6,8,10,12,20,40,100].map(n=>option(n,'D'+n)).join('')}</select></label><label data-modes="free">Quantity<input id="ft-count" type="number" min="1" max="10" value="1"></label><label data-modes="free skill">Modifier<input id="ft-mod" type="number" min="-100" max="100" value="0"></label><label data-modes="guesser" class="ft-wide">Inspection<select id="ft-inspection">${Object.entries(inspections).map(([id, check]) => option(id, check.label + " · " + check.stat + " " + (check.modifier >= 0 ? "+" : "") + check.modifier)).join("")}</select></label><label data-modes="skill guesser">Difficulty<input id="ft-dc" type="number" min="1" max="120" value="12"></label><label data-modes="after">Draw<select id="ft-ah-type">${Object.entries(ahTypes).map(([k,v])=>option(k,v)).join('')}</select></label><label id="ft-ah-network" class="ft-wide">Route pool<select id="ft-ah-pool">${Object.entries({public:'Midnight Railway · 40',local:'SPT local · 6',hidden:'Unlisted · 6',all:'All routes · 52'}).map(([k,v])=>option(k,v)).join('')}</select></label><label data-modes="rail"  class="ft-wide">Service<select id="ft-railtype">${Object.entries({mystery:'Mystery ticket',roulette:'Roulette ticket',carriage:'New carriage',encounter:'New encounter',transfer:'Transfer'}).map(([k,v])=>option(k,v)).join('')}</select></label><label data-modes="custom" class="ft-wide">One equally likely outcome per line<textarea id="ft-table" rows="5" maxlength="20000"></textarea></label></div><button class="ft-dice" type="button" aria-label="Roll dice">${faces}</button><div class="ft-result" aria-live="polite">Fortune awaits.</div><button class="ft-roll" type="button">Cast the dice</button><button class="ft-append" type="button" disabled>Insert result into draft</button><div class="ft-status" role="status"></div><details class="ft-options"><summary>Options &amp; presets</summary><label>Visual theme<select id="ft-theme">${Object.entries(themes).map(([k,v])=>option(k,v)).join('')}</select></label><label>Animation<select id="ft-speed"><option value="0">Off</option><option value="500">Quick</option><option value="900">Normal</option><option value="1500">Dramatic</option></select></label><div class="ft-actions"><button class="ft-export" type="button">Export preset</button><label class="ft-import-label">Import preset<input type="file" accept=".json,application/json" class="ft-import"></label></div><small>Manual selection only. No changes to Sola or your card. Rolls are private unless inserted.</small></details></section>`;
 // Mounted on body, avoiding chat layout and custom theme DOM assumptions. Dock position follows composer.
 document.body.append(root);
 const strip=document.createElement('div');
 strip.className='ft-ah-redraw';strip.hidden=true;
 strip.innerHTML='<small>Reroll one</small>'+ahFields.map(k=>'<button type="button" data-field="'+k+'">'+ahLabel(k)+'</button>').join('');
 strip.addEventListener('click',e=>{if(e.target.dataset.field && last?.ticket?.[e.target.dataset.field])roll(e.target.dataset.field);});
 q('.ft-result').after(strip);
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