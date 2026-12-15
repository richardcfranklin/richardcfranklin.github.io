/* RC3.2 active integration. Loaded after RC2 and GM test wrappers. */
const RC32='assets/rc31/';
const opening32='Christmas is full of wonderful memories and traditions. Things we remember and have come to expect. But one Christmas was nearly forgotten, and this Christmas brought something unexpected.';
const extra32='An invitation to Hogwarts for a Christmas feast. How exciting! Wait a moment…the owl has delivered a letter that doesn’t have a student. This letter seems to have forgotten whom it was meant for. What should we do with it?';
const old32=new Map();function update32(a,text,who){if(!a)throw Error('RC3.2 missing dialogue entry');old32.set(a[1],[who||a[0],text,a[2]]);a[1]=text;if(who)a[0]=who;}
update32(SCRIPT[0][0],opening32);update32(SCRIPT[0][2],extra32);
update32(SCRIPT[1][8],SCRIPT[1][8][1]+' Everything is safe, except for the things that might kill you.');
update32(SCRIPT[3][1], 'Someone invisible snuck into my classroom this afternoon and rearranged my labels. I suspect it to be a few famous Gryffendor students that you might know. I had intended to correct them myself, but since you’re here, let us see whether you can recognize an elementary mistake. Match each bottle to its contents. No tasting, smelling or spells. I would prefer that you use your brains first.');
update32(SCRIPT[4][1],'You all are a much more lively…or alive, at least, than the other person I saw tonight! Much stranger than you lot. Kept wandering around the hallways, listening at doors.');
update32(SCRIPT[7][7],'Minerva. Filius. May I have a word?');
const shared32='I feel that letter you have calling to me, like the voice of a student I can’t quite remember. Keep it safe. It may hold the answer to why all of this is happening.';
const private32='I can feel a strange magic is at work here. Something close by, but I do not know what it is. Something familiar, like an old student.';
for(const id of ['A2-01-LR','A2-01-LC1'])update32(AUTH[id],shared32,'MCGONAGALL');
for(const id of ['A2-01-LO','A2-01-LC2'])update32(AUTH[id],private32,'MCGONAGALL');
AUTH['RC32-REVIEW']=['NARRATOR','The professors begin examining the castle. Some confused, others determined to discover the magic that is causing the confusion. You have a moment to review the situation together.','RC32-REVIEW'];
update32(AUTH['A2-02-E01-07'],'Let me see that mirror. Hm…there’s a charmed compartment on here. People put them in books all the time to hide magical text from muggles.');
AUTH['RC32-PINCE-2']=['PINCE','Hello, there are journal entries and other documents in here. They must…','RC32-PINCE-2'];
AUTH['RC32-PINCE-3']=['PINCE','PEEVES PUT THAT DOWN! Ugh. See what you can figure out from these I need to…*CRASH*. Excuse me.','RC32-PINCE-3'];
update32(AUTH['A2-02-E02-01'],AUTH['A2-02-E02-01'][1],'PINCE');
update32(AUTH['A2-03-E02-02'],AUTH['A2-03-E02-02'][1].replace('tools kept away','memories kept away'));
update32(AUTH['A2-04-E01-03'],'As you touch the seal, words begin to appear on the back of the letter.');
update32(AUTH['A2-04-FIND-K'],AUTH['A2-04-FIND-K'][1].replace('turned back to arrest the extraction','turned back to lock the extraction process and prevent any further memories from being extracted'));
update32(AUTH['A3-01-E01-01'],'The passage descends beneath the familiar stonework of Hogwarts. The ticking grows louder. At its end stands an extraordinary clock. Its dial strangely has 13 marks instead of 12.');
update32(AUTH['A3-01-E01-02'],'We have put protections in place! The enchantment cannot steal memories from beyond this boundary while we hold it. But the clock is still holding stolen memories within it.');
update32(AUTH['A3-01-E02-02'],AUTH['A3-01-E02-02'][1],'FLITWICK');
update32(AUTH['A3-01-E02-03'],'That’s it. Back against the winding. Slowly now.','DUMBLEDORE');
update32(AUTH['A3-02-E01-01'],AUTH['A3-02-E01-01'][1].replace(' The journal plan is open at Separate.',''));
update32(AUTH['A3-02-P01-01'],'Identify the original memory before returning the others.');
update32(AUTH['A3-02-E02-01'],'Mara knew the difference. I remember now. She knew that memories were meant to be shared, not stolen.');
update32(AUTH['A3-02-E02-03'],'Now that the memories are returned, we could dismantle the clock, which would destroy the Keeper’s echo of Mara. Or, we could simply remove the enchantment that steals memories, following and honoring Mara’s updated design. That would allow the Keeper to continue watching over the clock. Or we could disconnect the clock from magic and find a new home for the Keeper—perhaps a nice portrait here at Hogwarts. All three would end the danger.');
// Migrate previously saved dialogue queues without resetting progress.
function refresh32(){if(!Array.isArray(s.queue))return;s.queue=s.queue.map(a=>{if(!Array.isArray(a))return a;if(a[2]&&AUTH[a[2]])return AUTH[a[2]].slice();return old32.has(a[1])?old32.get(a[1]).filter(x=>x!==undefined):a});}
const restore32=startLater;startLater=function(){if(s.clockPhase!=='extracting'||![1,2,3,4,5,6].every(n=>s.journal['C0'+n]))return;s.act1Complete=true;s.containmentActive=true;const branch=s.letterChoice==='reported'?'A2-01-LR':s.letterDisclosed?'A2-01-LC1':s.letterChoice==='concealed'?'A2-01-LC':'A2-01-LO';say52([...seq('A2-01-E01-',4),branch,...(branch==='A2-01-LC'?[]:['RC32-REVIEW'])],branch==='A2-01-LC'?'v5_disclose':'v5_triageIntro','BG-02')};
for(const [id,name,desc,x,y,w,h] of [['telescope','Telescope','A small telescope beside the window.',.25,.435,.049,.115],['revealer','Secret text revealer','A box of magical text revealer.',.955,.485,.045,.083],['bow','Christmas bow','A festive ribbon above the desk.',.56,.235,.066,.075]]){objects.push([id,name,0,0,desc,'']);rc2Hotspots.push([id,x,y,w,h]);}
const img32=(file,cls='',alt='')=>`<img src="${RC32+file}" class="${cls}" alt="${safe(alt)}">`;
const oldSpeaker32=speakerArt;speakerArt=function(who,bg){if(rc2Memory())return '';let [_,t='',id='']=rc2Line(),f='';
if(who==='MCGONAGALL')f=/Especially then|Headmaster!/.test(t)?'headmistress-dry.png':/Albus\?|calling to me/.test(t)?'headmistress-worried.png':/Filius, surely|strange magic/.test(t)?'headmistress-confused.png':'headmistress-serious.png';
if(who==='DUMBLEDORE'&&(/^No\.$|I mistook the earlier|May I have a word/.test(t)||id==='A3-01-E02-03'))f=id==='A3-01-E02-03'?'headmaster-serious.png':'headmaster-concerned.png';
if(who==='FLITWICK')f=/Good gracious|warming charm is still/.test(t)?'flitwick-confused.png':/Stopping the theft|protections in place/.test(t)?'flitwick-serious.png':'flitwick-curious.png';
if(who==='PINCE'||who==='MADAM PINCE'){if(/trying to remember|Let me see that mirror|journal entries/.test(t))f='pince-confused.png'}
if(who==='PEEVES')f=/other person|Odd little creature|voice/.test(t)?'peeves-curious.png':'peeves-mischievous.png';
if(who==='KEEPER'||who==='UNKNOWN FIGURE')f=/lose her|difference/.test(t)?'keeper-disturbance.png':/Give it back|waited so long/.test(t)?'keeper-beckoning.png':'keeper-watcher.png';
return f?img32(f,'rc2Portrait rc32Portrait',who):oldSpeaker32(who,bg)};
emblem=()=>img32('seal-wax-full.png','emblem','Wax seal');
envelope=()=>`<div class="letterArt">${img32('extra-envelope.png','envelope','Extra invitation')}</div>`;
const bottle32=potionBottle;potionBottle=function(i){return i===0||i===2?`<div class="potionArt">${img32(i===0?'potion-frozen-full.png':'potion-warm-full.png','rc32Potion',i===0?'Bottle coated in frost':'Warm glowing bottle')}</div>`:bottle32(i)};
const docs32=['journal-spring-1892.jpg',null,'journal-dec-1891.jpg','school-register-1891.jpg','journal-autumn-1891.jpg','journal-early-1892.jpg'];
const board32=puzzle52;puzzle52=function(id){let h=board32(id);if(id!=='records')return h;h=h.replace(/(<button class="rc2Document[^>]*data-act="rc2card:records:(\d)"[^>]*>)/g,(_m,start,i)=>start+(docs32[i]?img32(docs32[i],'rc32ArchiveImg','Historical document'):''));let sel=rc2Selected('records');if(sel!==null&&docs32[sel])h=h.replace(/(<div class="rc2ReadArea"[^>]*>)/,'$1'+img32(docs32[sel],'rc32ReadImg','Selected journal page'));return h.replace('<div class="rc2EvidenceWorkspace">','<div class="rc32Refs">'+img32('school-register-1891.jpg','','School register')+rc2Img('mirror-reverse.png','','Mirror reverse')+'</div><div class="rc2EvidenceWorkspace">')};
const go32=go;go=function(stage){go32(stage);if(stage==='v5_passage'&&s.stage==='v5_passage')act('v5:figure')};
const render32=render;render=function(){refresh32();render32();const line=rc2Line(),g=$('game'),scene=$('scene');if(s.stage==='dialogue'&&line[0]==='LETTER'){g.innerHTML=`<div class="rc32Letter">${img32(s.letterRecipientKnown?'letter-original-memory.jpg':'letter-mysterious-faded.jpg','','Mara’s letter')}${dialogueNav()}</div>`}if(s.stage==='v5_keeper')g.innerHTML=g.innerHTML.replace(/<img[^>]*OBJ-LIB-03_Mirror_Fading[^>]*>/,img32('keeper-watcher.png','laterIllustration','Unfamiliar figure'));if(s.stage==='v5_name')g.innerHTML=g.innerHTML.replace(envelope(),img32('letter-original-memory.jpg','laterIllustration','Restored letter'));scene.classList.toggle('rc32Air',line[2]==='A3-02-P01-09');if(line[2]==='A3-04-CS02-01'){scene.style.backgroundImage=`url('${RC32}saved-seat-full.webp')`;if(typeof g.insertAdjacentHTML==='function')g.insertAdjacentHTML('afterbegin',`<div class="rc32Seat" style="background-image:url('${RC32}saved-seat-full.webp')"></div>`)}if(s.stage==='v5_cache')g.innerHTML=g.innerHTML.replace(envelope(),emblem());};
if(s.stage==='v5_align'&&s.clockPhase==='arrested'){s.anchorPlaced=true;s.mirrorAligned=true;s.stage='v5_echoes'}
refresh32();render();

if(typeof document.createElement==='function'){const badge=document.createElement('span');badge.className='rc32Build';badge.textContent='RC3.2';document.body.appendChild(badge)}
