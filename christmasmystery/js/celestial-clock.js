/* RC4 / A1-06-P01. Approved v0.3 mechanics, local art and adventure-owned state. */
const ClockRC4 = (() => {
    const START = [3,2,4], NAMES = ['Sun','Moon','Star'];
    const mod = n => ((n % 8)+8)%8;
    const step = (p,i) => p.map((v,j)=>mod(v+(j===i?2:j===(i+1)%3?1:0)));
    const solved = p => p.every(v=>v===0);
    function shortest(p) {
        const q=[{p,path:[]}], seen=new Set([p.join()]);
        for(let k=0;k<q.length;k++){
            const {p,path}=q[k]; if(solved(p)) return path;
            for(let i=0;i<3;i++){const n=step(p,i);if(!seen.has(n.join())){seen.add(n.join());q.push({p:n,path:[...path,i]});}}
        }
        return null;
    }
    const fresh=()=>({version:1,positions:[...START],angles:START.map(x=>x*45),history:[],hintLevel:0,phase:'playing',assisted:false,sound:false});
    const valid=p=>Array.isArray(p)&&p.length===3&&p.every(v=>Number.isInteger(v)&&v>=0&&v<8);
    const angle=(p,a)=>valid(p)&&Array.isArray(a)&&a.length===3&&a.every((v,i)=>Number.isSafeInteger(v)&&mod(v/45)===p[i])?[...a]:p.map(v=>v*45);
    function normalize(v){
        if(!v||v.version!==1||!valid(v.positions)) return fresh();
        return {...fresh(),positions:[...v.positions],angles:angle(v.positions,v.angles),
            history:Array.isArray(v.history)?v.history.filter(h=>h&&valid(h.p)).map(h=>({p:[...h.p],a:angle(h.p,h.a)})):[],
            hintLevel:Math.max(0,Math.min(3,Number.isInteger(v.hintLevel)?v.hintLevel:0)),
            phase:solved(v.positions)?(v.phase==='solved'?'solved':'revealing'):'playing',
            assisted:!!v.assisted,sound:!!v.sound};
    }
    let owner=null, busy=false, last=-1, lamps=0, jobs=[], feedback='', reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    const active=()=>s.stage==='astronomy'||s.stage==='starReveal';
    const el=id=>document.getElementById('cc-'+id);
    const view=()=>typeof document.querySelector==='function'&&document.querySelector('#celestialClock');
    const state=()=>s.celestialClock;
    function cancel(){jobs.forEach(clearTimeout);jobs=[];busy=false;last=-1;lamps=0;owner=null;}
    function schedule(fn,ms){const v=owner,k=KEY;jobs.push(setTimeout(()=>{if(owner===v&&state()===v&&KEY===k&&active())fn();},ms));}
    function grant(){
        if(!s.journal.C05) clue(5);
        if(!s.done.includes('A1-06-P01')) s.done.push('A1-06-P01');
        save();
    }
    function ensure(){
        if(!state()){
            s.celestialClock=fresh();
            // RC3.2 saved after solving the old exercise, before/at the old reveal.
            if(s.stage==='starReveal'||s.journal.C05){
                Object.assign(state(),{positions:[0,0,0],angles:[0,0,0],phase:s.journal.C05?'solved':'revealing'});
            }
        }
        if(state().phase==='solved') grant();
        return state();
    }
    function tone(freq=175,d=.075,volume=.035){
        if(!state()?.sound)return;
        try{unlockBellAudio();if(!bellContext||bellContext.state!=='running')return;
            const osc=bellContext.createOscillator(),g=bellContext.createGain(),t=bellContext.currentTime;
            osc.type='triangle';osc.frequency.value=freq;g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);osc.connect(g);g.connect(bellContext.destination);osc.start();osc.stop(t+d);
        }catch(e){}
    }
    const hints=[
        'Watch the second celestial body each time you turn a ring.',
        'Each selected ring moves two spaces (90°). The next ring moves one space (45°). Both move clockwise: Sun → Moon → Star → Sun.',
        'From the starting arrangement, turn Sun twice, Moon twice and Star once, in any order. If you have already moved the rings, you may reset or use the next suggested move below.'
    ];
    function paint(instant=false){
        const root=view();if(!root)return;
        const v=state(),done=v.phase==='solved',revealing=v.phase==='revealing',locked=done||!!s.journal.C05;
        if(instant)root.classList.add('no-motion');
        root.classList.toggle('no-motion',instant||reduced);
        for(let i=0;i<3;i++){
            el('ring'+i).style.transform='rotate('+v.angles[i]+'deg)';
            const b=el('control'+i),aligned=v.positions[i]===0&&!busy;
            b.classList.toggle('aligned',aligned);el('align'+i).classList.toggle('on',aligned);
            b.classList.toggle('moving',busy&&last===i);b.classList.toggle('connected',busy&&last>=0&&(last+1)%3===i);
            b.disabled=busy||v.phase!=='playing'||locked;
            b.setAttribute('aria-label','Turn '+NAMES[i]+' ring clockwise'+(aligned?', aligned':''));
        }
        if(instant){void root.offsetWidth;root.classList.toggle('no-motion',reduced);}
        el('alignmentStatus').innerHTML='<strong>'+v.positions.filter(p=>p===0).length+' / 3</strong> aligned';
        el('board').setAttribute('aria-label','Celestial clock. '+NAMES.map((n,i)=>n+': '+(v.positions[i]===0?'aligned at XII':v.positions[i]*45+' degrees clockwise from XII')).join('. '));
        el('dots').classList.toggle('active',revealing||done);
        [...el('dots').children].forEach((l,i)=>l.classList.toggle('lit',done||i<lamps));
        el('xiii').classList.toggle('revealed',done);el('xiii').setAttribute('aria-hidden',String(!done));
        el('revelation').hidden=!done;el('continue').hidden=!done;
        el('map').disabled=busy||revealing;el('undo').disabled=busy||locked||revealing||!v.history.length;
        el('reset').disabled=busy||locked||revealing;el('hint').disabled=busy||locked||revealing||v.hintLevel>=3;
        el('sound').textContent='Sound: '+(v.sound?'on':'off');el('sound').setAttribute('aria-pressed',String(v.sound));
        el('feedback').textContent=feedback||(done?'A thirteenth observation appears above XII.':revealing?'The celestial bodies align. The instrument awakens…':'Select a winding control and observe the movement.');
        const hint=el('hints');hint.hidden=!v.hintLevel||v.phase!=='playing';
        hint.innerHTML=hints.slice(0,v.hintLevel).map((t,i)=>'<p><strong>Hint '+(i+1)+': </strong>'+safe(t)+'</p>').join('');
        if(v.hintLevel===3&&v.phase==='playing'&&!solved(v.positions))hint.innerHTML+='<p>Suggested next move: turn the '+NAMES[shortest(v.positions)[0]]+' ring.</p>';
        el('hint').textContent=v.hintLevel===0?'Request a hint':v.hintLevel===3?'All hints shown':'Next hint ('+v.hintLevel+'/3)';
        // Preserve the exact existing narration, as an in-scene caption instead of interrupting the animated discovery.
        el('narration').hidden=!(revealing||done);el('narration').textContent=SCRIPT[5][1][1];
        if(el('specialty'))el('specialty').disabled=busy||locked||revealing;
    }
    function finish(){
        const v=state();if(v.phase!=='revealing')return;
        jobs=[];v.phase='solved';lamps=12;feedback='A thirteenth observation appears above XII.';paint();grant();tone(330,.85,.05);
        if(typeof window.dispatchEvent==='function'&&typeof CustomEvent==='function')window.dispatchEvent(new CustomEvent('celestial-clock:complete',{detail:{sceneId:'A1-06',puzzleId:'A1-06-P01',clueId:'C05',assisted:v.assisted,turns:v.history.length,state:getState()}}));
        if(view() && document.getElementById('gmPanel').hidden)el('continue').focus();
    }
    function reveal(){
        const v=state();if(!solved(v.positions)||v.phase==='solved')return;
        v.phase='revealing';busy=false;last=-1;lamps=0;feedback='The celestial bodies align. The instrument awakens…';save();paint();speech(SCRIPT[5][1][1],SCRIPT[5][1][0]);
        // Reduced motion removes rotation/fades; the twelve sequential lamps and hesitation remain.
        for(let i=0;i<12;i++)schedule(()=>{lamps=i+1;paint();tone(225+i*4,.13,.018);},i*150);
        schedule(()=>{feedback='The instrument hesitates…';paint();},1900);schedule(finish,2900);
    }
    function sync(){
        if(!active()){cancel();feedback='';return;}
        const v=ensure();
        if(owner!==v){cancel();owner=v;feedback='';}
        paint(true);save();
        if(solved(v.positions)&&v.phase!=='solved'&&!busy&&!jobs.length)reveal();
    }
    function turn(i){
        if(!active()||!Number.isInteger(i)||i<0||i>2)return false;
        const v=ensure();if(busy||v.phase!=='playing'||s.journal.C05)return false;
        v.history.push({p:[...v.positions],a:[...v.angles]});v.positions=step(v.positions,i);
        v.angles=v.angles.map((a,j)=>a+(j===i?90:j===(i+1)%3?45:0));busy=true;last=i;
        feedback=NAMES[i]+' and '+NAMES[(i+1)%3]+' rotate clockwise.';save();paint();tone();
        schedule(()=>{jobs=[];busy=false;last=-1;paint();if(solved(v.positions))reveal();},reduced?0:500);return true;
    }
    function reset(){
        if(!active()||s.journal.C05||state()?.phase!=='playing'||busy)return false;
        cancel();s.celestialClock=fresh();delete s.hints.astronomy;sync();return true;
    }
    function undo(){
        const v=state();if(!active()||!v||busy||v.phase!=='playing'||s.journal.C05||!v.history.length)return false;
        const prev=v.history.pop();v.positions=prev.p;v.angles=prev.a;feedback='Previous turn restored.';save();paint(true);return true;
    }
    function hint(specialty=false){
        const v=state();if(!active()||!v||busy||v.phase!=='playing'||s.journal.C05)return false;
        v.hintLevel=Math.min(3,Math.max(v.hintLevel+1,specialty?2:0));
        if(specialty){const r=has('Astronomy');if(r){s.specialtyAssistance??={};s.specialtyAssistance.astronomy=r.id;}}
        s.hints.astronomy=v.hintLevel;save();paint();return true;
    }
    function assist(){
        if(!active()||s.journal.C05)return false;
        const v=ensure();if(v.phase!=='playing')return false;
        cancel();owner=v;v.assisted=true;v.positions=[0,0,0];v.angles=v.angles.map(a=>a+(360-a%360)%360);paint(true);reveal();return true;
    }
    function getState(){return JSON.parse(JSON.stringify(state()||fresh()));}
    function restore(v){
        if(!active()||s.journal.C05)return false;
        if(!v||v.version!==1||!valid(v.positions))throw new Error('Invalid celestial clock state');
        cancel();s.celestialClock=normalize(v);sync();return true;
    }
    function setReduced(v){reduced=!!v;paint(true);}
    function sound(){if(!active())return;state().sound=!state().sound;save();paint();tone();}
    function markup(){
        const v=ensure(), r=has('Astronomy');
        return '<section id="celestialClock" aria-label="The Celestial Clock">'+TEMPLATE.replace('<div class="observations" id="cc-dots" aria-hidden="true"></div>','<div class="observations" id="cc-dots" aria-hidden="true">'+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return '<span class="observation-dot" style="left:'+(50+Math.sin(a)*47.95)+'%;top:'+(50-Math.cos(a)*47.95)+'%"></span>';}).join('')+'</div>').replace('</div>\n<section class="panel" id="cc-hints"',(r?'<button class="tool" id="cc-specialty" data-act="cc:specialty">Consult '+safe(r.name)+'</button>':'')+'</div>\n<section class="panel" id="cc-hints"')+'</section>';
    }
    const TEMPLATE = `

<div><h2>The Celestial Clock</h2><p class="objective">Align the Sun, Moon and Star beneath XII.</p></div>
<div class="stage"><div class="board" id="cc-board" role="img" aria-label="Celestial clock with three independently moving rings and a meridian at twelve o'clock">
<img class="cabinet" src="assets/props/astronomy/celestial-clock-cabinet.webp" alt="" draggable="false">
<div class="dial" aria-hidden="true"><img class="ring sun" id="cc-ring0" src="assets/props/astronomy/celestial-clock-sun-ring.png" alt="" draggable="false"><img class="ring moon" id="cc-ring1" src="assets/props/astronomy/celestial-clock-moon-ring.png" alt="" draggable="false"><img class="ring star" id="cc-ring2" src="assets/props/astronomy/celestial-clock-star-ring.png" alt="" draggable="false"><img class="center" src="assets/props/astronomy/celestial-clock-center.png" alt="" draggable="false"><div class="alignment sun" id="cc-align0"></div><div class="alignment moon" id="cc-align1"></div><div class="alignment star" id="cc-align2"></div></div>
<div class="observations" id="cc-dots" aria-hidden="true"></div>
<img class="meridian" src="assets/props/astronomy/celestial-clock-meridian.png" alt="" draggable="false"><img class="observation" id="cc-xiii" src="assets/props/astronomy/celestial-clock-xiii.png" alt="" draggable="false" aria-hidden="true">
</div>
<section class="panel solution" id="cc-revelation" hidden aria-live="polite" tabindex="-1"><h2>An Impossible Observation</h2><p>The instrument records twelve observations. It hesitates. Then a thirteenth appears.</p><p><em>“An extra interval recorded between the close of one cycle and the beginning of the next. Observation inconsistent with ordinary temporal measurement.”</em></p><p class="date">December 1891</p></section>
</div>
<div class="controls" aria-label="Clockwise winding controls">
<button class="control" id="cc-control0" data-act="cc:turn:0" aria-label="Turn Sun ring clockwise" title="Turn Sun ring clockwise"><img src="assets/props/astronomy/celestial-clock-sun-button.webp" alt="Sun" draggable="false"></button>
<button class="control" id="cc-control1" data-act="cc:turn:1" aria-label="Turn Moon ring clockwise" title="Turn Moon ring clockwise"><img src="assets/props/astronomy/celestial-clock-moon-button.webp" alt="Moon" draggable="false"></button>
<button class="control" id="cc-control2" data-act="cc:turn:2" aria-label="Turn Star ring clockwise" title="Turn Star ring clockwise"><img src="assets/props/astronomy/celestial-clock-star-button.webp" alt="Star" draggable="false"></button>
</div>
<div class="statusline" aria-live="polite" aria-atomic="true"><span id="cc-feedback">Select a winding control and observe the movement.</span><span id="cc-alignmentStatus"><strong>0 / 3</strong> aligned</span></div>
<div class="tools"><button class="tool" id="cc-undo" data-act="cc:undo" disabled>Undo</button><button class="tool" id="cc-reset" data-act="cc:reset">Reset</button><button class="tool" id="cc-hint" data-act="cc:hint">Request a hint</button><button class="tool" id="cc-sound" data-act="cc:sound" aria-pressed="false">Sound: off</button><button class="tool" id="cc-map" data-act="hub">Return to map</button><button class="tool" id="cc-continue" data-act="starDone" hidden>Continue</button></div>
<section class="panel" id="cc-hints" hidden aria-live="polite"></section>

<p id="cc-narration" class="narration" hidden></p>`;
    return {step,shortest,turn,undo,reset,assist,getState,restore,setReduced,markup,sync,hint,sound,active};
})();
window.CelestialClock=Object.freeze(Object.fromEntries(['step','shortest','turn','undo','reset','assist','getState','restore','setReduced'].map(k=>[k,ClockRC4[k]])));
