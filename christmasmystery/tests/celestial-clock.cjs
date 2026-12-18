/* Deterministic clock integration checks against the real index script chain and mock DOM. */
const assert=require('assert'), fs=require('fs'), vm=require('vm');
const store={}, scripts=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="(js\/[^"?]+)(?:\?[^" ]*)?"/g)].map(m=>m[1]);
let now=0,seq=0,jobs=new Map(),events=[],els={};
function element(){
  const classes=new Set();
  return {style:{},hidden:false,disabled:false,textContent:'',innerHTML:'',children:[],
    classList:{toggle(k,v){if(v)classes.add(k);else classes.delete(k)},add(k){classes.add(k)},contains(k){return classes.has(k)}},
    setAttribute(){},focus(){}};
}
function load(){
  jobs.clear();els={};
  const document={getElementById:id=>{
    if(!els[id]){els[id]=element();if(id==='cc-dots')els[id].children=Array.from({length:12},element);}
    return els[id];},
    querySelector:q=>q==='#celestialClock'&&els.game?.innerHTML.includes('id="celestialClock"')?document.getElementById('celestialClock'):null,
    addEventListener(){}};
  const c=vm.createContext({document,window:{dispatchEvent:e=>events.push(e)},CustomEvent:class{constructor(type,{detail}){this.type=type;this.detail=detail}},
    localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},setTimeout(fn,ms){jobs.set(++seq,{fn,time:now+(ms||0)});return seq},
    clearTimeout:id=>jobs.delete(id),confirm:()=>true,console});
  for(const f of scripts)vm.runInContext(fs.readFileSync(f,'utf8'),c);
  return code=>vm.runInContext(code,c);
}
function advance(ms){const end=now+ms;for(;;){const next=[...jobs].filter(([,j])=>j.time<=end).sort((a,b)=>a[1].time-b[1].time)[0];if(!next)break;const [id,j]=next;jobs.delete(id);now=j.time;j.fn();}now=end;}
let run=load();
const state=()=>JSON.parse(run('JSON.stringify(window.CelestialClock.getState())'));
const start=()=>{run("act('gmtest:astronomy')");assert.deepEqual(state().positions,[3,2,4]);assert(!run('s.journal.C05'));};
const turn=i=>{assert(run('window.CelestialClock.turn('+i+')'));advance(500);};
const lights=()=>els['cc-dots'].children.filter(e=>e.classList.contains('lit')).length;
const checkUnsolved=()=>{assert(!run('s.journal.C05'));assert(els['cc-revelation'].hidden);};
start();checkUnsolved();assert(!els['cc-xiii'].classList.contains('revealed'));
assert(run('window.CelestialClock.turn(0)'));assert(!run('window.CelestialClock.turn(1)'));assert.deepEqual(state().angles,[225,135,180]);advance(500);
assert(run('window.CelestialClock.undo()'));assert.deepEqual(state().positions,[3,2,4]);
for(let i=0;i<3;i++)run("act('cc:hint')");
assert(els['cc-hints'].innerHTML.includes('Suggested next move'));
turn(2);const saved=state();run=load();assert.deepEqual(state(),saved);
assert(run('window.CelestialClock.reset()'));assert.equal(state().hintLevel,0);
for(const i of [0,0,1,1,2])turn(i);
checkUnsolved();assert.equal(lights(),1);advance(150*10);assert.equal(lights(),11);advance(150);assert.equal(lights(),12);checkUnsolved();advance(1249);checkUnsolved();advance(1);
assert(!els['cc-revelation'].hidden);assert.equal(events.length,1);assert.equal(events[0].detail.clueId,'C05');
assert.equal(run("s.done.filter(x=>x==='A1-06-P01').length"),1);assert(!run('window.CelestialClock.reset()'));assert(!run('window.CelestialClock.undo()'));
run=load();assert.equal(events.length,1);assert(!els['cc-revelation'].hidden);assert(run('!!s.journal.C05'));
run("act('starDone');act('next');act('next')");assert.equal(run('s.stage'),'hub');assert(run("s.done.includes('astronomy')"));
start();run("act('override:astronomy')");advance(600);checkUnsolved();run=load();checkUnsolved();advance(2900);
assert(run('s.celestialClock.assisted && !!s.journal.C05'));assert.equal(events.length,2);
start();for(const i of [0,0,1,1])turn(i);assert(run('window.CelestialClock.turn(2)'));checkUnsolved();run=load();advance(2900);assert(run('!!s.journal.C05'));assert.equal(events.length,3);
start();run("act('override:astronomy');act('gmtest:return')");advance(4000);assert.equal(events.length,3);assert(!run('s.journal.C05'));
// Legacy reveal and stale intro migrate without losing progress or presenting old mechanics.
run("s=d();s.stage='starReveal';s.bg='BG-06';render()");advance(2900);assert(run('!!s.journal.C05'));assert(!els['cc-revelation'].hidden);
run("s=d();s.stage='dialogue';s.next='astronomy';s.queue=[['NARRATOR','Professor Sinistra has left an observation exercise for the visiting students. The enchanted chart records twelve observations in each cycle. Complete the repeating pattern to check that the instrument is working properly.']];refresh32()");
assert(run("s.queue[0][1].includes('Align the Sun')"));
// Independent reverse BFS and all 30 distinct minimum-length permutations.
const q=[[0,0,0]],dist=new Map([['0,0,0',0]]);
for(let k=0;k<q.length;k++)for(let i=0;i<3;i++){const p=q[k].map((v,j)=>(v+8-(j===i?2:j===(i+1)%3?1:0))%8);if(!dist.has(p.join())){dist.set(p.join(),dist.get(q[k].join())+1);q.push(p);}}
assert.equal(dist.size,512);assert.equal(Math.max(...dist.values()),21);assert.equal(dist.get('3,2,4'),5);
for(const p of q)assert.equal(run('window.CelestialClock.shortest('+JSON.stringify(p)+').length'),dist.get(p.join()));
let permutations=new Set();function perm(prefix,rest){if(!rest.length){permutations.add(prefix.join());return;}rest.forEach((v,i)=>perm([...prefix,v],rest.filter((_,j)=>i!==j)))}perm([],[0,0,1,1,2]);
for(const p of permutations)assert.equal(run('['+p+'].reduce((p,i)=>window.CelestialClock.step(p,i),[3,2,4]).join()'),'0,0,0');
assert.equal(permutations.size,30);
console.log('PASS: Celestial Clock actual game script chain, 512 reachable states, 30 minimum permutations, rotation locks, hints, undo/reset, timed lamps, C05 once, saves during turn/reveal/solved, GM isolation, legacy migration and continuation.');
