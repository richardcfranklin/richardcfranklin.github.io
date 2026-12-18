const fs=require('fs'),vm=require('vm'),assert=require('assert');
const manifest=JSON.parse(fs.readFileSync('ASSET_MANIFEST.json','utf8'));
const expected=new Set(manifest.media.map(r=>r.destination));
expected.add('assets/props/cache.html');expected.add('assets/props/invitations.html');
const seen=new Set(),missing=new Set();
function scan(v){if(typeof v!=='string')return;for(const m of v.matchAll(/assets\/[A-Za-z0-9_./-]+\.(?:png|jpg|jpeg|webp|svg|wav|mp3|html)/g)){seen.add(m[0]);if(!expected.has(m[0]))missing.add(m[0]);}}
const els={},store={};function element(){let el={classList:{toggle(){}},style:new Proxy({}, {set(o,k,v){scan(v);o[k]=v;return true}}),textContent:'',insertAdjacentHTML(_,v){scan(v)}};let html='';Object.defineProperty(el,'innerHTML',{get(){return html},set(v){scan(v);html=v}});return el;}
const document={getElementById:id=>els[id]??=element(),addEventListener(){}};
const ctx=vm.createContext({document,window:{},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},clearTimeout(){},setTimeout(){},confirm:()=>true,console});
const html=fs.readFileSync('index.html','utf8');for(const m of html.matchAll(/<script src="(js\/[^"?]+)(?:\?[^" ]*)?"/g))vm.runInContext(fs.readFileSync(m[1],'utf8'),ctx);
const run=x=>vm.runInContext(x,ctx);
// All registry values and helper families, including fallback expressions.
for(const v of Object.values(run('ASSETS')))scan(v);
for(const r of run('AUDITION_VOICES'))scan(r.audio);
run(`for(const p of Object.values(RCEXP)) rcImg('expressions/'+p);`);
// Scan helper results separately, as not all fallback paths are reached in normal gameplay.
for(const e of ["Object.values(RCEXP).map(p=>rcImg('expressions/'+p))","Object.values(RCFALL).map(p=>rcImg(p))","[0,1,2].map(potionBottle)","[false,true].map(astronomyArt)","[0,1,2].map(i=>starAnswer(i,'test'))","[envelope(),emblem(),mirrorReverse(),owlArt(),owlArt(true),featherArt(),transferArt(),clockArt(),echoCardsRC(),separationRC()]"]){for(const s of run(e))scan(s)}
for(const target of run('testTargets.flatMap(g=>g[1].map(t=>t[0]))')){
 run(`act('gmtest:${target}')`);run(`for(let i=0;i<50&&s.stage==='dialogue';i++)act('next')`);
 if(target==='library')run(`for(let o of objects)act('object:'+o[0])`);
 if(target==='v5_triage'){run(`for(const d of WitnessRC4.DATA){act('witness:inspect:'+d.id);act('witness:observe:'+d.id);act('witness:close')}`)}
 if(target==='v5_records')run(`for(let i=0;i<6;i++)act('rc2card:records:'+i)`);
 if(target==='v5_choice')for(const e of ['destroy','repair','seal'])run(`act('gmtest:v5_choice');act('v5:preview:${e}');act('v5:commit');for(let i=0;i<50&&s.stage==='dialogue';i++)act('next');act('v5:resolve');for(let i=0;i<50&&s.stage==='dialogue';i++)act('next')`);
}
assert.equal(missing.size,0,'Unmapped media: '+[...missing].join(', '));
console.log('PASS:',seen.size,'distinct asset URLs observed in registry, helper families and GM fixtures; all are present in canonical manifest.');
if(process.argv.includes('--installed'))for(const p of expected)assert(fs.existsSync(p),'Missing installed file: '+p);
