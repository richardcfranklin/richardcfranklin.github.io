/* RC2 creative-director refinements. Existing state machine, IDs and hotfix audio remain authoritative. */
const RC2='assets/rc2/';
Object.assign(ASSETS,{'BG-03-SEARCH':RC2+'library-search.jpg','RC2-HAT':RC2+'hat-seated.png','RC2-PEEVES':RC2+'peeves.png','RC2-MIRROR':RC2+'mirror-reverse.png'});
const rc2Img=(name,cls='',alt='')=>`<img src="${RC2+name}" class="${cls}" alt="${safe(alt)}" draggable="false">`;
const rc2Portraits={DUMBLEDORE:'dumbledore',MCGONAGALL:'mcgonagall',SNAPE:'snape',FLITWICK:'flitwick',PINCE:'pince','MADAM PINCE':'pince',PEEVES:'peeves',KEEPER:'keeper'};
const rc2Line=()=>s.stage==='dialogue'?s.queue?.[s.line]||[]:[];
const rc2Memory=()=>String(rc2Line()[2]||'').startsWith('A2-06-CS01-');
const rc2MemoryWarm=()=>rc2Memory()&&rc2Line()[2]!=='A2-06-CS01-11';
const rc2OldSpeaker=speakerArt;
speakerArt=function(who,bg){
  const line=rc2Line(), text=line[1]||'', id=line[2]||'';
  // The sisters are already in the illustration. No speaker overlay, even when the name is revealed.
  if(rc2Memory())return '';
  if(who==='SORTING HAT')return rc2Img('hat-seated.png','rc2Portrait rc2Hat','Sorting Hat resting on its stool');
  if(who==='UNKNOWN FIGURE')return `<div class="rc2Reflection" role="img" aria-label="An indistinct shade in the mirror">${vi('props/library/OBJ-LIB-03_Mirror_Ordinary.png','rc2MirrorFrame')}${rc2Img('keeper.png','rc2MirrorGhost')}</div>`;
  let name=rc2Portraits[who];
  if(!name)return rc2OldSpeaker(who,bg);
  let variant='', cls='rc2Portrait rc2-'+name;
  if(who==='MCGONAGALL'&&s.next==='end'&&s.clockPhase==='extracting'){variant='-bell-medium';cls+=' rc2ConcernMedium';}
  if(who==='DUMBLEDORE'&&id==='A3-04-CS02-04'){variant='-comic';cls+=' rc2Comic';}
  return rc2Img(name+variant+'.png',cls,who);
};
// The new opening stays behind the glass, with a single stable world-coordinate frame.
owlArt=function(perched=false){if(perched)return '';return `<div class="rc2World rc2OwlWorld" aria-label="The messenger owl approaches outside the window"><div class="rc2WindowClip"><div class="rc2OwlTrack">${[0,1,2].map(i=>rc2Img('owl-'+i+'.png','rc2OwlFrame rc2Frame'+i)).join('')}</div></div>${rc2Img('window-bars.png','rc2WindowBars')}</div>`};
// Consistent clock motif across envelope and engraved reverse.
emblem=()=>rc2Img('seal-clock.png','emblem','Wax seal: clock with twelve marks and an extra diamond');
envelope=()=>`<div class="letterArt">${rc2Img('envelope-clock.png','envelope','Extra invitation with clock seal')}</div>`;
mirrorReverse=()=>`<div class="mirrorReverse rc2Reverse">${rc2Img('mirror-reverse.png','','Clock with twelve marks and a diamond engraved on the mirror’s reverse')}</div>`;
// Library search uses a precomposed room: props are in the scene before any click; only hit targets are interactive.
const rc2Hotspots=[['quill',.572,.492,.063,.087],['hourglass',.821,.469,.035,.097],['mirror',.808,.365,.045,.100],['scroll',.307,.508,.065,.078],['ink',.460,.507,.032,.063],['book',.692,.593,.038,.071],['armillary',.066,.429,.041,.087],['specimen',.770,.475,.043,.087],['candle',.547,.045,.026,.086]];
libraryArt=()=>`<div class="searchboard rc2Search" aria-label="Search the illustrated Library for six enchanted objects">${rc2Hotspots.map(([id,x,y,w,h])=>{let name=objects.find(o=>o[0]===id)[1],target=['quill','hourglass','mirror','telescope','revealer','bow'].includes(id),found=s.found.includes(id),hint=target&&!found&&s.hints.library>=2;return `<button class="hotspot artHotspot rc2Hotspot ${found?'rc2Found':''} ${hint?'hinted':''}" style="left:${100*x}%;top:${100*y}%;width:${100*w}%;height:${100*h}%" data-act="object:${id}" aria-label="Inspect ${safe(name)}${found?', already found':''}" ${found?'aria-pressed="true"':''}>${found?'<span aria-hidden="true">✓</span>':''}</button>`}).join('')}</div>`;
const rc2InspectOriginal=inspectedArt;
inspectedArt=function(){if(s.stage==='library'&&s.inspectedObject==='mirror')return `<div class="inspection">${vi('props/library/OBJ-LIB-03_Mirror_Ordinary.png','','Tarnished mirror')}</div>`;return rc2InspectOriginal()};
// The clock already occupies the new chamber artwork; show no duplicate miniature in this room.
const rc2ClockOriginal=clockArt;clockArt=function(){return s.bg==='DC-CLOCK'?'':rc2ClockOriginal()};
// Physical evidence board: tap a report/page, inspect it, then place it in a tray or chronological slot.
// Existing P52 answer keys and validation are unchanged. This replaces the repetitive per-row question UI.
const rc2BoardIds=['triage','records'];
const rc2BoardLabels={triage:['Missing recollection','Failing festive charm','Unchanged'],records:['1 · earliest','2','3','4 · latest','School register','Object catalogue']};
const rc2ReportTitles=['Warming charm','Professor Flitwick','Castle doorway','Enchanted snowfall','Student witness','Professor McGonagall'];
// The short label identifies document type, not the correct category/chronological position.
const rc2ArchiveTitles=['A · Safety record','B · Object catalogue','C · Experiment sheet','D · School register','E · Notebook leaf','F · Experiment sheet'];
const rc2ArchiveRefs={H4:'A',H6:'B',H2:'C',H5:'D',H1:'E',H3:'F'};
const rc2Display=(id,t)=>id==='records'?String(t).replace(/H[1-6]/g,m=>rc2ArchiveRefs[m]):t;
const rc2Short=(id,i)=>id==='triage'?rc2ReportTitles[i]:rc2ArchiveTitles[i];
const rc2RecordText=(id,i)=>id==='records'?P52[id].rows[i].text.replace(/^H[1-6] · /,''):P52[id].rows[i].text;
const rc2Selected=id=>{let v=s.boardSelectedRC2?.[id];return Number.isInteger(v)&&v>=0&&v<6?v:null};
const rc2BoardBase=puzzle52;
function rc2EvidenceBoard(id){
 const p=P52[id],a=p52(id),sel=rc2Selected(id),h=s.hint52?.[id]||0,assist=s.reveal52===id,labels=rc2BoardLabels[id],r=puzzleResult52(id),placed=Array.from({length:6},(_,i)=>i).filter(i=>Number.isInteger(a[i])).length, allPlaced=placed===6, placementsValid=!r.missing.some(i=>i<6)&&!r.wrong.some(i=>i<6), reviewed=!!s.boardReviewedRC2?.[id];
 const cards=Array.from({length:6},(_,i)=>`<button class="rc2Document ${Number.isInteger(a[i])?'rc2Filed':''}" data-act="rc2card:${id}:${i}" aria-pressed="${sel===i}" ${assist?'disabled':''}><small>${id==='triage'?'Witness report':'Historical record'}</small><b>${safe(rc2Short(id,i))}</b><span>${Number.isInteger(a[i])?'Filed · '+safe(labels[a[i]]):'Inspect and place'}</span></button>`).join('');
 const slots=labels.map((label,j)=>`<section class="rc2Tray ${s.boardWrongRC2?.[id]?.some(i=>a[i]===j)?'rc2TrayReview':''}"><button class="rc2Slot" data-act="rc2place:${id}:${j}" ${sel===null||assist?'disabled':''} aria-label="Place selected document in ${safe(label)}"><b>${safe(label)}</b><small>${sel===null?'Select a document first':'Place selected document'}</small></button><div class="rc2TrayCards">${Array.from({length:6},(_,i)=>i).filter(i=>a[i]===j).map(i=>`<button class="rc2MiniDoc" data-act="rc2card:${id}:${i}" aria-pressed="${sel===i}" ${assist?'disabled':''}>${safe(rc2Short(id,i))}</button>`).join('')||'<span class="rc2Empty">Empty</span>'}</div></section>`).join('');
 const detail=sel===null?'<div class="rc2ReadPlaceholder"><span aria-hidden="true">✦</span><p>Select a document to read its contents, then choose where it belongs.</p></div>':`<div class="rc2ReadPaper"><small>${id==='triage'?'Hogwarts · witness account':'Hogwarts · historical collection'}</small><h3>${safe(rc2Short(id,sel))}</h3><p>${safe(rc2RecordText(id,sel))}</p>${Number.isInteger(a[sel])&&!assist?B('Return to unfiled papers','rc2unfile:'+id+':'+sel):''}</div>`;
 const conclusions=(reviewed||assist||allPlaced&&Object.keys(a).some(k=>+k>=6))?`<div class="rc2Conclusions"><h3>${id==='triage'?'What do these reports tell us?':'What do the records establish?'}</h3>${p.rows.slice(6).map((row,n)=>`<section data-row52="${n+6}"><p>${safe(row.text)}</p><div class="evidenceOptions">${row.opts.map((t,j)=>`<button data-act="v5:select:${id}:${n+6}:${j}" aria-pressed="${a[n+6]===j}" ${assist?'disabled':''}>${safe(rc2Display(id,t))}</button>`).join('')}</div></section>`).join('')}</div>`:'';
 // On assist, display a readable full solution alongside the filed cards; no guessing or hidden evidence.
 const assistedEvidence=assist?`<details open class="rc2AssistedEvidence"><summary>Review the complete evidence</summary>${Array.from({length:6},(_,i)=>`<p><b>${safe(labels[a[i]])}:</b> ${safe(rc2RecordText(id,i))}</p>`).join('')}</details>`:'';
 const reviewRack=`<div class="rc2ReviewRack ${id==='records'?'rc2ReviewArchive':''}">${labels.map((label,j)=>`<div class="rc2ReviewSlot"><b>${safe(label)}</b>${Array.from({length:6},(_,i)=>i).filter(i=>a[i]===j).map(i=>`<button data-act="rc2card:${id}:${i}" aria-pressed="${sel===i}">${safe(rc2Short(id,i))}</button>`).join('')}</div>`).join('')}</div>${sel!==null?`<div class="rc2ReviewDetail"><b>${safe(rc2Short(id,sel))}</b> · ${safe(rc2RecordText(id,sel))}</div>`:''}${B('Review or revise placements','rc2edit:'+id)}`;
 const action=assist?B('Continue with the evidence','v5:accept:'+id):reviewed?B('Confirm conclusion','v5:check:'+id):B(id==='triage'?'Did we remember right?':'Check the archive','rc2review:'+id);
 return `<div class="panel laterPanel rc2EvidencePanel ${id==='records'?'rc2ArchivePanel':''}"><div class="rc2EvidenceHeader"><div><small>${id==='triage'?'Great Hall · witness table':'Library · archive desk'}</small><h2>${safe(p.title)}</h2></div><span class="rc2Counter">${placed}/6 filed</span></div><p class="rc2Objective">${id==='triage'?'Read each witness report and place it in the appropriate tray. Then decide what has changed.':'Put the four dated records in chronological order; file the school register and catalogue separately.'}</p>${reviewed&&!assist?(id==='triage'?'':reviewRack):`<div class="rc2EvidenceWorkspace"><div class="rc2DocumentDeck" aria-label="Documents">${cards}</div><div class="rc2ReadArea" aria-live="polite">${detail}</div><div class="rc2TrayStack ${id==='records'?'rc2Timeline':''}" aria-label="Evidence destinations">${slots}</div></div>`}${assistedEvidence}${conclusions}<div class="rc2BoardFeedback"><p id="feedback52" role="status">${safe(s.feedback52||'')}</p>${h?`<p class="rc2Hint">${safe(rc2Display(id,p.hints[Math.min(h-1,2)]))}</p>`:''}<div>${action}${!assist?B('Hint','v5:hint:'+id):''}</div></div></div>`;
}
puzzle52=function(id){return rc2BoardIds.includes(id)?rc2EvidenceBoard(id):rc2BoardBase(id)};
// Narrative changes authorized by Creative Director feedback; preserve locked discoveries and stable IDs.
AUTH['A2-06-E02-01'][1]="The castle is safe for now. Minerva has told me what you discovered. I know the passage Mara described. It leads beneath the castle.";
AUTH['A2-02-P01-CORRECT'][1]="Mara Vale. A student here in 1891. She built the clock to preserve a happy moment with her sister. But as that memory grew clearer, other students began to forget their own Christmases. Her records show that she stopped the clock and returned what it had taken.";
AUTH['A2-02-P01-ASSIST'][1]="The register identifies Mara Vale. Her winter notes show that she made the clock to preserve a happy moment with her sister. In 1892 she discovered that the clock was taking other people's Christmas recollections, and her spring record confirms that she returned them.";
AUTH['A2-06-E02-02'][1]="Professor Flitwick and I can protect the chamber. You have worked out how the tools fit together, and you have seen the memory. Perhaps you can help its guardian remember why Mara sealed the clock. We shall be with you.";
endings52.destroy[0]='Dismantle the clock';endings52.destroy[1]='The danger ends permanently. The original magical echo and its guardian fade, but the invitation and the story you have witnessed remain.';
endings52.repair[0]='Prevent extraction';endings52.repair[1]='Remove the part of the enchantment that steals recollections. Willingly offered echoes can remain and fade naturally. The Keeper stays as guardian under faculty supervision.';
endings52.seal[0]='Seal the clock, save the memories';endings52.seal[1]='Disconnect and seal the clock. All stolen memories are already safe. The original impression lies dormant and may fade; Dumbledore gives the Keeper a new home in a portrait.';
const rc2OldRoom=startRoom;startRoom=function(id){if(id==='astronomy'&&!s.done.includes(id)){s.loc=id;s.bg=rooms[id][1];talk([SCRIPT[5][0],L('NARRATOR','Professor Sinistra has left an observation exercise for the visiting students. The enchanted chart records twelve observations in each cycle. Complete the repeating pattern to check that the instrument is working properly.')],'astronomy');return}return rc2OldRoom(id)};
// Retain the cause-and-effect teaching moment, not the old clickable cup UI. C03 is awarded on completion of dialogue.
potionFinish=function(){talk([SCRIPT[3][4],L('SNAPE','Observe the Transfer Tonic. A warming potion introduces warmth. This potion does something quite different. Watch the two cups.'),L('NARRATOR','Snape adds a drop to the cold cup. It begins to steam. At the same moment, frost forms around the rim of the warm cup.'),SCRIPT[3][6],SCRIPT[3][8],SCRIPT[3][9]],'potionsDone')};
const rc2Next=next;next=function(){if(s.stage==='dialogue'&&s.next==='potionsDone'&&s.line===s.queue.length-1)clue(3);return rc2Next()};
const rc2OldAct=act;act=function(a){
 const [k,id,n]=a.split(':');
 if(k==='transferDone'||k==='compareCups'){if(s.stage==='transfer'){potionFinish();}return}
 if(rc2BoardIds.includes(id)&&s.stage==='v5_'+id&&['rc2card','rc2place','rc2unfile','rc2review','rc2edit'].includes(k)){
   if(s.reveal52===id)return;
   s.boardSelectedRC2??={};s.boardReviewedRC2??={};s.boardWrongRC2??={};s.answers52??={};s.answers52[id]??={};let ans=s.answers52[id];
   if(k==='rc2card'){if(Number.isInteger(+n)&&+n>=0&&+n<6){s.boardSelectedRC2[id]=+n;s.feedback52='';}}
   if(k==='rc2place'){
     const i=rc2Selected(id),j=+n;if(i===null||!Number.isInteger(j)||j<0||j>=rc2BoardLabels[id].length)return;
     if(id==='records'){const other=Object.keys(ans).find(q=>+q<6&&+q!==i&&ans[q]===j);if(other!==undefined){delete ans[other];s.feedback52='The previous record in this slot has returned to the desk.'}else s.feedback52='Record placed.';}else s.feedback52='Report filed.';
     ans[i]=j;s.boardSelectedRC2[id]=null;s.boardReviewedRC2[id]=false;s.boardWrongRC2[id]=[];for(let i=6;i<P52[id].rows.length;i++)delete ans[i];
   }
   if(k==='rc2unfile'&&+n>=0&&+n<6){delete ans[+n];s.boardReviewedRC2[id]=false;s.boardWrongRC2[id]=[];for(let i=6;i<P52[id].rows.length;i++)delete ans[i];s.feedback52='Document returned to the desk.'}
   if(k==='rc2edit'){s.boardReviewedRC2[id]=false;s.boardSelectedRC2[id]=null;s.feedback52='Review the filed documents. You may change any placement.';}
   if(k==='rc2review'){
      const r=puzzleResult52(id),missing=r.missing.filter(i=>i<6),wrong=r.wrong.filter(i=>i<6);s.boardWrongRC2[id]=wrong;
      if(missing.length)s.feedback52='File all six documents before drawing a conclusion.';
      else if(wrong.length)s.feedback52=(id==='triage'?'Review the marked trays: decide whether each report describes a forgotten memory, a failing charm or something unchanged.':'Review the marked slots. Compare the dates, and distinguish the two reference records.');
      else{s.boardReviewedRC2[id]=true;s.feedback52='The evidence is in order. Draw a conclusion from it.';}
   }
   render();save();return;
 }
 if(a.startsWith('v5:check:')&&rc2BoardIds.includes(a.split(':')[2])){const z=a.split(':')[2];if(s.stage==='v5_'+z){const r=puzzleResult52(z);if(!r.ok){s.boardWrongRC2??={};s.boardWrongRC2[z]=r.wrong.filter(i=>i<6);s.feedback52=r.missing.length?'Complete the document placements and conclusions before confirming.':'Review the marked evidence and reconsider the conclusion.';render();save();return;}}}
 return rc2OldAct(a)
};
// Keep the real room art and avoid double blue overlays on the already frozen paintings.
const rc2Render=render;render=function(){
 if(s.stage==='transfer'){potionFinish();return;}
 rc2Render();let scene=$('scene'),game=$('game'),line=rc2Line();
 if(s.stage==='library')scene.style.backgroundImage=`url('${asset('BG-03-SEARCH')}')`;
 if(rc2Memory()){
    scene.style.backgroundImage=`url('${RC}memories/DC-MEM-01_SistersChristmas.png')`;
    scene.classList.toggle('cold',false);scene.classList.toggle('rc2MemoryCold',!rc2MemoryWarm());
 }else scene.classList.toggle('rc2MemoryCold',false);
 // Separate frozen images already contain their lighting. Remove redundant blue wash.
 if(!rc2Memory()&&['extracting','arrested'].includes(s.clockPhase)&&['BG-02','BG-03','BG-05','DC-CLOCK'].includes(s.bg))scene.classList.toggle('cold',false);
 if(typeof game.querySelector==='function'){
   scene.classList.toggle('rc2ClockRoom',s.bg==='DC-CLOCK');scene.classList.toggle('rc2ClockActive',s.bg==='DC-CLOCK'&&s.clockPhase==='extracting');
   if(s.stage==='dialogue'&&s.next==='mirror'&&line[0]==='NARRATOR'&&line[1]?.includes('engraved'))game.insertAdjacentHTML('afterbegin',rc2Img('mirror-reverse.png','rc2MirrorReveal','Engraved clock on mirror reverse'));
   if(s.stage==='dialogue'&&s.next==='potionsDone'&&line[1]==='The fireplace dims.')scene.classList.toggle('rc2FireDim',true);else scene.classList.toggle('rc2FireDim',false);
   if(s.stage==='dialogue'&&rc2Memory()&&line[2]==='A2-06-CS01-11')game.insertAdjacentHTML('afterbegin','<div class="rc2NameReveal"><small>The missing name returns</small><b>Elspeth</b></div>');
   if(s.stage==='v5_final')game.insertAdjacentHTML('afterbegin','<div class="rc2Confetti" aria-hidden="true">'+Array.from({length:36},(_,i)=>`<i style="--x:${(i*37+13)%100}%;--delay:${(i%9)*.13}s;--fall:${3+(i%5)*.36}s;--spin:${(i%2?1:-1)*(150+i*13)}deg;--c:${['#d4b46c','#e7d9ac','#b35a49','#709376'][i%4]}"></i>`).join('')+'</div>');
 }
};
render();
