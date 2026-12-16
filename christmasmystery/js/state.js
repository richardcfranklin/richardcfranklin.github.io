const BASE_KEY = 'hogwarts_christmas_v54_rc2';
let KEY = BASE_KEY;
try {
    if (localStorage.getItem(BASE_KEY + '_test_active') === '1')
        KEY = BASE_KEY + '_test';
}
catch (e) { }
;
const d = () => ({ stage: 'setup', names: Array.from({ length: 6 }, (_, i) => 'Student ' + (i + 1)), voice: false, magic: 8, student: 0, q: 0, answers: [], results: [], done: [], journal: {}, inventory: {}, found: [], bottles: ['', '', ''], stars: [], rapport: 0, facultyTrust: 0, clockPhase: 'dormant', hints: {}, contributions: [], queue: [], line: 0, bg: 'BG-01' });
let s = d();
try {
    let v = JSON.parse(localStorage.getItem(KEY));
    if (v && v.names)
        s = { ...d(), ...v };
}
catch (e) { }
;
const safe = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const save = () => { try {
    localStorage.setItem(KEY, JSON.stringify(s));
}
catch (e) { } };
const magic = n => s.magic = Math.max(0, Math.min(10, s.magic + n));
