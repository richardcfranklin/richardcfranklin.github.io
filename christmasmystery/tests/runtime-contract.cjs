// Compare all canonical data with the captured Windows-fixed RC3.2 baseline.
const fs = require('fs'), vm = require('vm'), assert = require('assert'), crypto = require('crypto');
const els = {}, store = {};
const document = { getElementById: id => els[id] ??= { style: {}, classList: { toggle() {} }, innerHTML: '', textContent: '' }, addEventListener() {} };
const context = vm.createContext({ document, window: {}, localStorage: { getItem: k => store[k], setItem: (k,v) => store[k] = v }, clearTimeout() {}, setTimeout() {}, confirm: () => true, console });
for (const m of fs.readFileSync('index.html','utf8').matchAll(/<script src="(js\/[^"?]+)(?:\?[^" ]*)?"/g)) vm.runInContext(fs.readFileSync(m[1],'utf8'),context);
const run = code => vm.runInContext(code,context);
const current = run('JSON.stringify({SCRIPT,AUTH,ASSETS,objects,rc2Hotspots,endings52,old32:[...old32],P52,CLUE52,CARD52,MEDIA_PATHS,RCEXP,RCFALL,cacheText,cacheDefault,KEY})') + '\n';
assert.equal(crypto.createHash('sha256').update(current).digest('hex'), '2a0a86c4c1724ba692c726b4f83c2ff55de6fbdb1edb18ba621a8f3b6449f122', 'Runtime contract changed since Windows-fixed RC3.2. Update only with explicit creative approval.');
// Old saved dialogue without an ID should migrate without appending a null ID.
run('s=d();s.stage="dialogue";s.queue=[["NARRATOR",[...old32.keys()][0]]];s.line=0;s.next="delivery";refresh32()');
assert.equal(run('s.queue[0].length'),2);
assert.equal(run('s.queue[0][1]'),run('SCRIPT[0][0][1]'));
run('s.queue=[["NARRATOR","obsolete content","A3-02-E02-03"]];refresh32()');
assert.equal(run('JSON.stringify(s.queue[0])'),run('JSON.stringify(AUTH["A3-02-E02-03"])'));
assert.equal(run('KEY'),'hogwarts_christmas_v54_rc2');
console.log('PASS: exact captured baseline dialogue, asset paths, evidence tables, puzzle answer data, Library roster/hotspots, ending definitions, save key and migration map; old saved lines migrate correctly.');
