// Compare all canonical data with the RC3.2 baseline with approved Pince dialogue revision.
const fs = require('fs'), vm = require('vm'), assert = require('assert'), crypto = require('crypto');
const els = {}, store = {};
const document = { getElementById: id => els[id] ??= { style: {}, classList: { toggle() {} }, innerHTML: '', textContent: '' }, addEventListener() {} };
const context = vm.createContext({ document, window: {}, localStorage: { getItem: k => store[k], setItem: (k,v) => store[k] = v }, clearTimeout() {}, setTimeout() {}, confirm: () => true, console });
for (const m of fs.readFileSync('index.html','utf8').matchAll(/<script src="(js\/[^"?]+)(?:\?[^" ]*)?"/g)) vm.runInContext(fs.readFileSync(m[1],'utf8'),context);
const run = code => vm.runInContext(code,context);
const current = run('JSON.stringify({SCRIPT,AUTH,ASSETS,objects,rc2Hotspots,endings52,old32:[...old32],P52,CLUE52,CARD52,MEDIA_PATHS,RCEXP,RCFALL,cacheText,cacheDefault,KEY})') + '\n';
assert.equal(crypto.createHash('sha256').update(current).digest('hex'), '5c895663fd706174cb9dfb6b1f0d7b417775cc4fee198b0ecf75f3d363a89723', 'Runtime contract changed since the approved Pince dialogue revision. Update only with explicit creative approval.');
// Old saved dialogue without an ID should migrate without appending a null ID.
run('s=d();s.stage="dialogue";s.queue=[["NARRATOR",[...old32.keys()][0]]];s.line=0;s.next="delivery";refresh32()');
assert.equal(run('s.queue[0].length'),2);
assert.equal(run('s.queue[0][1]'),run('SCRIPT[0][0][1]'));
run('s.queue=[["NARRATOR","obsolete content","A3-02-E02-03"]];refresh32()');
assert.equal(run('JSON.stringify(s.queue[0])'),run('JSON.stringify(AUTH["A3-02-E02-03"])'));
assert.equal(run('KEY'),'hogwarts_christmas_v54_rc2');
console.log('PASS: approved baseline dialogue, asset paths, evidence tables, puzzle answer data, Library roster/hotspots, ending definitions, save key and migration map; old saved lines migrate correctly.');

// Both archive routes, every Peeves branch, correct consecutive dialogue and portrait.
const main = 'It appears Mara discovered that she was taking other people’s memories to save her own. She returned them, but now they are disappearing once again. The spell must still be running somewhere. We must try to find it and destroy it.';
const warning = 'But, destroying it before we return everyone’s memories could be disastrous. We need to ensure that all existing memories are returned, or else they may be lost forever.';
for (const assisted of [false,true]) for (const rapport of [0,2,4]) {
    run(`s=d();s.rapport=${rapport};finishPuzzle52('records',${assisted})`);
    assert.equal(run('s.queue.length'),5);
    run("act('next')");
    assert.equal(run('rc2Line()[1]'),main);
    assert(els.game.innerHTML.includes(main));
    run("act('next')");
    assert.equal(run('rc2Line()[0]'),'PINCE');
    assert.equal(run('rc2Line()[1]'),warning);
    assert(els.game.innerHTML.includes(warning));
    assert(els.game.innerHTML.includes('assets/characters/pince-confused.png'));
    run("act('next')");
    assert.equal(run('rc2Line()[2]'),'A2-02-E02-02');
    run("act('prev')");
    assert.equal(run('rc2Line()[1]'),warning);
}
// Old saved queues gain the warning exactly once, without skipping the current line.
for (const index of [0,1]) {
    run(`s=d();s.stage='dialogue';s.line=${index};s.queue=[['NARRATOR',[...old32.keys()].find(t=>t.startsWith('Mara returned the displaced'))],AUTH['A2-02-E02-02']];refresh32();refresh32()`);
    assert.equal(run('s.queue.length'),3);
    assert.equal(run('s.queue[0][1]'),main);
    assert.equal(run('s.queue[1][1]'),warning);
    assert.equal(run('s.line'),index===0?0:2);
}
console.log('PASS: both requested Pince lines, confused portrait, all six archive branch combinations, previous/next and existing dialogue migration.');
