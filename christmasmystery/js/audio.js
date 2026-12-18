function synthSpeech(t, person) { if (!s.voice || !window.speechSynthesis)
    return; try {
    speechSynthesis.cancel();
    let u = new SpeechSynthesisUtterance(t);
    u.lang = 'en-GB';
    const settings = { NARRATOR: [.91, 1], DUMBLEDORE: [.8, .82], MCGONAGALL: [1, .94], SNAPE: [.8, .72], PINCE: [1.05, 1.08], 'MADAM PINCE': [1.05, 1.08], FLITWICK: [1.08, 1.2], PEEVES: [1.18, 1.35], 'SORTING HAT': [.96, .85], MARA: [.95, 1.08], ELSPETH: [1.02, 1.25], 'YOUNGER GIRL': [1.02, 1.25], KEEPER: [.84, .86], 'UNKNOWN FIGURE': [.76, .8], 'UNKNOWN VOICE': [.76, .8] };
    [u.rate, u.pitch] = settings[person] || [.9, 1];
    const vs = speechSynthesis.getVoices().filter(v => v.localService), v = vs.find(v => v.lang === 'en-GB') || vs.find(v => v.lang.startsWith('en'));
    if (!v)
        return;
    u.voice = v;
    speechSynthesis.speak(u);
}
catch (e) { } }
// Voice playback is mutually exclusive with synthesis, and follows manual line navigation.
let lastDialogueVoice = null;
function stopVoice() {
    lastDialogueVoice = null;
    RecordedVoiceRC4.stop();
    if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {}
}
function speech(t, person) {
    stopVoice();
    if (!s.voice || !t) return;
    const rows = RecordedVoiceRC4.match(t,person);
    if (!rows.length) { synthSpeech(t,person); return; }
    RecordedVoiceRC4.play(rows,{onFailure:remaining=>{
        // Typographic matches only. If the second Keeper clip fails, speak only its remaining words.
        if(s.voice) synthSpeech(remaining.length===rows.length?t:remaining.map(r=>r.text).join(' '),person);
    }});
}
function speakDialogue(t,person,force=false) {
    const key=JSON.stringify([KEY,s.stage,s.next,s.line,person,t]);
    if(!force&&lastDialogueVoice===key)return;
    speech(t,person);
    lastDialogueVoice=key;
}
// One decoded PCM recording, one source and one shared audio context. No per-strike audio creation.
let bellContext = null, bellBuffer = null, bellDecode = null, bellSource = null, bellFrame = null, bellRun = 0, bellStart = 0, bellIsSilent = false;
function bellCaption(n) { return n === 13 ? 'An unexpected thirteenth chime' : n === 12 ? '12 of 12' : n > 0 ? n + ' of 12' : 'Listen…'; }
function unlockBellAudio() { try {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A)
        return;
    if (!bellContext)
        bellContext = new A();
    if (bellContext.state !== 'running')
        bellContext.resume().catch(() => { });
    if (!bellDecode) {
        const bytes = Uint8Array.from(atob(BELL_TRACK_BASE64), c => c.charCodeAt(0));
        bellDecode = new Promise((ok, no) => bellContext.decodeAudioData(bytes.buffer, ok, no)).then(b => bellBuffer = b).catch(() => { bellDecode = null; return null; });
    }
}
catch (e) {
    bellDecode = null;
} }
function stopBellSequence() { bellRun++; if (bellFrame !== null && typeof cancelAnimationFrame === 'function')
    cancelAnimationFrame(bellFrame); bellFrame = null; if (bellSource) {
    bellSource.onended = null;
    try {
        bellSource.stop();
    }
    catch (e) { }
    bellSource = null;
} }
function bellStatus(t) { const el = $('bellStatus'); if (el)
    el.textContent = t; }
function bellCountAt(t) { return t < 0 ? 0 : t >= 15 ? 13 : Math.min(12, Math.floor(t) + 1); }
function startBellSequence(silent = false) { stopVoice(); if (typeof stopBellPreview === 'function')
    stopBellPreview(); stopBellSequence(); const run = bellRun; s.chimeCount = 0; save(); const el = $('chimeCount'); if (el)
    el.textContent = bellCaption(0); bellIsSilent = silent; if (!silent) {
    unlockBellAudio();
    if (!bellContext || !bellDecode) {
        bellStatus('Audio unavailable. Restart or continue with silent captions.');
        return;
    }
    bellStatus('Preparing bell audio…');
    bellDecode.then(buffer => { if (run !== bellRun || s.stage !== 'chimes')
        return; if (!buffer || bellContext.state !== 'running') {
        bellStatus('Audio blocked. Tap Enable sound / restart chimes, or use silent captions.');
        return;
    } try {
        bellSource = bellContext.createBufferSource();
        bellSource.buffer = buffer;
        bellSource.connect(bellContext.destination);
        bellStart = bellContext.currentTime + .05;
        bellSource.start(bellStart);
        bellStatus('Listen…');
        tickBell(run);
    }
    catch (e) {
        bellStatus('Audio could not start. Restart or use silent captions.');
    } });
    return;
} bellStart = performance.now() / 1000; bellStatus('Silent caption mode'); tickBell(run); }
function tickBell(run) { if (run !== bellRun || s.stage !== 'chimes')
    return; if (!bellIsSilent && bellContext.state !== 'running') {
    stopBellSequence();
    bellStatus('Audio paused by the browser. Restart chimes or use silent captions.');
    return;
} const t = (bellIsSilent ? performance.now() / 1000 : bellContext.currentTime) - bellStart; const n = bellCountAt(t); if (n !== s.chimeCount) {
    s.chimeCount = n;
    if (n === 1)
        bellStatus('Dumbledore: Ah. The Christmas bells.');
    if (n === 13) {
        s.clockPhase = 'extracting';
        $('scene').classList.add('cold');
    }
    const el = $('chimeCount');
    if (el) {
        el.textContent = bellCaption(n);
        el.classList.remove('bellPulse');
        void el.offsetWidth;
        el.classList.add('bellPulse');
    }
    save();
} if (t >= 12 && t < 15)
    bellStatus('…');
else if (t >= 15)
    bellStatus('An unexpected thirteenth strike'); if (t >= 18.5) {
    stopBellSequence();
    afterBell();
    return;
} bellFrame = requestAnimationFrame(() => tickBell(run)); }
// Interruption policy: explicit restart, not silently skipping unheard strikes.
if (typeof document !== 'undefined' && document.addEventListener)
    document.addEventListener('visibilitychange', () => { if(document.hidden)stopVoice(); if (document.hidden && s.stage === 'chimes') {
        stopBellSequence();
        bellStatus('Cinematic paused. Restart chimes when ready.');
    } });
