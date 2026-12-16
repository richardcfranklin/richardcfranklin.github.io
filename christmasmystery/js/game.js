const $ = id => document.getElementById(id), btn = (t, a) => `<button data-act="${a}">${safe(t)}</button>`, B = (t, a) => btn(t, a);
let timer = null;
const rooms = { library: ['Library', 'BG-03'], potions: ['Potions Classroom', 'BG-04'], courtyard: ['Snowy Courtyard', 'BG-05'], astronomy: ['Astronomy Tower', 'BG-06'] };
const clues = [['The Unclaimed Letter', 'An additional Hogwarts invitation arrived with ours. Its recipient is unknown.', 'Arrival'], ['The Clock Emblem', 'Mirror briefly reflected a different Christmas room. A clock with an extra mark is engraved on reverse.', 'Library'], ['The Transfer Tonic', 'Warmth moved from one cup to another. The first cup became cold.', 'Potions Classroom'], ["Peeves’ Peculiar Visitor", 'An unfamiliar figure was searching for a particular voice or song.', 'Courtyard'], ['An Impossible Observation', 'The Astronomy chart recorded a thirteenth observation during a twelve-part cycle. Something similar was recorded in 1891.', 'Astronomy Tower'], ['Cooperative Magic', 'Professor Flitwick demonstrated that willing, coordinated participation can stabilize an enchantment.', 'Great Hall']];
function clue(n) { s.journal['C0' + n] = [...clues[n - 1]]; }
function item(id, name, desc, source) { s.inventory[id] = { name, desc, source }; }
function complete(id) { if (!s.done.includes(id)) {
    s.done.push(id);
    magic(1);
} go('hub'); }
function go(stage) { clearTimeout(timer); if (s.stage === 'chimes' && stage !== 'chimes')
    stopBellSequence(); s.stage = stage; render(); }
function talk(lines, next, bg = s.bg) { s.queue = lines; s.line = 0; s.next = next; s.bg = bg; go('dialogue'); }
const L = (who, text) => [who, text];
const part = (i, a, b) => SCRIPT[i].slice(a, b);
function panel(title, body) { return `<div class="panel"><h2>${title}</h2>${body}</div>`; }
function has(x) { return s.results.find(r => r.specialty === x); }
function hint(id) { s.hints[id] = (s.hints[id] || 0) + 1; render(); }
function startRoom(id) { s.loc = id; s.bg = rooms[id][1]; if (s.done.includes(id)) {
    go('revisit');
    return;
} if (id === 'library')
    talk([L('NARRATOR', 'Shelves rise into the shadows. Somewhere among them a book gives a tiny sneeze.'), ...part(2, 0, 2)], 'library'); if (id === 'potions')
    talk([L('NARRATOR', 'The stone classroom smells of herbs and warm brass. A row of stoppered bottles waits on the bench.'), ...part(3, 0, 3)], 'potions'); if (id === 'courtyard')
    talk([L('NARRATOR', 'Snow lies along the cloister arches. Somewhere a suit of armour is humming through its visor.'), ...part(4, 0, 1), L('PEEVES', "Oh, splendid! New people to annoy. Tell me, little witches and wizards. Has old McGonagall given you the speech about behaving yourselves?")], 'peeves0'); if (id === 'astronomy')
    talk(part(5, 0, 1), 'astronomy'); }
const letterText = SOURCE[0].split('PROP-002 — actual letter text:\n')[1].split('\n[Three notes')[0];
function letter(choice) { if (s.letterChoice)
    return; s.letterChoice = choice; s.letterContentsKnown = choice === 'opened'; s.facultyTrust = choice === 'reported' ? 1 : 0; s.sealInspected = !!s.sealInspected || choice !== 'concealed'; clue(1); item('letter', 'Extra invitation', s.letterContentsKnown ? letterText : 'An old sealed envelope with no legible recipient.', 'Arrival'); talk(choice === 'reported' ? [SCRIPT[0][3], L('SEAL', 'The old wax seal bears a clock with an extra mark.'), SCRIPT[0][4]] : choice === 'opened' ? [L('SEAL', 'The old wax seal bears a clock with an extra mark.'), SCRIPT[0][5], L('LETTER', letterText), SCRIPT[0][6]] : part(0, 7, 8), 'welcome', choice === 'reported' ? 'BG-02' : 'BG-01'); }
function questionFor(i, q) { return QUESTIONS[(i * 2 + q * 3) % QUESTIONS.length]; }
function sortingOrder(i, q) { s.sortOrders ??= {}; const key = i + ':' + q; let a = s.sortOrders[key]; if (!Array.isArray(a) || a.length !== 4 || new Set(a).size !== 4 || a.some(v => !Number.isInteger(v) || v < 0 || v > 3)) {
    a = [0, 1, 2, 3];
    for (let j = 3; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1));
        [a[j], a[k]] = [a[k], a[j]];
    }
    s.sortOrders[key] = a;
    save();
} return a; }
function dialogueNav() { return '<div class="dialogueNav"><button data-act="prev" title="Previous line" aria-label="Previous line" ' + (s.line === 0 ? 'disabled' : '') + '>←</button><button data-act="replay" title="Replay current line" aria-label="Replay current line">↻</button><span aria-live="polite">' + (s.line + 1) + ' / ' + s.queue.length + '</span><button data-act="next" title="Continue" aria-label="Continue">→</button></div>'; }
const hatLines = Object.fromEntries([...SOURCE[1].matchAll(/^HAT-([A-Z0-9-]+) (.+)$/gm)].map(m => [m[1], m[2]]));
const strengths = [...SOURCE[1].matchAll(/^ST-\d+ (.+)$/gm)].map(m => m[1]);
function pick(h, text) { let i = s.student; (s.answers[i] ??= []).push({ house: h, text }); if (++s.q < 3) {
    render();
    return;
} let counts = { E: 0, S: 0, W: 0, T: 0 }; s.answers[i].forEach(a => counts[a.house]++); let tied = Object.keys(counts).filter(k => counts[k] === Math.max(...Object.values(counts))); let house = [...s.answers[i]].reverse().find(a => tied.includes(a.house)).house; s.results[i] = { id: 'student-' + i, name: s.names[i], house, specialty: specialties[i % 6], strength: strengths[i] }; go('reveal'); }
const objects = [
    [
        "quill",
        "Quill",
        42,
        59,
        "Kindly stop staring.",
        "✒"
    ],
    [
        "hourglass",
        "Hourglass",
        76,
        44,
        "The sand flows upward.",
        "⌛"
    ],
    [
        "mirror",
        "Mirror",
        23,
        43,
        "A warmly lit Christmas room appears, then fades.",
        "◉"
    ],
    [
        "book",
        "Book",
        12,
        53,
        "A catalogue of ordinary books.",
        "▤"
    ],
    [
        "candle",
        "Candle",
        55,
        39,
        "A candle has gone out, although there is no draft.",
        "♨"
    ],
    [
        "ink",
        "Ink bottle",
        0,
        0,
        "Ordinary writing ink.",
        ""
    ],
    [
        "armillary",
        "Armillary",
        0,
        0,
        "A model of the heavens.",
        ""
    ],
    [
        "specimen",
        "Specimen",
        0,
        0,
        "An unusual specimen, but not on the list.",
        ""
    ],
    [
        "scroll",
        "Scroll",
        32,
        65,
        "A list of overdue books.",
        "▧"
    ],
    [
        "telescope",
        "Telescope",
        0,
        0,
        "A small telescope beside the window.",
        ""
    ],
    [
        "revealer",
        "Secret text revealer",
        0,
        0,
        "A box of magical text revealer.",
        ""
    ],
    [
        "bow",
        "Christmas bow",
        0,
        0,
        "A festive ribbon above the desk.",
        ""
    ]
];
const potions = ['Warming Draught', 'Cooling Elixir', 'Transfer Tonic'];
const correct = [1, 2, 0];
function propIcon(id, fallback) { const shapes = { quill: '<path d="M9 49 Q7 16 45 4 Q46 34 12 44 M8 54 L36 16" fill="#e9d6ac" stroke="#473827" stroke-width="2"/>', hourglass: '<path d="M12 8 H44 L40 20 L29 30 L40 42 L44 54 H12 L16 42 L27 30 L16 20 Z" fill="#e7d2a2" stroke="#493823" stroke-width="3"/><path d="M19 47 H37 L28 35 Z" fill="#ad763e"/>', mirror: '<ellipse cx="28" cy="23" rx="18" ry="21" fill="#a7b8ba" stroke="#69533b" stroke-width="5"/><path d="M28 44 V57" stroke="#69533b" stroke-width="7"/>' }; return shapes[id] ? '<svg viewBox="0 0 56 60" width="44" height="48" aria-hidden="true">' + shapes[id] + '</svg>' : fallback; }
function libraryFinish() { if (s.found.length !== 6)
    return; s.inspectedObject = 'mirror'; go('mirrorEvent'); }
function potionFinish() { talk(part(3, 4, 6), 'transfer'); }
function astroFinish() { talk(part(5, 1, 2), 'starReveal'); }
const peevesChoices = [[["Yes. Especially around you.", 1, "Especially me? Oh, how lovely! I'm practically a subject of study!"], ["We were hoping you'd teach us how not to.", 2, "Apprentices! At last! This is going to be an excellent Christmas."], ["She didn't mention you at all.", -1, "DIDN'T MENTION ME? I'll have a word with her Christmas tree."]], [["Snape's chair, to sing whenever he sits down.", 2, "Ooooooh! Musical Snivelling! I like the way you think."], ["The staircases, to take people where they actually want to go.", 0, "How horribly sensible. Where's the entertainment in that?"], ["The Christmas pudding, so it never runs out.", 1, "Infinite pudding! Think of the opportunities for throwing it!"]], [["Help us discover who it is.", 1, "An investigation! With absolutely no permission whatsoever? Splendid."], ["Play a harmless trick and see how they react.", 2, "A scientific experiment involving mischief! My favorite kind."], ["Leave them alone. They sound rather upset.", 0, "Upset? Hmm. Suppose they did sound a bit miserable. Kept listening as though they expected someone to answer."]]];
function peevesPick(n, i) { let [t, v, r] = peevesChoices[n][i]; s.rapport += v; if (n === 2 && i === 2)
    s.keeperConcernExpressed = true; let q = [L('PEEVES', r)]; if (n === 1)
    q.push(...[SCRIPT[4][1], SCRIPT[4][3], SCRIPT[4][5]], L('PEEVES', `Didn't laugh, though. Didn't even tell me to be quiet. Just said, "That's not her voice." And then it moved on. Odd little creature.`)); if (n === 2) {
    q.push(...part(4, 6, 7), L('PEEVES', "Then it went on as if nothing had happened. Stole a whole minute from me, it did! And I've important things to do with my minutes."));
    s.peevesFavor = s.rapport >= 4;
    if (s.peevesFavor) {
        q.push(L('PEEVES', "Tell you what. Since you're such an entertaining collection of firsties, I'll let you in on a secret. There's an old passage near the library that the stranger keeps poking about in. If I discover anything else, you'll be the first to know."));
        s.journal.passage = ['A secret passage', 'The stranger visits an old passage near the library.', 'Courtyard'];
    }
    else
        q.push(L('PEEVES', s.rapport > 0 ? "Anyway, I'm off. There are Christmas decorations in desperate need of improvement." : "And don't think I'm telling you where it went! You can find that out yourselves, clever-clogs!"));
    clue(4);
} talk(q, n === 2 ? 'peevesDone' : 'peeves' + (n + 1)); }
function charms() { talk([SCRIPT[6][0], L('FLITWICK', "Many young witches and wizards imagine that powerful magic is simply a matter of one person casting a very powerful spell. But some enchantments work rather better when several people contribute. The trick is not to cast the loudest spell. It's to notice what everyone else is doing."), L('FLITWICK', "Let's see whether you can manage a simple cooperative levitation charm. Everyone must take part.")], 'charms', 'BG-02'); }
function physical(outcome) { if (s.physical)
    return; s.physical = outcome; s.contributions = (s.physicalParticipants || []).map(i => ({ id: 'student-' + i, name: s.names[i], participation: 'GM confirmed' })); clue(6); if (outcome === 'success') {
    magic(1);
    item('charm', 'Protective charm', 'A one-use cooperative charm.', 'Charms');
} talk([L('FLITWICK', outcome === 'success' && (s.physicalParticipants || []).length === s.names.length ? "Splendid! Absolutely splendid! Did you notice what happened? Each of you contributed something small, and together you sustained something none of you needed to manage alone." : "An excellent first attempt! These things take practice. The important thing is that you worked together. We can consider the lesson complete."), L('FLITWICK', "Cooperative enchantments are rather extraordinary in that respect. When the participants contribute willingly and respond to one another, the whole charm becomes more stable. Remember that. It may prove useful someday."), SCRIPT[6][1], L('FLITWICK', "There have been one or two rather peculiar irregularities in the castle's enchantments today. Nothing for you to worry about, I'm sure."), L('FLITWICK', "Ah! Supper! Off you go, then. I recommend the treacle tart, if you can get to it before Professor Dumbledore.")], 'supper'); }
function supper() { talk([SCRIPT[7][0], SCRIPT[7][1], ...(s.peevesFavor ? [L('DUMBLEDORE', 'I did notice a suit of armour wearing a particularly fetching Christmas bonnet.'), SCRIPT[7][2]] : []), SCRIPT[7][3], L('DUMBLEDORE', 'Wherever your adventures may take you, tonight there is a place for you here. Merry Christmas.')], 'chimes', 'BG-02'); }
function afterBell() { s.clockPhase = 'extracting'; s.journal.bell = ['The Thirteenth Bell', 'The castle bells rang thirteen times. Immediately afterward, Hogwarts began changing.', 'Great Hall']; talk([L('DUMBLEDORE', 'No.'), ...part(7, 4, 7), L('NARRATOR', 'The extra letter trembles. Its seal glows.'), L('UNKNOWN VOICE', 'There you are. Again. Just once more.'), ...part(7, 7, 9)], 'end', 'BG-02'); }
function next() { if (s.line + 1 < s.queue.length) {
    s.line++;
    render();
    return;
} let n = s.next; if (n === 'welcome')
    talk(part(1, 0, 5), 'sorting', 'BG-02');
else if (n === 'peeves2') {
    clue(4);
    go(n);
}
else if (n === 'peevesDone')
    complete('courtyard');
else if (n === 'supper')
    supper();
else if (n === 'chimes') {
    go(n);
    act('ring');
}
else
    go(n); }
function render() { save(); let st = s.stage, bg = s.bg, html = ''; if (st === 'setup') {
    bg = 'BG-01';
    html = panel('Hogwarts Christmas', `<p>The Thirteenth Bell · Full adventure</p><div class="roster">${s.names.map((n, i) => `<label>${i + 1}. <input data-name="${i}" value="${safe(n)}" maxlength="28">${B('×', 'remove:' + i)}</label>`).join('')}</div>${B('Add student', 'add')}${B('Begin adventure', 'begin')}`);
}
else if (st === 'dialogue') {
    let [who, t] = s.queue[s.line];
    html = `${speakerArt(who, bg)}${bg === 'DC-HOME' && s.line === 1 ? owlArt() : ''}${who === 'LETTER' ? envelope() : who === 'SEAL' ? `<div class="bellLetter">${emblem()}</div>` : ''}${s.clockPhase === 'extracting' && who === 'UNKNOWN VOICE' && s.next === 'end' ? `<div class="bellLetter">${envelope()}${vi('effects/FX-05_SealGlow.png', 'sealGlow')}${s.inventory.mirror ? vi('props/library/OBJ-LIB-03_Mirror_Fading.png', 'bellMirror', 'Clouded reflection') : ''}</div>` : ''}<div class="dialogue"><strong>${safe(who)}</strong><p>${safe(t)}</p>${dialogueNav()}</div>`;
    speech(t, who);
}
else if (st === 'delivery')
    html = panel('The letters have arrived!', `${owlArt(true)}<p>Your owl has arrived at the window with ${s.names.length} invitations and one extra envelope.</p><p class="gmCue">Game Master: distribute the physical letters.</p><details><summary>Read a Hogwarts invitation</summary><div class="rcInvitation"><h3>Hogwarts School of Witchcraft and Wizardry</h3><p>Dear ${safe(s.names[0])},</p><p>It is my considerable pleasure to invite you to Hogwarts for a rather extraordinary Christmas Eve.</p><p>Before beginning your formal magical education, you and your fellow students are invited to attend a special Christmas orientation, during which you will be Sorted, introduced to some of our most distinguished professors, and given an opportunity to discover a little of the magic that awaits you.</p><p>A Christmas supper will follow in the Great Hall.</p><p>No previous magical experience is necessary. Curiosity, however, is strongly encouraged.</p><p>We have saved you a place at our table.</p><p>Yours sincerely,<br>Albus Dumbledore, Headmaster</p><p>P.S. Do try to arrive before supper. The pudding has a rather unfortunate habit of disappearing.</p></div></details>${B('Letters delivered', 'delivered')}`);
else if (st === 'letter')
    html = panel(s.names.length === 6 ? 'The seventh letter' : 'The extra letter', `${envelope()}<p>One envelope has no name.</p>${B('Examine wax seal', 'inspectSeal')}${B('Report to Dumbledore', 'letter:reported')}${B('Open and investigate', 'letter:opened')}${B('Keep it safe and say nothing', 'letter:concealed')}`);
else if (st === 'sorting') {
    bg = 'BG-02';
    let q = questionFor(s.student, s.q);
    html = panel(safe(s.names[s.student]), `<img class="hat" src="assets/characters/hat-seated.png"><p>${safe(hatLines['INTRO-' + String(s.student + 1).padStart(2, '0')] || '')}</p><h3>${safe(q.q)}</h3>${sortingOrder(s.student, s.q).map(i => B(q.opts[i][0], 'answer:' + i)).join('')}<small>Question ${s.q + 1}/3</small>`);
}
else if (st === 'reveal') {
    let r = s.results[s.student];
    html = panel(safe(r.name), `<img class="hat revealHat" src="assets/characters/hat-seated.png" alt="Sorting Hat"><h1 style="color:${H[r.house].color}">${H[r.house].name}</h1><p>${safe(hatLines[H[r.house].name] || '')}</p><p>${safe(r.strength)}</p><p>Specialty: ${r.specialty}</p>${B('Continue', 'student')}`);
}
else if (st === 'hub') {
    bg = 'BG-02';
    html = panel('Explore Hogwarts', `<p>${s.results.map(r => safe(r.name) + ' · ' + H[r.house].name).join(' / ')}</p><div class="roomgrid">${Object.entries(rooms).map(([id, [name, b]]) => `<button data-act="room:${id}"><img src="${asset(b)}">${name}${s.done.includes(id) ? ' ✓' : ''}</button>`).join('')}</div><p>Clock Tower · closed</p>${Object.keys(rooms).every(k => s.done.includes(k)) ? B('Attend Charms practical', 'charms') : '<p>Explore all four rooms before the practical.</p>'}`);
}
else if (st === 'library') {
    html = `${libraryArt()}<div class="dialogue"><strong>Find the quill, hourglass, mirror, telescope, text revealer and Christmas bow · ${s.found.length}/6</strong>${inspectedArt()}<p>${safe(s.feedback || 'Inspect objects in the room.')}</p>${B('Hint', 'hint:library')}${has('Ancient Runes') ? B('Ask ' + has('Ancient Runes').name + ' to inspect the shelves', 'hint:library') : ''}${B('Return to map', 'hub')}${s.found.length === 6 ? B('Inspect mirror', 'libraryFinish') : ''}</div>`;
}
else if (st === 'mirrorEvent') {
    html = panel('The tarnished mirror', inspectedArt() + '<p>The reflection changes to a Christmas room that is not the library.</p>' + B('Observe reflection and turn the mirror over', 'mirrorTurn'));
}
else if (st === 'mirror') {
    html = panel('The tarnished mirror', `<div class="relicPair">${mirrorReverse()}${s.sealInspected ? envelope() : ''}</div><p>A tiny clock is engraved on the back. Above its dial is a curious extra mark.</p>${B('Inspect letter seal', 'inspectSeal')}${s.sealInspected ? '<p>The seal bears the same clock emblem.</p>' : ''}${B('Check the historical catalogue', 'catalogue')}${s.catalogueKnown ? '<p>Mirror, silver. Donated circa 1892. M. Vale. Enchantment unclassified.</p>' : ''}${B('Borrow mirror', 'borrow')}${B('Leave mirror here', 'leave')}`);
}
else if (st === 'potions') {
    html = panel('The mislabeled bottles', `<p>Each potion appears once. Cooling Elixir leaves exterior frost. Warming Draught alone keeps the brass strip WARM. Transfer Tonic does neither in a sealed bottle.</p><div class="bottles">${potions.map((p, i) => `<div>${potionBottle(i)}${B('Inspect bottle ' + 'ABC'[i], 'inspectBottle:' + i)}<select data-bottle="${i}"><option value="">Identify potion</option>${potions.map((v, j) => `<option value="${j}" ${String(s.bottles[i]) === String(j) ? 'selected' : ''}>${v}</option>`).join('')}</select></div>`).join('')}</div><p>${safe(s.feedback || '')}</p>${B('Check labels', 'checkPotions')}${B('Hint', 'hint:potions')}${has('Potions') ? B('Ask ' + has('Potions').name + ' to examine the frost', 'specialtyFrost') : ''}${B('Return to map', 'hub')}`);
}
else if (st === 'transfer')
    html = panel('Transfer Tonic', `${transferArt()}<p>The warmth has moved, not been created.</p>${B('Continue', 'transferDone')}`);
else if (st.startsWith('peeves')) {
    let n = +st.slice(-1);
    html = panel(['Has McGonagall told you to behave yourselves?', 'If you could enchant one thing in the castle for Christmas, what would it be?', 'What should Peeves do about the mysterious stranger?'][n], `<img class="choiceSprite" src="assets/characters/peeves.png" alt="Peeves">` + peevesChoices[n].map(([t], i) => B(t, 'peeves:' + n + ':' + i)).join(''));
}
else if (st === 'astronomy' || st === 'starReveal') {
    let reveal = st === 'starReveal';
    html = panel('Christmas observation exercise — Professor Sinistra', `${astronomyArt(reveal)}${reveal ? '<p>An extra interval recorded between the close of one cycle and the beginning of the next. Observation inconsistent with ordinary temporal measurement. December 1891.</p>' + B('Continue', 'starDone') : `<p>Check Professor Sinistra’s instrument: complete observation 12 using the repeating pattern. ${safe(s.feedback || '')}</p>${['Large gold', 'Medium silver', 'Small copper'].map((t, i) => starAnswer(i, t)).join('')}${B('Hint', 'hint:astronomy')}${has('Astronomy') ? B('Consult ' + has('Astronomy').name, 'hint:astronomy') : ''}${B('Return to map', 'hub')}`}`);
}
else if (st === 'charms')
    html = panel('Cooperative levitation', `${featherArt()}<p>Keep a balloon aloft for 30 seconds. Invite everyone to contribute once. Gentle taps only; clear a safe area. Seated alternative: pass a soft object or coordinate gestures.</p><h1 id="countdown">${s.remaining ?? 30}</h1>${B('Start 30-second timer', 'timer')}${B('Retry', 'retry')}<p>GM: confirm only actual participants, then record the result in the hidden panel.</p>${s.names.map((n, i) => B(((s.physicalParticipants || []).includes(i) ? '✓ ' : '') + n, 'physicalParticipant:' + i)).join('')}`);
else if (st === 'chimes') {
    html = panel('Christmas bells', `<h1 id="chimeCount">${bellCaption(s.chimeCount || 0)}</h1><p id="bellStatus" role="status">The Christmas bells…</p>${B('Enable sound / restart chimes', 'ring')}${B('Continue with silent captions', 'bellSilent')}${B('GM: equivalent bell reveal', 'afterBell')}`);
}
else if (st === 'end')
    html = panel('The Thirteenth Bell', '<h3>Christmas is slipping away.</h3><p>End of Act I</p>');
else if (st === 'revisit')
    html = panel(rooms[s.loc][0], `<p>${s.loc === 'courtyard' ? 'Peeves remembers your conversation.' : s.loc === 'library' ? 'The mirror exhibition has been restored.' : s.loc === 'potions' ? 'Snape is investigating the warming charms.' : 'The chart has returned to normal.'}</p>${s.loc === 'library' ? B('Inspect the mirror and catalogue', 'mirrorRevisit') : ''}${B('Return to map', 'hub')}`); $('scene').style.backgroundImage = `url('${asset(bg)}')`; $('scene').classList.toggle('cold', s.clockPhase === 'extracting' && !['MARA', 'ELSPETH'].includes(s.stage === 'dialogue' ? s.queue[s.line]?.[0] : '')); $('game').innerHTML = html; $('voice').textContent = s.voice ? 'Voice on' : 'Voice off'; $('magic').textContent = 'Castle Magic ' + s.magic + '/10'; updateGMStatus(); }
function act(a) { let [k, x, y] = a.split(':'); switch (k) {
    case 'add':
        if (s.names.length < 10)
            s.names.push('Student ' + (s.names.length + 1));
        render();
        break;
    case 'remove':
        if (s.names.length > 3)
            s.names.splice(+x, 1);
        render();
        break;
    case 'begin': {
        clearGMHistory();
        let names = s.names.map((n, i) => n.trim() || 'Student ' + (i + 1)), voice = s.voice, cacheClues = s.cacheClues;
        s = { ...d(), names, voice, cacheClues };
        talk(part(0, 0, 2), 'delivery', 'DC-HOME');
        break;
    }
    case 'next':
        if (s.stage === 'dialogue')
            next();
        break;
    case 'prev':
        if (s.stage === 'dialogue' && s.line > 0) {
            s.line--;
            render();
        }
        break;
    case 'replay':
        if (s.stage === 'dialogue' && s.queue[s.line])
            speech(s.queue[s.line][1], s.queue[s.line][0]);
        break;
    case 'delivered':
        talk(part(0, 2, 3), 'letter', 'BG-01');
        break;
    case 'letter':
        letter(x);
        break;
    case 'answer': {
        if (s.stage !== 'sorting' || !questionFor(s.student, s.q).opts[+x])
            break;
        let [t, h] = questionFor(s.student, s.q).opts[+x];
        pick(h, t);
        break;
    }
    case 'student':
        s.student++;
        s.q = 0;
        if (s.student >= s.names.length)
            talk(part(1, 5, 10), 'hub');
        else
            go('sorting');
        break;
    case 'room':
        s.feedback = '';
        s.inspectedObject = null;
        startRoom(x);
        break;
    case 'hub':
        if (s.results.length === s.names.length)
            go('hub');
        break;
    case 'object': {
        let o = objects.find(o => o[0] === x);
        if (!o)
            break;
        s.inspectedObject = x;
        s.feedback = o[4] + (x === 'quill' ? " Pince: Yes. That one has always had a rather unpleasant temperament." : x === 'hourglass' ? " Pince: An interesting little enchantment. Entirely useless for keeping accurate time, of course." : '');
        if (['quill', 'hourglass', 'mirror', 'telescope', 'revealer', 'bow'].includes(x) && !s.found.includes(x))
            s.found.push(x);
        render();
        break;
    }
    case 'libraryFinish':
        libraryFinish();
        break;
    case 'mirrorTurn':
        s.mirrorReflectionSeen = true;
        s.mirrorEmblemSeen = true;
        clue(2);
        if (s.sealInspected) {
            s.emblemMatchKnown = true;
            s.journal.C02[1] += ' The design matches the seal on the extra letter.';
        }
        talk([L('PINCE', 'Good heavens. That was not this room. It usually reflects nothing more remarkable than the dust on my shelves.'), L('NARRATOR', 'A tiny clock is engraved on the back. Above its dial is a curious extra mark.'), SCRIPT[2][4]], 'mirror');
        break;
    case 'mirrorRevisit':
        go('mirror');
        break;
    case 'seal':
        s.sealInspected = true;
        s.feedback = 'The seal bears a clock with an extra mark.';
        if (s.journal.C02)
            s.journal.C02 = [clues[1][0], clues[1][1] + ' It resembles the seal on the extra invitation.', clues[1][2]];
        render();
        break;
    case 'catalogue':
        s.catalogueKnown = true;
        s.journal.catalogue = ['Catalogue entry', 'Mirror, silver. Donated circa 1892. M. Vale. Enchantment unclassified.', 'Library'];
        render();
        break;
    case 'borrow':
        s.mirrorBorrowed = true;
        s.mirrorLocation = 'party';
        item('mirror', 'Tarnished mirror', 'A historical enchanted mirror bearing a clock emblem.', 'Library');
        talk([L('PINCE', 'Very well. I shall put your names in the loan ledger. Do bring it back in one piece.')], 'libraryDone');
        break;
    case 'leave':
        s.mirrorBorrowed = false;
        s.mirrorLocation = 'library';
        delete s.inventory.mirror;
        talk([L('PINCE', 'Sensible enough. I shall keep it at my desk if you need another look.')], 'libraryDone');
        break;
    case 'checkPotions':
        if (s.bottles.includes('') || new Set(s.bottles.map(String)).size !== 3) {
            s.feedback = 'Use each potion name once before submitting.';
            render();
            break;
        }
        if (s.bottles.every((v, i) => v !== '' && +v === correct[i]))
            potionFinish();
        else {
            s.feedback = 'No. The old labels are all wrong. The frost and the WARM strip are evidence. The old labels are not.';
            render();
        }
        break;
    case 'transferDone':
        clue(3);
        talk([SCRIPT[3][6], SCRIPT[3][8], SCRIPT[3][9]], 'potionsDone');
        break;
    case 'peeves':
        peevesPick(+x, +y);
        break;
    case 'star':
        if (+x === 2)
            astroFinish();
        else {
            s.feedback = 'Examine the repeating groups of three observations.';
            render();
        }
        break;
    case 'starDone':
        clue(5);
        talk(part(5, 2, 4), 'astroDone');
        break;
    case 'hint': {
        let n = s.hints[x] = (s.hints[x] || 0) + 1;
        s.feedback = ({ library: ['Look on shelves as well as the desk.', 'Look by the window, above the desk, and on the right-hand shelves.', 'The quill is on the desk, the telescope by the window, the bow above the desk, and the mirror, hourglass and revealer on the right-hand shelves.'], potions: ['Inspect the glass and test strips.', 'A has frost, so it is Cooling Elixir; C has a WARM strip.', 'C is Warming Draught; B is Transfer Tonic.'], astronomy: ['Compare the first three with the next three.', 'Repeat large, medium, small.', 'Position 12 is small copper.'] }[x] || ['Ask the professor.'])[Math.min(n - 1, 2)];
        render();
        break;
    }
    case 'charms':
        if (Object.keys(rooms).every(k => s.done.includes(k)) && [1, 2, 3, 4, 5].every(n => s.journal['C0' + n]))
            charms();
        break;
    case 'timer': {
        clearTimeout(timer);
        s.remaining = 30;
        function tick() { if (s.stage !== 'charms')
            return; $('countdown').textContent = s.remaining; save(); if (s.remaining > 0) {
            s.remaining--;
            timer = setTimeout(tick, 1000);
        } }
        tick();
        break;
    }
    case 'retry':
        s.remaining = 30;
        clearTimeout(timer);
        talk([L('FLITWICK', "Oh, very nearly! Remember, pay attention to where the others are. A good enchantment doesn't require everyone to do the same thing at the same time.")], 'charms');
        break;
    case 'physical':
        if (s.stage === 'charms')
            physical(x);
        break;
    case 'ring':
        if (s.stage === 'chimes')
            startBellSequence(false);
        break;
    case 'bellSilent':
        if (s.stage === 'chimes')
            startBellSequence(true);
        break;
    case 'afterBell':
        if (s.stage === 'chimes') {
            stopBellSequence();
            clearTimeout(timer);
            afterBell();
        }
        break;
    case 'override':
        if (s.done.includes(x))
            break;
        if (x === 'library') {
            s.found = ['quill', 'hourglass', 'mirror', 'telescope', 'revealer', 'bow'];
            s.bg = 'BG-03';
            libraryFinish();
        }
        if (x === 'potions') {
            s.bottles = [...correct];
            s.bg = 'BG-04';
            potionFinish();
        }
        if (x === 'astronomy') {
            s.bg = 'BG-06';
            astroFinish();
        }
        break;
    case 'magic':
        magic(+x);
        render();
        break;
    case 'journal':
    case 'inventory':
        $('ledger').hidden = false;
        $('ledger').innerHTML = '<h2>' + k + '</h2>' + Object.values(k === 'journal' ? s.journal : s.inventory).map(v => Array.isArray(v) ? `<h3>${safe(v[0])}</h3><p>${safe(v[1])}</p><small>${safe(v[2])}</small>` : `<h3>${safe(v.name)}</h3><p>${safe(v.desc)}</p><small>${safe(v.source)}</small>`).join('') + (s.inventory.letter ? B('Inspect wax seal', 'inspectSeal') + (!s.letterContentsKnown ? B('Read letter', 'readLetter52') : '') : '') + (s.journal.C05 && (s.sealInspected || s.mirrorEmblemSeen) ? B('Compare chart and clock mark', 'compareChart') : '') + B('Close', 'closeLedger');
        break;
    case 'closeLedger':
        $('ledger').hidden = true;
        break;
    case 'gm':
        if (x === 'jump') {
            gmJump();
            break;
        }
        if (x === 'bellTest') {
            previewBells();
            break;
        }
        $('gmPanel').hidden = !$('gmPanel').hidden;
        updateGMStatus();
        break;
    case 'readLetter52':
        s.letterContentsKnown = true;
        item('letter', s.letterRecipientKnown ? 'Extra invitation — Elspeth' : 'Extra invitation', s.letterRecipientKnown ? letterText.replace('______', 'Elspeth') : letterText, 'Arrival');
        save();
        $('ledger').hidden = false;
        $('ledger').innerHTML = '<h2>Letter</h2><p>' + safe(s.inventory.letter.desc) + '</p>' + B('Close', 'closeLedger');
        break;
    case 'inspectSeal':
        s.sealInspected = true;
        s.journal.seal = ['Wax seal', 'A clock face with a small mark above its dial.', 'Extra invitation'];
        if (s.mirrorEmblemSeen) {
            s.emblemMatchKnown = true;
            s.journal.match = ['Matching marks', 'The seal and mirror bear the same design.', 'Comparison'];
        }
        save();
        $('ledger').hidden = false;
        $('ledger').innerHTML = '<h2>Wax seal</h2>' + emblem() + (s.mirrorEmblemSeen ? mirrorReverse() : '') + '<p>The seal shows a clock face with a small mark above its dial. It is unlike the crest on your other invitations.</p>' + B('Return', 'closeLedger');
        break;
    case 'specialtyFrost': {
        let r = has('Potions');
        if (r) {
            s.specialtyAssistance ??= {};
            s.specialtyAssistance.frost = r.id;
            s.feedback = r.name + '’s careful examination draws attention to the frost on Bottle A. Only Cooling Elixir produces persistent frost. The WARM strip on C identifies Warming Draught; B is the remaining potion.';
            render();
        }
        break;
    }
    case 'inspectBottle':
        s.feedback = 'Bottle ' + 'ABC'[+x] + ': ' + (['Frost crystals remain on the outside of the sealed glass. Strip: COLD.', 'Dry glass; strip: ROOM.', 'Dry glass; strip: WARM.'][+x]);
        render();
        break;
    case 'compareCups':
        s.transferCompared = true;
        s.journal.transfer = ['Possible connection', 'The gain in one cup came at the expense of the other.', 'Potions'];
        render();
        break;
    case 'saveAnnotation':
        s.chartAnnotationSaved = true;
        s.journal.annotation = ['Astronomy annotation', 'An extra interval recorded in December 1891.', 'Astronomy'];
        render();
        break;
    case 'compareChart':
        if (s.journal.C05 || s.stage === 'starReveal') {
            s.chartEmblemCompared = true;
            s.journal.chartMatch = ['Possible connection', 'Twelve ordinary positions, and something extra. The resemblance is striking, though it proves very little by itself.', 'Astronomy'];
            save();
            $('ledger').hidden = false;
            $('ledger').innerHTML = '<h2>Compare observations</h2>' + astronomyArt(true) + emblem() + B('Return', 'closeLedger');
        }
        break;
    case 'physicalParticipant':
        s.physicalParticipants ??= [];
        if (s.physicalParticipants.includes(+x))
            s.physicalParticipants = s.physicalParticipants.filter(i => i !== +x);
        else
            s.physicalParticipants.push(+x);
        render();
        break;
    case 'voice':
        s.voice = !s.voice;
        $('voice').textContent = s.voice ? 'Voice on' : 'Voice off';
        if (!s.voice && window.speechSynthesis)
            speechSynthesis.cancel();
        save();
        break;
    case 'pause':
        clearTimeout(timer);
        stopBellSequence();
        stopBellPreview();
        gmNotice('Audio and timer stopped. Restart the current effect when ready.');
        if (window.speechSynthesis)
            speechSynthesis.cancel();
        break;
    case 'checkpoint':
        try {
            localStorage.setItem(KEY + '_checkpoint', JSON.stringify(s));
            gmNotice('Checkpoint saved.');
        }
        catch (e) {
            gmNotice('Checkpoint could not be saved.');
        }
        break;
    case 'restore': {
        let v = localStorage.getItem(KEY + '_checkpoint');
        if (v && confirm('Restore checkpoint?')) {
            stopBellSequence();
            s = JSON.parse(v);
            go(s.stage);
            gmNotice('Checkpoint restored.');
        }
        else if (!v)
            gmNotice('No saved checkpoint yet.');
        break;
    }
    case 'reset':
        if (confirm('Restart adventure?')) {
            clearGMHistory();
            stopBellSequence();
            s = { ...d(), names: s.names, cacheClues: s.cacheClues };
            go('setup');
        }
        break;
    case 'fullscreen':
        document.documentElement.requestFullscreen?.();
        break;
} }
const oldNext = next;
next = function () { if (s.line === s.queue.length - 1 && s.next === 'libraryDone') {
    complete('library');
    return;
} if (s.line === s.queue.length - 1 && s.next === 'potionsDone') {
    complete('potions');
    return;
} if (s.line === s.queue.length - 1 && s.next === 'astroDone') {
    complete('astronomy');
    return;
} oldNext(); };
document.addEventListener('click', e => { let b = e.target.closest('[data-act]'); if (b && !b.disabled) {
    if (e.isTrusted)
        unlockBellAudio();
    if (e.detail > 1 && ['next', 'prev', 'replay'].includes(b.dataset.act))
        return;
    act(b.dataset.act);
} });
document.addEventListener('input', e => { if (e.target.dataset.name !== undefined) {
    s.names[+e.target.dataset.name] = e.target.value;
    save();
} if (e.target.dataset.bottle !== undefined) {
    s.bottles[+e.target.dataset.bottle] = e.target.value;
    save();
} });
document.addEventListener('keydown', e => { if (e.key === 'F8') {
    e.preventDefault();
    act('gm');
} });
render();
