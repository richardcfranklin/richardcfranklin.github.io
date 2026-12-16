// Real RC2 interaction and persistence tests in a VM; never claim device/render testing here.
const vm=require('vm'),fs=require('fs'),assert=require('assert');const store={};
const mods=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="js\/([^"?]+)\.js(?:\?[^" ]*)?"/g)].map(m=>m[1]);
function load(){const els={};const document={getElementById:id=>els[id]??={style:{},classList:{toggle(){}},innerHTML:'',textContent:''},addEventListener(){}};const c=vm.createContext({document,window:{},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},clearTimeout(){},setTimeout(){},confirm:()=>true,console});for(const f of mods)vm.runInContext(fs.readFileSync('js/'+f+'.js','utf8'),c);return x=>vm.runInContext(x,c)}
let run=load();const drain=()=>run("for(let i=0;i<50&&s.stage==='dialogue';i++)act('next')");
for(const id of ['triage','records']){
  run(`act('gmtest:v5_${id}');act('rc2review:${id}')`);assert.match(run('s.feedback52'),/six documents/);
  run(`act('rc2card:${id}:0');act('rc2place:${id}:0')`);assert.equal(run(`s.answers52.${id}[0]`),0);run(`act('rc2card:${id}:1')`);run=load();assert.equal(run(`s.boardSelectedRC2.${id}`),1);assert.equal(run(`s.answers52.${id}[0]`),0);
  run(`act('rc2place:${id}:0')`);if(id==='records')assert.equal(run(`s.answers52.${id}[0]`),undefined);else assert.equal(run(`s.answers52.${id}[0]`),0);
  run(`for(let i=0;i<6;i++){act('rc2card:${id}:'+i);act('rc2place:${id}:'+P52.${id}.rows[i].answer)};act('rc2review:${id}')`);assert.equal(run(`s.boardReviewedRC2.${id}`),true);assert.match(run("$('game').innerHTML"),/rc2Conclusions/);
  run(`act('v5:select:${id}:6:0');act('v5:check:${id}')`);assert.equal(run('s.stage'),'v5_'+id);
  run(`for(let i=6;i<P52.${id}.rows.length;i++)act('v5:select:${id}:'+i+':'+P52.${id}.rows[i].answer);act('v5:check:${id}')`);drain();assert.equal(run(`s.done.filter(x=>x==='${id}').length`),1);assert.equal(run(id==='triage'?"!!s.journal.C07":"!!s.journal.C08&&!!s.journal.C09"),true);
  run(`act('gmtest:v5_${id}');for(let i=0;i<3;i++)act('v5:hint:${id}');act('v5:assist')`);assert.equal(run('s.reveal52'),id);assert.match(run("$('game').innerHTML"),/Review the complete evidence/);run(`act('v5:accept:${id}')`);drain();assert.equal(run(id==='triage'?"!!s.journal.C07":"!!s.journal.C08&&!!s.journal.C09"),true);
  console.log(id,'placement, replacement, persistence, incorrect conclusion, three hints, GM reveal and mandatory rewards passed');
}
run("act('gmtest:potions');s.bottles=[1,2,0];act('checkPotions')");assert.equal(run('s.next'),'potionsDone');assert.equal(run('s.queue.some(x=>x[1].includes("frost forms"))'),true);drain();assert.equal(run('s.stage'),'hub');assert.equal(run('!!s.journal.C03'),true);
run("act('gmtest:library');act('object:quill');act('object:mirror');act('object:hourglass');act('object:telescope');act('object:revealer');act('object:bow');act('libraryFinish');act('mirrorTurn')");assert.equal(run('!!s.journal.C02'),true);assert(!run('mirrorReverse()').includes('mirrorMask'));
run("act('gmtest:v5_memoryIntro');act('v5:memory')");assert.equal(run('rc2MemoryWarm()'),true);assert.equal(run('speakerArt("YOUNGER GIRL",s.bg)'), '');run('s.line=9');assert.equal(run('rc2MemoryWarm()'),true);run('s.line=10');assert.equal(run('rc2MemoryWarm()'),false);drain();assert.equal(run('!!s.journal.C15'),true);
run("act('gmtest:v5_clock');");assert.equal(run('clockArt()'),'');console.log('Transfer explanation and C03, mirror reverse, warm memory/name timing and no duplicated chamber clock passed.');
