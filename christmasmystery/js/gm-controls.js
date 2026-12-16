/* Technical hotfix — readable GM state, explicit scene restore, and diagnostics. */
function gmNotice(t) { const el = $('gmNotice'); if (el)
    el.textContent = t; }
function updateGMStatus() { const el = $('gmState'); if (!el)
    return; el.textContent = 'Scene: ' + s.stage.replace(/^v5_/, '').replace(/([a-z])([A-Z])/g, '$1 $2') + ' · Castle Magic: ' + s.magic + '/10 · Students sorted: ' + s.results.length + '/' + s.names.length + ' · Required clues: ' + Object.keys(s.journal).filter(k => /^C\d\d$/.test(k)).length + '/18 · Clock: ' + s.clockPhase + (s.ending ? ' · Ending: ' + s.ending : ''); if (typeof document.createElement !== 'function')
    return; captureGMScene(); const select = $('gmScenes'); if (!select)
    return; const prev = select.value; const records = readGMHistory(); select.replaceChildren(new Option('Select a reached scene…', ''), ...Object.entries(records).map(([k, v]) => new Option(k, k))); if (records[prev])
    select.value = prev; }
function readGMHistory() { try {
    return JSON.parse(localStorage.getItem(KEY + '_scenes')) || {};
}
catch (e) {
    return {};
} }
let lastGMScene = null;
function captureGMScene() { const key = s.stage === 'dialogue' ? 'Dialogue → ' + s.next : s.stage; if (key === lastGMScene)
    return; lastGMScene = key; try {
    let h = readGMHistory();
    if (!h[key]) {
        h[key] = JSON.parse(JSON.stringify(s));
        localStorage.setItem(KEY + '_scenes', JSON.stringify(h));
    }
}
catch (e) {
    gmNotice('Scene history could not be stored; use a manual checkpoint.');
} }
function clearGMHistory() { lastGMScene = null; try {
    localStorage.setItem(KEY + '_scenes', '{}');
    localStorage.setItem(KEY + '_checkpoint', '');
}
catch (e) { } }
function gmJump() { const k = $('gmScenes')?.value, h = readGMHistory(); if (!k || !h[k]) {
    gmNotice('Choose a previously reached scene first.');
    return;
} if (!confirm('Restore ' + k + '? Later decisions and clues will be rolled back.'))
    return; stopBellSequence(); if (window.speechSynthesis)
    speechSynthesis.cancel(); const keys = Object.keys(h), cut = keys.indexOf(k); try {
    localStorage.setItem(KEY + '_scenes', JSON.stringify(Object.fromEntries(keys.slice(0, cut + 1).map(id => [id, h[id]]))));
}
catch (e) { } s = JSON.parse(JSON.stringify(h[k])); lastGMScene = null; go(s.stage); gmNotice('Restored ' + k + '.'); }
let previewSource = null, previewRun = 0;
function stopBellPreview() { previewRun++; if (previewSource) {
    previewSource.onended = null;
    try {
        previewSource.stop();
    }
    catch (e) { }
    previewSource = null;
} }
function previewBells() { if (s.stage === 'chimes') {
    startBellSequence(false);
    return;
} stopBellPreview(); const run = previewRun; unlockBellAudio(); if (!bellDecode) {
    gmNotice('Audio unavailable on this device.');
    return;
} bellDecode.then(b => { if (run !== previewRun)
    return; if (!b || bellContext.state !== 'running') {
    gmNotice('Tap preview again to enable sound.');
    return;
} previewSource = bellContext.createBufferSource(); previewSource.buffer = b; previewSource.connect(bellContext.destination); previewSource.start(); gmNotice('Preview: 12 ordinary strikes, three seconds silence, one deeper strike. Game state unchanged.'); previewSource.onended = () => { previewSource = null; gmNotice('Bell preview finished.'); }; }); }
