/* RC4 Integration 02 — exact supplied memory-comparison art and hotspots (A2-05-P01-MEM). */
const MaraMemoryRC4 = (() => {
    const spots = [{"id":"owl","label":"Owl’s scarf","cx":770,"cy":169,"rx":32,"ry":40},{"id":"moon","label":"Moon in the window","cx":1104,"cy":112,"rx":25,"ry":25},{"id":"stocking","label":"Middle stocking","cx":880,"cy":295,"rx":33,"ry":48},{"id":"bauble","label":"Tree ornament","cx":1306,"cy":241,"rx":22,"ry":22},{"id":"spell","label":"Wand’s magical effect","cx":1328,"cy":363,"rx":48,"ry":43},{"id":"gift","label":"Wrapped present","cx":1310,"cy":501,"rx":55,"ry":40},{"id":"chess","label":"Chess piece","cx":1031,"cy":608,"rx":20,"ry":33},{"id":"lantern","label":"Lantern changed to hourglass","cx":1329,"cy":613,"rx":35,"ry":52},{"id":"brooch","label":"Mara’s brooch","cx":903,"cy":794,"rx":19,"ry":24},{"id":"book","label":"Book cover emblem","cx":1260,"cy":883,"rx":40,"ry":20}];
    const ids = spots.map(o => o.id);
    const artwork = 'assets/props/memory/mara-christmas-comparison.png';
    const fresh = () => ({version:1, found:[], hints:0, assisted:false, review:false, feedback:'Look closely at the altered memory.'});
    function state() {
        const old = s.maraMemory;
        if (!old || old.version !== 1) {
            // Legacy RC3.2 schematic differences do not correspond to the ten new targets.
            s.maraMemory = fresh();
        }
        const p = s.maraMemory;
        p.found = ids.filter(id => Array.isArray(p.found) && p.found.includes(id));
        p.review = p.found.length === ids.length && !!p.review;
        p.hints = Math.max(0, Math.min(3, Number.isInteger(p.hints) ? p.hints : 0));
        p.assisted = !!p.assisted;
        return p;
    }
    const isComplete = p => p.found.length === ids.length;
    function markup() {
        const p = state(), complete = isComplete(p);
        if (p.review) return '<section class="panel maraReview"><h2>What did Mara discover?</h2><p>Compare the results recorded in Mara’s notes.</p><div class="maraRecords">'+P52.consent.rows.slice(0,2).map(row=>'<p>'+safe(row.text)+'</p>').join('')+'</div><p>Which test left the original memory with its owner?</p>'+B('Test A','rcconclude:0')+B('Test B','rcconclude:1')+'<p role="status">'+safe(p.feedback||'')+'</p>'+B('Back to the memories','mara:back')+'</section>';
        const targets = spots.map(o => '<ellipse id="mara-target-'+o.id+'" class="maraTarget" data-act="rcdiff:'+o.id+'" cx="'+o.cx+'" cy="'+o.cy+'" rx="'+o.rx+'" ry="'+o.ry+'" tabindex="0" role="button" aria-label="Inspect memory region" aria-pressed="'+p.found.includes(o.id)+'"/>').join('');
        const marks = spots.filter(o=>p.found.includes(o.id)).map(o=>'<g class="maraMark"><ellipse cx="'+o.cx+'" cy="'+o.cy+'" rx="'+o.rx+'" ry="'+o.ry+'"/><circle cx="'+o.cx+'" cy="'+o.cy+'" r="15"/><path d="M'+(o.cx-7)+' '+o.cy+' l5 6 10 -12"/></g>').join('');
        return '<section id="maraMemory" aria-label="Mara’s Christmas Memory"><div class="maraHeading"><h2>Mara’s Christmas Memory</h2><b aria-live="polite">'+p.found.length+' / 10 found</b></div><p>Compare the two memories. Select the ten differences on the <strong>right-hand image</strong>.</p><svg class="maraBoard" viewBox="0 0 1408 1056" role="group" aria-label="Two Christmas common room illustrations. Find differences on the right."><image href="'+artwork+'" width="1408" height="1056"/><rect x="704" y="0" width="704" height="1056" fill="transparent" data-act="rcdiff:same"/>'+targets+marks+'</svg><div class="maraFooter"><span role="status" aria-live="polite">'+safe(p.feedback||'')+'</span><div>'+B('Hint','rcdiffhint')+B('Reset','mara:reset')+(complete?B('Continue','mara:review'):'')+'</div></div>'+(complete?'<p class="maraComplete">All ten differences discovered. The two impressions are not identical.</p>':'')+'</section>';
    }
    function handle(a) {
        const p = state(), k = a.split(':')[1];
        if (a === 'v5:assist') {
            p.found = [...ids]; p.assisted = true; p.feedback = 'All ten differences revealed. Review the impressions, then continue.';
        } else if (a === 'mara:reset') {
            s.maraMemory = {...fresh(),assisted:p.assisted};
        } else if (a === 'mara:back') {
            p.review = false; p.feedback = 'All ten differences discovered.';
        } else if (a === 'mara:review') {
            if (isComplete(p)) { p.review = true; p.feedback = ''; }
        } else if (a === 'rcdiffhint') {
            p.hints = Math.min(3,p.hints+1);
            const next = spots.find(o=>!p.found.includes(o.id));
            p.feedback = !next ? 'All ten differences are found.' : p.hints===1 ? 'Compare the top of the room first, then work downward.' : p.hints===2 ? 'Look at smaller decorations, objects, and magical effects.' : 'Look for a change to: '+next.label+'.';
        } else if (a.startsWith('rcdiff:')) {
            if (p.review) return;
            const spot = spots.find(o=>o.id===k);
            if (!spot) p.feedback = 'Not quite. Keep looking.';
            else if (p.found.includes(k)) p.feedback = 'Already discovered.';
            else { p.found.push(k); p.feedback = isComplete(p) ? 'Excellent! You found every difference.' : 'Correct — '+spot.label+'.'; }
        } else if (a.startsWith('rcconclude:')) {
            if (p.review && isComplete(p) && k==='1') {
                finishPuzzle52('consent',p.assisted); return;
            }
            p.feedback = isComplete(p) ? 'Both tests produce an impression. Which person still remembers?' : 'Find all ten differences first.';
        } else return; // Never allow legacy generic consent actions to bypass the illustrated board.
        const focusId = document.activeElement?.id;
        render(); save();
        if (focusId?.startsWith('mara-target-')) document.getElementById(focusId)?.focus?.();
    }
    document.addEventListener('keydown', e => {
        if (s.stage !== 'v5_consent' || !e.target?.id?.startsWith('mara-target-')) return;
        if (e.key==='Enter'||e.key===' ') { e.preventDefault(); handle(e.target.getAttribute('data-act')); }
    });
    return {markup,handle,spots,artwork};
})();
