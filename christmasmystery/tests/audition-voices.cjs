const vm=require('vm'),fs=require('fs'),assert=require('assert');
const audio=[],spoken=[],store={},els={},events={};
let cancels=0;
class FakeAudio{
 constructor(src){this.src=src;this.paused=false;audio.push(this)}
 play(){return new Promise((ok,no)=>{this.resolve=ok;this.reject=no})}
 pause(){this.paused=true}
}
const synth={cancel(){cancels++},getVoices(){return [{lang:'en-GB',localService:true}]},speak(u){spoken.push(u.text)}};
const document={hidden:false,getElementById:id=>els[id]??={style:{},hidden:true,classList:{toggle(){}},innerHTML:'',textContent:''},addEventListener(type,fn){(events[type]??=[]).push(fn)}};
const c=vm.createContext({document,window:{Audio:FakeAudio,speechSynthesis:synth},speechSynthesis:synth,SpeechSynthesisUtterance:class{constructor(t){this.text=t}},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},clearTimeout(){},setTimeout(){},confirm:()=>true,console});
for(const m of fs.readFileSync('index.html','utf8').matchAll(/<script src="(js\/[^"?]+)(?:\?[^" ]*)?"/g))vm.runInContext(fs.readFileSync(m[1],'utf8'),c);
const run=x=>vm.runInContext(x,c),last=()=>audio.at(-1),tick=()=>new Promise(ok=>setImmediate(ok));
(async()=>{
 assert.equal(run('AUDITION_VOICES.length'),20);
 assert.equal(run('new Set(AUDITION_VOICES.map(r=>r.id)).size'),20);
 assert.equal(run('RecordedVoiceRC4.match(SCRIPT[1][0][1],"DUMBLEDORE").length'),0);
 assert.equal(run('RecordedVoiceRC4.match(SCRIPT[1][1][1],"MCGONAGALL").length'),0);
 assert.equal(run('RecordedVoiceRC4.match(SCRIPT[1][4][1],"SORTING HAT")[0].id'),'aud_sorting_hat_01');
 assert.equal(run('RecordedVoiceRC4.match(SCRIPT[4][0][1],"PEEVES")[0].id'),'aud_peeves_01');
 assert.equal(run('RecordedVoiceRC4.match(SCRIPT[7][5][1],"FLITWICK")[0].id'),'aud_flitwick_02');
 assert.equal(run('RecordedVoiceRC4.match(SCRIPT[7][8][1],"MCGONAGALL")[0].id'),'aud_mcgonagall_02');
 assert.equal(run('RecordedVoiceRC4.match(SCRIPT[3][9][1],"SNAPE").length'),0);
 assert.equal(run('RecordedVoiceRC4.match("No.","SNAPE").length'),0);
 assert.equal(run('RecordedVoiceRC4.match("There you are. Again. Just once more.","UNKNOWN VOICE").length'),2);
 run("s=d();s.voice=true;afterBell()");
 assert.match(last().src,/aud_dumbledore_02.mp3$/);
 const d=last(),count=audio.length;run("render()");assert.equal(audio.length,count,'rerender restarts line');
 run("act('replay')");assert.equal(audio.length,count+1);assert.equal(d.paused,true);
 const replay=last();run("act('next')");assert.equal(replay.paused,true);assert.equal(spoken.at(-1),'Albus?');
 replay.reject(Error('stale'));await tick();assert.equal(spoken.at(-1),'Albus?');
 run("act('next')");assert.match(last().src,/aud_flitwick_02.mp3$/);
 const flit=last();flit.reject(Error('blocked'));await tick();assert.equal(spoken.at(-1),run('SCRIPT[7][5][1]'));
 run("act('prev');act('next');act('voice')");assert.equal(last().paused,true);assert.equal(run('s.voice'),false);
 const n=audio.length;run("act('replay')");assert.equal(audio.length,n);
 run("act('voice')");assert.equal(audio.length,n+1);
 run("while(s.queue[s.line][0]!=='UNKNOWN VOICE')act('next')");
 assert.match(last().src,/aud_the_keeper_01.mp3$/);const first=last();first.onended();assert.match(last().src,/aud_the_keeper_02.mp3$/);
 last().onerror();assert.equal(spoken.at(-1),'Again. Just once more.');
 run("act('replay')");const prior=last();run("act('pause')");assert.equal(prior.paused,true);
 run("act('replay')");const visible=last();document.hidden=true;for(const fn of events.visibilitychange)fn();assert.equal(visible.paused,true);document.hidden=false;
 run("act('replay')");const moving=last();run("act('gmtest:v5_triage')");assert.equal(moving.paused,true);
 run("act('gmtest:return');s.voice=false;save();act('gm')");
 const normal=store.hogwarts_christmas_v54_rc2;run("act('audition:aud_mara_vale_01')");assert.match(last().src,/aud_mara_vale_01.mp3$/);assert.equal(store.hogwarts_christmas_v54_rc2,normal);
 const preview=last();run("act('audition:aud_elspeth_01')");assert.equal(preview.paused,true);assert.match(last().src,/aud_elspeth_01.mp3$/);
 run("act('audition:stop')");assert.equal(last().paused,true);assert.equal(store.hogwarts_christmas_v54_rc2,normal);
 run("act('audition:aud_peeves_01');act('gm')");assert.equal(last().paused,true);
 run("s.voice=true;talk([SCRIPT[1][4]],'sorting','BG-02')");const leaving=last();run("act('next')");assert.equal(leaving.paused,true);assert.equal(run('s.stage'),'sorting');
 assert(cancels>0);
 console.log('PASS: exact speaker/text mappings, partial mismatch fallback, recorded-only playback, replay/dedupe, failed/stale media, Keeper sequence, mute/pause/visibility/jump, isolated audition previews and scene exit.');
})().catch(e=>{console.error(e);process.exitCode=1});
