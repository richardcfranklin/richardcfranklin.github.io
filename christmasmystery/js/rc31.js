/* RC3.1 implementation pass based on full V5.4 RC3 playtest notes. */
const RC31='assets/rc31/';
Object.assign(ASSETS,{
  'RC31-REGISTER':RC31+'school-register-1891.jpg',
  'RC31-SPRING':RC31+'journal-spring-1892.jpg',
  'RC31-EARLY':RC31+'journal-early-1892.jpg',
  'RC31-DEC':RC31+'journal-dec-1891.jpg',
  'RC31-AUTUMN':RC31+'journal-autumn-1891.jpg',
  'RC31-LETTER-ORIGINAL':RC31+'letter-original-memory.jpg',
  'RC31-LETTER-MYSTERIOUS':RC31+'letter-mysterious-faded.jpg',
  'RC31-HEADMISTRESS-SERIOUS':RC31+'headmistress-serious.png',
  'RC31-HEADMISTRESS-WORRIED':RC31+'headmistress-worried.png',
  'RC31-HEADMISTRESS-CONFUSED':RC31+'headmistress-confused.png',
  'RC31-HEADMISTRESS-DRY':RC31+'headmistress-dry.png',
  'RC31-HEADMISTRESS-BASE':RC31+'headmistress-base.png',
  'RC31-HEADMASTER-CONCERNED':RC31+'headmaster-concerned.png',
  'RC31-FLITWICK-CURIOUS':RC31+'flitwick-curious.png',
  'RC31-FLITWICK-CONFUSED':RC31+'flitwick-confused.png',
  'RC31-FLITWICK-SERIOUS':RC31+'flitwick-serious.png',
  'RC31-PINCE-CONFUSED':RC31+'pince-confused.png',
  'RC31-PEEVES-MISCHIEF':RC31+'peeves-mischievous.png',
  'RC31-PEEVES-SMUG':RC31+'peeves-smug.png',
  'RC31-PEEVES-CURIOUS':RC31+'peeves-curious.png',
  'RC31-KEEPER-WATCHER':RC31+'keeper-watcher.png',
  'RC31-KEEPER-BECKON':RC31+'keeper-beckoning.png',
  'RC31-KEEPER-DISTURB':RC31+'keeper-disturbance.png',
});
const rc31Img=(name,cls='',alt='')=>`<img src="${RC31+name}" class="${cls}" alt="${safe(alt)}" draggable="false">`;
const rc31Portrait=(file,who,extra='')=>rc31Img(file,`rc31Portrait ${extra}`.trim(),who);
const rc31DocImage=(asset,alt='document')=>`<div class="rc31DocVisual"><img src="${asset(asset)}" alt="${safe(alt)}"></div>`;
// ---------- Text and narrative updates ----------
SCRIPT[0][0][1]='Christmas is full of wonderful memories and traditions. Things we remember and have come to expect. But one Christmas was nearly forgotten, and this Christmas brought something unexpected.';
SCRIPT[0][2][1]='An invitation to Hogwarts for a Christmas feast. How exciting! Wait a moment…the owl has delivered a letter that doesn’t have a student. This letter seems to have forgotten whom it was meant for. What should we do with it?';
SCRIPT[1][7][1]='Especially then.';
SCRIPT[1][8][1]='Off you go, then. Hogwarts is particularly good at surprising people who think they know what to expect. Most pleasantly, I should add. Everything is safe, except for the things that might kill you.';
SCRIPT[3][1][1]='Someone invisible snuck into my classroom this afternoon and rearranged my labels. I suspect it to be a few famous Gryffendor students that you might know. I had intended to correct them myself, but since you’re here, let us see whether you can recognize an elementary mistake. Match each bottle to its contents. No tasting, smelling or spells. I would prefer that you use your brains first.';
SCRIPT[4][1][1]='You all are a much more lively…or alive, at least, than the other person I saw tonight! Much stranger than you lot. Kept wandering around the hallways, listening at doors.';
SCRIPT[7][7][1]='Minerva. Filius. May I have a word?';
SCRIPT[6][1][1]='Curious.';
AUTH['A2-01-E01-03'][1]='The warming charm is still…';
AUTH['A2-01-E01-04'][1]='I mistook the earlier disturbances for minor faults. I was wrong. We must contain whatever is spreading.';
AUTH['A2-02-E01-02'][1]='Let me see that mirror. Hm…there’s a charmed compartment on here. People put them in books all the time to hide magical text from muggles.';
AUTH['A2-02-E01-03'][1]='Hello, there are journal entries and other documents in here. They must…';
AUTH['A2-02-E01-04'][1]='PEEVES PUT THAT DOWN! Ugh. See what you can figure out from these I need to…*CRASH*. Excuse me.';
AUTH['A2-03-E02-02'][1]='The figure has gone. Mara\'s safety record mentioned memories kept away from the clock. If the clock is running again, those tools may be the only safe way to stop it.';
AUTH['A2-04-E01-03'][1]='As you touch the seal, words begin to appear on the back of the letter.';
AUTH['A2-04-E02-01'][1]='The tools are accounted for. The archive pages and recovered instructions can now be read together.';
AUTH['A2-05-E02-01'][1]='The Christmas room is returning, clearer this time.';
AUTH['A2-05-P01-CORRECT'][1]='Stop. Separate. Restore. Decide. The plan is complete.';
AUTH['A3-01-E01-01'][1]='It’s dial strangely has 13 marks instead of 12.';
AUTH['A3-01-E01-02'][1]='Protection in place! The enchantment cannot steal memories from beyond this boundary while we hold it. But the clock is still holding stolen memories within it.';
AUTH['A3-01-E02-03'][1]="That's it. Back against the winding. Slowly now.";
AUTH['A3-02-P01-09'][1]='The air changes. Somewhere above you, a song begins again. A light returns to a distant window. The memories are finding their way home.';
AUTH['A3-02-E02-01'][1]='Mara knew the difference. I remember now. She knew that memories weren’t meant to be shared, not stolen.';
AUTH['A3-02-E02-03'][1]='Now that the memories are returned, we could dismantle the clock, which would destroy the Keeper’s echo of Mara. Or, we could simply remove the enchantment that steals memories, following and honoring Mara’s updated design. That would allow the Keeper to continue watching over the clock. Or we could disconnect the clock from magic and find a new home for the Keeper—perhaps a nice portrait here at Hogwarts. All three would end the danger.';
AUTH['A2-06-E02-02'][1]='I can protect the chamber with Professor Flitwick. You know the tools and have seen the memory. I think you are in the best position to explain to its guardian what it has forgotten. We shall be with you.';
AUTH['A2-02-P01-CORRECT'][1]='Mara Vale. A student here in 1891. And the clock was her work. This is rather more significant than an unidentified mirror.';
// ---------- Inventory / letter / Act I flow ----------
letter=function(choice){
  s.letterChoice=choice;
  if(choice==='reported'){s.reported=true;item('letter','Extra invitation','Sealed envelope with no visible recipient.','Arrival');talk([SCRIPT[0][3],SCRIPT[0][4]],'welcome','BG-01')}
  else if(choice==='opened'){showLetter();talk([SCRIPT[0][5],SCRIPT[0][6],SCRIPT[0][7]],'welcome','BG-01')}
  else {item('letter','Extra invitation','Sealed envelope with no visible recipient.','Arrival');talk([L('NARRATOR','You decide to keep the extra letter safe for now. The wax seal leaves your fingertips warm for just a moment before it cools again.')],'welcome','BG-01')}
};
showLetter52=function(){
  s.letterContentsKnown=true;
  item('letter',s.letterRecipientKnown?'Extra invitation — Elspeth':'Extra invitation',s.letterRecipientKnown?letterText.replace('______','Elspeth'):letterText,'Arrival');
};
recall52=function(){
  s.letterRecipientKnown=true;evidence(15);
  if(s.inventory.letter){s.inventory.letter.name='Extra invitation — Elspeth';s.inventory.letter.desc=s.letterContentsKnown?letterText.replace('______','Elspeth'):'Sealed envelope. Recipient: Elspeth.'}
  say52(['A2-06-P01-INTRO'],'v5_identity')
};
// ---------- Visual asset swaps ----------
emblem=()=>`<div class="rc31SealPanel">${vi('effects/FX-05_SealGlow.png','sealGlow')}${rc31Img('seal-wax.jpg','rc31Seal','Wax seal')}</div>`;
envelope=()=>`<div class="letterArt rc31Envelope">${vi('props/letters/DC-LETTER-01_Envelope_Closed.png','envelope','Extra invitation envelope')}${vi('effects/FX-05_SealGlow.png','rc31SealGlow','Warm wax seal')}</div>`;
const rc31OldSpeaker=speakerArt;
speakerArt=function(who,bg){
  const line=s.stage==='dialogue'?(s.queue?.[s.line]||[]):[];
  const text=line[1]||'',id=line[2]||'';
  const has=(t)=>text.includes(t);
  if(who==='UNKNOWN FIGURE'||who==='KEEPER'){
    let img='keeper-watcher.png';
    if(has('Give it back')||has('hear her almost clearly')||has('waited so long'))img='keeper-beckoning.png';
    if(has('lose her again')||has('doing what I was left to do')||has('wound the clock'))img='keeper-disturbance.png';
    return `<div class="rc31KeeperGlow" aria-label="The Keeper">${rc31Img(img,'rc31KeeperArt','The Keeper')}</div>`;
  }
  if(who==='MCGONAGALL'){
    if(has('Especially then')||has('Headmaster!')||has('Peeves. Not the pudding.')||has('Headmaster!'))return rc31Portrait('headmistress-dry.png',who,'rc31Headmistress');
    if(has('Albus?')||has('calling to me')||id==='A3-01-E01-05')return rc31Portrait('headmistress-worried.png',who,'rc31Headmistress');
    if(has('Filius, surely'))return rc31Portrait('headmistress-confused.png',who,'rc31Headmistress');
    if(id==='A2-01-E01-02'||s.stage==='dialogue'&&s.next==='end'&&s.line===1)return rc31Portrait('headmistress-serious.png',who,'rc31Headmistress');
    return rc31Portrait('headmistress-serious.png',who,'rc31Headmistress');
  }
  if(who==='DUMBLEDORE'){
    if(text==='No.'||has('I mistook the earlier')||has('May I have a word?'))return rc31Portrait('headmaster-concerned.png',who,'rc31Headmaster');
    return rc31OldSpeaker(who,bg);
  }
  if(who==='FLITWICK'){
    if(has('Curious')||has('Wonderful'))return rc31Portrait('flitwick-curious.png',who,'rc31Flitwick');
    if(has('Good gracious')||has('warming charm is still'))return rc31Portrait('flitwick-confused.png',who,'rc31Flitwick');
    if(has('Protection in place')||has('Back against the winding')||has('Ready. Together now')||has('stopping the theft')||has('The memories are held safe'))return rc31Portrait('flitwick-serious.png',who,'rc31Flitwick');
    return rc31Portrait('flitwick-curious.png',who,'rc31Flitwick');
  }
  if(who==='PINCE'||who==='MADAM PINCE'){
    if(has('trying to remember')||has('Let me see that mirror')||has('Hello, there are journal entries'))return rc31Portrait('pince-confused.png',who,'rc31Pince');
  }
  if(who==='PEEVES'){
    if(has('Odd little creature')||has('moved on'))return rc31Portrait('peeves-curious.png',who,'rc31Peeves');
    if(has('Good work, firsties')||has('scientific experiment'))return rc31Portrait('peeves-smug.png',who,'rc31Peeves');
    return rc31Portrait('peeves-mischievous.png',who,'rc31Peeves');
  }
  return rc31OldSpeaker(who,bg);
};
// ---------- Library expansion ----------
const rc31LibraryTargets=['quill','hourglass','mirror','telescope','revealer','bow'];
[['telescope','bronze telescope'],['revealer','text revealer'],['bow','Christmas bow']].forEach(([id,name])=>{
  if(!objects.some(o=>o[0]===id))objects.push([id,name]);
});
[['telescope',.237,.390,.070,.125],['revealer',.808,.395,.062,.090],['bow',.513,.273,.055,.072]].forEach(h=>{if(!rc2Hotspots.some(x=>x[0]===h[0]))rc2Hotspots.push(h)});
libraryArt=()=>`<div class="searchboard rc2Search" aria-label="Search the illustrated Library for six enchanted objects">${rc2Hotspots.map(([id,x,y,w,h])=>{let name=(objects.find(o=>o[0]===id)||['',id])[1],target=rc31LibraryTargets.includes(id),found=s.found.includes(id),hint=target&&!found&&s.hints.library>=2;return `<button class="hotspot artHotspot rc2Hotspot ${found?'rc2Found':''} ${hint?'hinted':''}" style="left:${100*x}%;top:${100*y}%;width:${100*w}%;height:${100*h}%" data-act="object:${id}" aria-label="Inspect ${safe(name)}${found?', already found':''}" ${found?'aria-pressed="true"':''}>${found?'<span aria-hidden="true">✓</span>':''}</button>`}).join('')}</div>`;
libraryFinish=function(){
  if(!rc31LibraryTargets.every(id=>s.found.includes(id))){s.feedback='Keep searching. There are still more objects to discover.';render();save();return}
  go('mirrorEvent');
};
// ---------- Potions art ----------
const rc31OldPotionBottle=typeof potionBottle==='function'?potionBottle:null;
potionBottle=function(i,label,txt){
  if(i===0)return `<div class="bottle rc31Bottle"><div class="rc31PotionFrame rc31Frozen">${rc31Img('potion-frozen.jpg','rc31PotionArt','A bottle coated in frost')}</div><strong>${safe(label)}</strong></div>`;
  if(i===2)return `<div class="bottle rc31Bottle"><div class="rc31PotionFrame rc31Warm">${rc31Img('potion-warm.jpg','rc31PotionArt','A warm glowing bottle')}</div><strong>${safe(label)}</strong></div>`;
  return rc31OldPotionBottle?rc31OldPotionBottle(i,label,txt):`<div class="bottle"><strong>${safe(label)}</strong></div>`;
};
// ---------- Peeves special line ----------
const rc31OldPeevesPick=peevesPick;
peevesPick=function(i,j){
  const map=[[2,1,0],[1,0,2]][i][j];
  s.rapport=(s.rapport||0)+[2,1,0][map];
  clue(4);
  let q=[SCRIPT[4][0],L('PEEVES',peevesChoices[i][j][1]),SCRIPT[4][1],SCRIPT[4][3],SCRIPT[4][5],L('PEEVES','Didn’t laugh, though. Didn’t even tell me to be quiet. Just said, “That’s not her voice.” And then it moved on. Odd little creature.')];
  if(s.rapport<=0)q.push(L('PEEVES','Upset? Hmph. Suppose it did sound a bit miserable. Kept listening as though it expected someone to answer.'));
  q.push(SCRIPT[4][6]);
  talk(q,'hub','BG-04');
};
// ---------- Act II intro revision ----------
startLater=function(){
  if(s.clockPhase!=='extracting'||![1,2,3,4,5,6].every(n=>s.journal['C0'+n]))return;
  s.act1Complete=true;s.containmentActive=true;
  const shared=s.letterChoice!=='concealed'||s.disclosedLater;
  const intro=[...seq('A2-01-E01-',4),
    L('MCGONAGALL',shared?'I feel that letter you have calling to me, like the voice of a student I can’t quite remember. Keep it safe. It may hold the answer to why all of this is happening.':'I can feel a strange magic is at work here. Something close by, but I do not know what it is. Something familiar, like an old student.'),
    L('NARRATOR','The professors begin examining the castle. Some confused, others determined to discover the magic that is causing the confusion. You have a moment to review the situation together.')];
  say52(intro,'v5_triageIntro','BG-02');
};
// ---------- Records puzzle visual treatment ----------
const rc31RecordDocs=[
  {asset:'RC31-SPRING',title:'H4 · Spring 1892'},
  {asset:'assets/rc1/props/library/OBJ-LIB-03_Mirror_Ordinary.png',title:'H6 · Object catalogue'},
  {asset:'RC31-DEC',title:'H2 · December 1891'},
  {asset:'RC31-REGISTER',title:'H5 · School register'},
  {asset:'RC31-AUTUMN',title:'H1 · Autumn 1891'},
  {asset:'RC31-EARLY',title:'H3 · Early 1892'}
];
const rc31PuzzleBase=puzzle52;
function rc31RecordsBoard(){
  const id='records',p=P52[id],a=p52(id),sel=rc2Selected(id),h=s.hint52?.[id]||0,assist=s.reveal52===id,labels=rc2BoardLabels[id],r=puzzleResult52(id),placed=Array.from({length:6},(_,i)=>i).filter(i=>Number.isInteger(a[i])).length,reviewed=!!s.boardReviewedRC2?.[id];
  const cards=rc31RecordDocs.map((d,i)=>`<button class="rc31ScrapCard ${Number.isInteger(a[i])?'rc2Filed':''}" data-act="rc2card:${id}:${i}" aria-pressed="${sel===i}" ${assist?'disabled':''}><img src="${d.asset.startsWith('assets/')?d.asset:asset(d.asset)}" alt="${safe(d.title)}"><span>${safe(d.title)}</span></button>`).join('');
  const detail=sel===null?'<div class="rc2ReadPlaceholder"><span aria-hidden="true">✦</span><p>Select a paper scrap to inspect it, then file it.</p></div>':`<div class="rc31ReadPaper"><img src="${rc31RecordDocs[sel].asset.startsWith('assets/')?rc31RecordDocs[sel].asset:asset(rc31RecordDocs[sel].asset)}" alt="${safe(rc31RecordDocs[sel].title)}"><div class="rc31ReadControls">${Number.isInteger(a[sel])&&!assist?B('Return to unfiled papers','rc2unfile:records:'+sel):''}</div></div>`;
  const slots=labels.map((label,j)=>`<section class="rc2Tray ${s.boardWrongRC2?.[id]?.some(i=>a[i]===j)?'rc2TrayReview':''}"><button class="rc2Slot" data-act="rc2place:${id}:${j}" ${sel===null||assist?'disabled':''}><b>${safe(label)}</b><small>${sel===null?'Select a scrap first':'File selected scrap here'}</small></button><div class="rc2TrayCards">${Array.from({length:6},(_,i)=>i).filter(i=>a[i]===j).map(i=>`<button class="rc2MiniDoc" data-act="rc2card:${id}:${i}" aria-pressed="${sel===i}" ${assist?'disabled':''}>${safe(rc31RecordDocs[i].title.replace(/^H\d · /,''))}</button>`).join('')||'<span class="rc2Empty">Empty</span>'}</div></section>`).join('');
  const conclusions=(reviewed||assist)?`<div class="rc2Conclusions"><h3>What do the records establish?</h3>${p.rows.slice(6).map((row,n)=>`<section data-row52="${n+6}"><p>${safe(row.text)}</p><div class="evidenceOptions">${row.opts.map((t,j)=>`<button data-act="v5:select:${id}:${n+6}:${j}" aria-pressed="${a[n+6]===j}" ${assist?'disabled':''}>${safe(rc2Display(id,t))}</button>`).join('')}</div></section>`).join('')}</div>`:'';
  const action=assist?B('Continue with the evidence','v5:accept:records'):reviewed?B('Confirm conclusion','v5:check:records'):B('Check the archive','rc2review:records');
  return `<div class="panel laterPanel rc2EvidencePanel rc2ArchivePanel rc31ArchivePanel"><div class="rc2EvidenceHeader"><div><small>Library · archive desk</small><h2>The Archive of 1891</h2></div><span class="rc2Counter">${placed}/6 filed</span></div><p class="rc2Objective">Put the four dated journal scraps in chronological order. Keep the school register and the mirror catalogue in their own slots.</p><div class="rc31ArchiveRefs"><div class="rc31ArchiveSide"><h3>Reference · School register</h3><img src="${asset('RC31-REGISTER')}" alt="Mara Vale school register"></div><div class="rc31ArchiveSide"><h3>Mirror reverse</h3>${mirrorReverse()}</div></div><div class="rc2EvidenceWorkspace"><div class="rc31ScrapDeck">${cards}</div><div class="rc2ReadArea" aria-live="polite">${detail}</div><div class="rc2TrayStack rc2Timeline">${slots}</div></div>${conclusions}<div class="rc2BoardFeedback"><p id="feedback52" role="status">${safe(s.feedback52||'')}</p>${h?`<p class="rc2Hint">${safe(rc2Display(id,p.hints[Math.min(h-1,2)]))}</p>`:''}<div>${action}${!assist?B('Hint','v5:hint:records'):''}</div></div></div>`;
}
puzzle52=function(id){return id==='records'?rc31RecordsBoard():rc31PuzzleBase(id)};
// ---------- Later-stage content swaps ----------
const rc31OldFinishPuzzle52=finishPuzzle52;
finishPuzzle52=function(id,assisted=false){
  if(id==='records'){
    s.feedback52='';s.reveal52=null;let p=P52[id];s.done.includes(id)||s.done.push(id);let line=assisted&&AUTH[p.prefix+'-ASSIST']?p.prefix+'-ASSIST':p.prefix+'-CORRECT';
    evidence(8,9);s.cacheLeadKnown=true;
    say52([line,'A2-02-E02-01','A2-02-E02-02',s.rapport>=4||s.peevesFavor?'A2-02-PEE-H':s.rapport>0?'A2-02-PEE-N':'A2-02-PEE-L'],'v5_passage','BG-03');
    return;
  }
  return rc31OldFinishPuzzle52(id,assisted);
};
const rc31OldAct=act;
act=function(a){
  const [k,id,n,m]=a.split(':');
  if(s.stage==='library'&&k==='object'&&rc31LibraryTargets.includes(id)){
    s.inspectedObject=id;
    const found=s.found.includes(id);
    if(!found)s.found.push(id);
    s.feedback='You examine the '+((objects.find(o=>o[0]===id)||['',id])[1])+'.';
    render();save();return;
  }
  if(s.stage==='v5_align'&&a==='v5:echoes'){go('v5_echoes');return}
  return rc31OldAct(a);
};
// ---------- Render post-processing ----------
const rc31OldRender=render;
render=function(){
  rc31OldRender();
  const game=$('game'),scene=$('scene');
  if(!game||!scene)return;
  const line=s.stage==='dialogue'?(s.queue?.[s.line]||[]):[];
  // Special letter inspection on black background.
  if(s.stage==='dialogue'&&line[0]==='LETTER'){
    scene.style.backgroundImage='none';
    scene.style.backgroundColor='#000';
    const p=game.querySelector('.dialogue p');
    const nav=game.querySelector('.dialogue')?.innerHTML.match(/<div class="nav[\s\S]*$/)?.[0]||'';
    game.innerHTML=`<div class="panel rc31LetterScreen"><div class="rc31LetterStage"><div class="rc31LetterBlack"><img src="${asset(s.letterRecipientKnown?'RC31-LETTER-ORIGINAL':'RC31-LETTER-MYSTERIOUS')}" alt="The mysterious letter"></div><div class="dialogue"><strong>LETTER</strong><p>${p?p.innerHTML:''}</p>${nav}</div></div></div>`;
  }
  if(s.stage==='library'){
    const p=game.querySelector('.panel p');
    if(p)p.innerHTML=`Find six objects hidden in the library illustration: the <b>quill</b>, <b>hourglass</b>, <b>mirror</b>, <b>telescope</b>, <b>text revealer</b>, and <b>Christmas bow</b>. (${s.found.filter(x=>rc31LibraryTargets.includes(x)).length}/6 found)`;
  }
  if(s.stage==='potions'){
    game.querySelectorAll('.bottle p').forEach(el=>el.remove());
  }
  if(s.stage==='v5_triageIntro'){
    const b=game.querySelector('button');if(b)b.textContent='Did we remember right?';
  }
  if(s.stage==='v5_passage'){
    game.innerHTML=panel('A figure in the corridor',`<p>Peeves has already darted away, but a strange reflected figure lingers nearby.</p>${B('Approach the figure','v5:figure')}`);
  }
  if(s.stage==='v5_cacheIntro'){
    const h2=game.querySelector('h2'); if(h2)h2.textContent='Recover Mara\'s cache';
    const b=game.querySelector('button'); if(b)b.textContent='Start the retrieval charm';
  }
  if(s.stage==='v5_clock'){
    const h2=game.querySelector('h2'); if(h2)h2.textContent='The Everlasting Hour';
    const p=game.querySelector('p'); if(p)p.textContent='The memories are held safe. The process must be reversed.';
    const btns=game.querySelectorAll('button'); if(btns[0])btns[0].textContent='Turn the key backwards'; if(btns[1])btns[1].textContent='Review Mara’s instructions';
  }
  if(s.stage==='v5_align'){
    game.innerHTML=panel('Identify the original memory','<p>The original letter and the mirror agree. Proceed to the impressions.</p>'+B('Continue','v5:echoes'));
  }
  if(s.stage==='v5_choice'){
    game.querySelectorAll('.cacheCard button').forEach(b=>{if(/Consider this ending/i.test(b.textContent))b.textContent='Choose this ending'})
  }
  if(s.stage==='dialogue'&&line[2]==='A3-02-P01-09')scene.classList.add('rc31AirChange'); else scene.classList.remove('rc31AirChange');
  if(s.stage==='v5_final'){
    const talk=game.querySelector('.dialogue p');
    if(line[2]==='A3-04-CS02-01')game.insertAdjacentHTML('afterbegin',`<div class="rc31SavedSeat"><div class="rc31SavedSeatArt">${vi('backgrounds/BG-02_Ancient_Hall.webp','rc31SeatBg','A festive place setting in the Great Hall')}</div><div class="rc31SavedSeatCaption">A place has been saved at the table.</div></div>`);
  }
  // rename check button in triage when evidence is filed
  if(s.stage==='v5_triage'){
    const h3s=[...game.querySelectorAll('h3')];
    h3s.forEach(h=>{if(h.textContent.includes('What do these reports tell us?'))h.textContent='What do these reports tell us?'});
    const btns=[...game.querySelectorAll('button')];
    btns.forEach(b=>{if(b.textContent.trim()==='Check the report trays')b.textContent='Did we remember right?';});
  }
};
render();
