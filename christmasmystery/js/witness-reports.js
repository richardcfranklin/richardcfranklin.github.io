/* RC4 Integration 03 — v0.4 Christmas Catastrophe (A2-01-P01). */
const WitnessRC4 = (() => {
    const art = {hall:'assets/props/witness/hall.webp',feather:'assets/props/witness/feather.webp',mcgonagall:'assets/props/witness/mcgonagall.webp',flitwick:'assets/props/witness/flitwick.webp'};
const DATA = [
{id:'festive',name:'Festive decorations',x:53,y:54.5,icon:'❄',action:'Examine the enchanted snow',intro:'The wreaths and garlands are still hanging. Snow drifts down toward the supper tables.',result:'The enchanted snow no longer vanishes before touching the plates. The seasonal warming charm is intact, but the Hall grows cold.',art:'snow'},
{id:'magic',name:'Test a charm',x:12,y:80,img:'feather',action:'Cast Wingardium Leviosa',intro:'A feather rests on the table. Try the ordinary levitation charm you learned earlier.',result:'The feather rises and remains suspended. Ordinary levitation magic still works.',art:'feather'},
{id:'flitwick',name:'Professor Flitwick',x:34,y:66,img:'flitwick',prof:true,action:'Ask about the Christmas carol',intro:'Flitwick studies the decorations, looking puzzled.',result:'“I remember how to conduct a choir perfectly well. But the Christmas carol we sing every year? I cannot recall it.”',art:'flitwick'},
{id:'mcgonagall',name:'Professor McGonagall',x:72,y:48,img:'mcgonagall',prof:true,action:'Ask about the Sorting',intro:'McGonagall is keeping the students together while the faculty secure the castle.',result:'“I remember your arrival, the Sorting and every instruction I gave you. Stay together, please.”',art:'mcgonagall'},
{id:'programme',name:'Christmas programme',x:77.5,y:82.5,icon:'▤',action:'Read the printed programme',intro:'A printed Christmas supper programme lies on the table.',result:'The printed carol lyrics are still legible. The paper and ink have not vanished or changed.',art:'programme'},
{id:'gift',name:'Christmas gift',x:90.5,y:77.5,icon:'🎁',action:'Ask the gift’s owner',intro:'A student holds a wrapped present addressed to a friend.',result:'“Of course I know my friend. But I cannot remember choosing this Christmas present for them.” The gift itself is still intact.',art:'gift'}];
const theories = ['All magic and memories are disappearing.','The castle’s past has been rewritten.','Particular Christmas recollections are being lost, and festive charms are failing alongside them.','Several unrelated enchantments have gone wrong.'];
const feedback = ['But your levitation charm worked, and McGonagall remembers the Sorting.','The printed programme and gift are still intact.','', 'Consider what the affected recollections and enchantments have in common.'];
    const ids=DATA.map(d=>d.id);
    const regions={festive:[24,10,'Festive decorations'],magic:[19,16,'Feather'],flitwick:[17,37,'Professor Flitwick'],mcgonagall:[17,37,'Professor McGonagall'],programme:[16.5,13,'Carol programme'],gift:[13,15,'Christmas gift']};
    const hints=['Investigate something that is not associated with Christmas.','Compare what people still remember with what they have forgotten.','The affected memories and enchantments have one thing in common: Christmas.'];
    const fresh=()=>({version:1,found:[],hint:0,completed:false,assisted:false,view:'hall',selected:null,reply:''});
    function state(){
        if(!s.witnessReports || s.witnessReports.version!==1) s.witnessReports=fresh();
        const p=s.witnessReports;
        p.found=ids.filter(id=>Array.isArray(p.found)&&p.found.includes(id));
        p.hint=Math.max(0,Math.min(3,Number.isInteger(p.hint)?p.hint:0));
        p.completed=!!p.completed&&p.found.length===6;
        p.assisted=!!p.assisted;
        if(!['hall','inspect','journal','hint','report','assist','complete'].includes(p.view))p.view='hall';
        if(p.view==='inspect'&&!ids.includes(p.selected))p.view='hall';
        if(p.view==='report'&&p.found.length!==6)p.view='hall';
        if(p.view==='complete'&&!p.completed)p.view='hall';
        if(p.completed)p.view='complete';
        return p;
    }
    function detail(id,extra=''){
        const [size,pos]={festive:['240%','53% 65%'],magic:['310%','3% 100%'],programme:['345%','88% 100%'],gift:['390%','100% 90%']}[id];
        return '<div class="wrIllustration wrDetail" style="background-image:url('+art.hall+');background-size:'+size+';background-position:'+pos+'">'+extra+'</div>';
    }
    function illustration(d,done){
        if(d.id==='festive')return detail('festive',done?'<span class="wrSnow" style="left:25%">❄</span><span class="wrSnow" style="left:70%;animation-delay:.4s">❄</span><span class="wrCaption">Snow settles on the plates</span>':'');
        if(d.id==='magic')return done?'<div class="wrIllustration"><img class="wrFloat" src="'+art.feather+'" alt="The feather levitates"></div>':detail('magic');
        if(d.prof)return '<div class="wrIllustration"><img src="'+art[d.img]+'" alt="'+safe(d.name)+'"></div>';
        if(d.id==='programme')return detail('programme')+'<div class="wrProgramme"><b>Christmas Supper</b> · The First Noel<br><i>The first Noel the angel did say…</i></div>';
        return detail('gift');
    }
    function evidenceList(list){return '<div class="wrEvidence">'+DATA.filter(d=>list.includes(d.id)).map(d=>'<article><b>'+safe(d.name)+'</b><p>'+safe(d.result)+'</p></article>').join('')+'</div>'+(list.length?'':'<p>No observations yet.</p>');}
    const button=(label,action,disabled=false)=>'<button data-act="witness:'+action+'"'+(disabled?' disabled':'')+'>'+safe(label)+'</button>';
    function dialog(p){
        let title='',body='',actions='';
        switch(p.view){
            case 'inspect': {
                const d=DATA.find(d=>d.id===p.selected),done=p.found.includes(d.id);
                title=d.name;body=illustration(d,done)+'<p>'+safe(done?d.result:d.intro)+'</p>'+(done?'<p class="wrSuccess">✓ Observation recorded</p>':'');
                actions=(done?'':button(d.action,'observe:'+d.id))+button('Return to Hall','close');break;
            }
            case 'journal':title='Evidence journal';body=evidenceList(p.found);actions=(p.found.length===6?button('Report to McGonagall','report'):'')+button('Return to Hall','close');break;
            case 'hint':title='Investigation hint '+p.hint;body='<p>'+safe(hints[Math.max(0,p.hint-1)])+'</p>';actions=button('Return to Hall','close');break;
            case 'report':title='Professor McGonagall';body='<p>“Well? You have examined what is happening. What do you make of it?”</p><div class="wrChoices">'+theories.map((t,i)=>button(t,'theory:'+i)).join('')+'</div><p role="status">'+safe(p.reply)+'</p>';actions=button('Review evidence','journal')+button('Return to Hall','close');break;
            case 'assist':title='GM-assisted investigation';body='<p>Review these observations with the players before advancing.</p>'+evidenceList(ids);actions=button('Confirm findings and conclusion','assistConfirm')+button('Cancel','close');break;
            case 'complete':title='The evidence fits';body='<p>“Christmas itself. Yes… that would account for a great deal. But what could possibly take a memory?”</p><div class="wrClue"><strong class="wrSuccess">C07 · Missing Christmas recollections</strong><p>'+safe(CLUE52.C07)+'</p></div>';actions=button('Continue the adventure','continue');break;
            default:return '';
        }
        return '<div class="wrModal"><section class="wrDialog" role="dialog" aria-modal="true" aria-labelledby="wrTitle"><h2 id="wrTitle">'+safe(title)+'</h2>'+body+'<div class="wrToolbar">'+actions+'</div></section></div>';
    }
    function markup(){
        const p=state(),open=p.view!=='hall';
        const markers=DATA.map(d=>{const [w,h,label]=regions[d.id],found=p.found.includes(d.id);return '<button class="wrSpot '+(d.prof?'wrProf':'wrProp')+' wr-'+d.id+(found?' wrFound':'')+'" data-act="witness:inspect:'+d.id+'" style="left:'+d.x+'%;top:'+d.y+'%;width:'+w+'%;height:'+h+'%" aria-label="'+safe(d.name+(found?', investigated':''))+'">'+(d.prof?'<img src="'+art[d.img]+'" alt="" draggable="false">':'')+'<span class="wrTag">'+(found?'✓ ':'')+safe(label)+'</span></button>';}).join('');
        return '<section id="witnessReports"><div class="wrMain"'+(open?' inert aria-hidden="true"':'')+'><div class="wrHeader"><h2>The Christmas Catastrophe</h2><b aria-live="polite">'+p.found.length+' / 6 investigated</b></div><p>Stay together in the Great Hall. Examine what has changed — and what has not.</p><div class="wrHall" style="background-image:url('+art.hall+')" aria-label="Frozen Great Hall with six investigation locations">'+markers+'</div><div class="wrSmallMap" aria-label="Investigation locations">'+DATA.map(d=>button((p.found.includes(d.id)?'✓ ':'')+d.name,'inspect:'+d.id)).join('')+'</div><div class="wrToolbar">'+button('Report to Professor McGonagall','report',p.found.length!==6)+button('Evidence journal','journal')+button('Hint','hint')+'</div><p role="status">'+(p.found.length===6?'All observations collected. Report your theory to McGonagall.':'')+'</p></div>'+dialog(p)+'</section>';
    }
    let lastTrigger=null;
    function focusDialog(previousView,p){
        if(!document.querySelector)return;
        if(p.view==='hall'){if(lastTrigger)document.querySelector('#witnessReports [data-act="'+lastTrigger+'"]')?.focus();lastTrigger=null;return;}
        const modal=document.querySelector('.wrDialog');
        if(previousView!==p.view||!modal?.contains(document.activeElement))modal?.querySelector('button:not(:disabled)')?.focus();
    }
    function handle(a){
        const p=state(),prev=p.view,[,k,id]=a.split(':');
        if(a==='v5:assist'){p.view='assist';$('gmPanel').hidden=true;}
        else if(k==='reset'){if(p.completed)return;s.witnessReports=fresh();$('gmPanel').hidden=true;}
        else if(p.completed){if(k==='continue'&&p.view==='complete'){finishPuzzle52('triage',p.assisted);return;}else return;}
        else if(k==='inspect'&&ids.includes(id)&&p.view==='hall'){p.selected=id;p.view='inspect';lastTrigger=a;}
        else if(k==='observe'&&p.view==='inspect'&&p.selected===id&&ids.includes(id)){if(!p.found.includes(id))p.found.push(id);}
        else if(k==='close'){p.view='hall';p.selected=null;p.reply='';}
        else if(k==='journal'){if(prev==='hall')lastTrigger=a;p.view='journal';}
        else if(k==='hint'){if(prev==='hall')lastTrigger=a;p.hint=Math.min(3,p.hint+1);p.view='hint';}
        else if(k==='report'&&p.found.length===6){if(prev==='hall')lastTrigger=a;p.view='report';p.reply='';}
        else if(k==='theory'&&p.view==='report'&&p.found.length===6&&/^[0-3]$/.test(id)){if(id==='2'){p.completed=true;p.view='complete';}else p.reply='“'+feedback[+id]+'”';}
        else if(k==='assistConfirm'&&p.view==='assist'){p.found=[...ids];p.assisted=true;p.completed=true;p.view='complete';}
        else return;
        render();save();focusDialog(prev,state());
    }
    document.addEventListener('keydown',e=>{
        if(s.stage!=='v5_triage'||!document.querySelector)return;
        const dialog=document.querySelector('.wrDialog');if(!dialog||!$('gmPanel').hidden||!$('ledger').hidden)return;
        if(e.key==='Escape'&&!state().completed){e.preventDefault();handle('witness:close');}
        if(e.key==='Tab'){const buttons=[...dialog.querySelectorAll('button:not(:disabled)')];if(!buttons.length)return;if(e.shiftKey&&(document.activeElement===buttons[0]||!dialog.contains(document.activeElement))){e.preventDefault();buttons.at(-1).focus();}else if(!e.shiftKey&&(document.activeElement===buttons.at(-1)||!dialog.contains(document.activeElement))){e.preventDefault();buttons[0].focus();}}
    });
    return {markup,handle,DATA,art,theories};
})();
