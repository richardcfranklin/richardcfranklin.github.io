const path = require('path'), fs = require('fs'), {spawnSync} = require('child_process');
process.chdir(path.resolve(__dirname,'..'));
const scripts = [...fs.readFileSync('index.html','utf8').matchAll(/<script src="(js\/[^"?]+)(?:\?[^" ]*)?"/g)].map(m=>m[1]);
function run(args){const p=spawnSync(process.execPath,args,{stdio:'inherit'});if(p.status!==0)process.exit(p.status||1)}
for(const f of scripts)run(['--check',f]);
console.log(`PASS: ${scripts.length} active script syntax checks.`);
for(const f of ['runtime-contract.cjs','celestial-clock.cjs','mara-memory.cjs','witness-reports.cjs','audition-voices.cjs','adventure.cjs','gm-test-jump.cjs','evidence-boards.cjs','asset-paths.cjs'])run([path.join('tests',f),...(f==='asset-paths.cjs'&&process.argv.includes('--installed')?['--installed']:[])]);
console.log('PASS: all current state/control and asset-path tests.');
