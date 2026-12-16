/* Encounter integration — ordered installation of the existing RC3.2 runtime.
 * Sections deliberately retain fallback chains and render calls to avoid changing save, GM,
 * or progression behavior. Authoritative dialogue, registry and Library roster are defined in
 * story.js, authorized.js, assets.js, game.js and later.js.
 */
/* 1. Memory comparison, separation and cold-room staging. */
// A matched pair of schematic experimental panels is a temporary substitute for the absent exact comparison artwork.
const diffLabels = ['Song recollection', 'Festive wreath', 'Written test log'];
function memoryTestRC() { let found = s.diffRC || []; return panel('Compare the two experiments', `<p>Both tests began with a remembered song, an empty vessel and a glowing wreath. Find exactly three differences in the results. Tap either panel.</p><div class="rcCompare">${[0, 1].map(i => `<div class="rcExperiment"><h3>Test ${i ? 'B — offered willingly' : 'A — taken without permission'}</h3><button class="rcThought" data-act="rcdiff:0" aria-pressed="${found.includes(0)}">${i ? '♫ Song remembered' : '◌ Song unavailable'}</button><button class="rcWreath" data-act="rcdiff:1" aria-pressed="${found.includes(1)}">${i ? '✦ Festive charm steady' : '○ Festive charm faltered'}</button><div class="rcDesk"><span aria-hidden="true">♙</span><button data-act="rcdiff:same">♫<br>Memory vessel: song echo</button></div><button class="rcLog" data-act="rcdiff:2" aria-pressed="${found.includes(2)}">${i ? 'Offered — original retained' : 'Taken — original unavailable'}</button></div>`).join('')}</div><p>${found.length}/3 differences found. ${safe(s.feedback52 || '')}</p>${found.length === 3 ? '<p>Which test left the original with its owner?</p>' + B('Test A', 'rcconclude:0') + B('Test B', 'rcconclude:1') : ''}${B('Hint', 'rcdiffhint')}${s.diffAssistedRC ? '<p>GM: both vessels contain an echo; only Test B preserves the original.</p>' : ''}`); }
const renderRC = render;
render = function () { renderRC(); if (s.stage === 'v5_consent')
    $('game').innerHTML = memoryTestRC(); let cold = ['extracting', 'arrested'].includes(s.clockPhase); let bg = s.bg; if (cold && bg === 'BG-02')
    $('scene').style.backgroundImage = `url('${asset('DC-FROZEN-HALL')}')`; if (cold && bg === 'BG-03')
    $('scene').style.backgroundImage = `url('${asset('DC-FROZEN-LIB')}')`; if (cold && bg === 'BG-05')
    $('scene').style.backgroundImage = `url('${asset('DC-FROZEN-COURT')}')`; if (s.stage === 'dialogue' && s.queue[s.line]?.[2]?.startsWith('A2-06-CS01-'))
    $('scene').style.backgroundImage = `url('${mediaPath(RC + 'memories/DC-MEM-01_SistersChristmas.png')}')`; };
const actRC = act;
act = function (a) { if (s.stage === 'v5_consent' && (a.startsWith('rcdiff:') || a === 'rcdiffhint' || a.startsWith('rcconclude:') || a === 'v5:assist')) {
    let k = a.split(':')[1];
    s.diffRC ??= [];
    if (a === 'v5:assist') {
        s.diffRC = [0, 1, 2];
        s.diffAssistedRC = true;
        s.feedback52 = 'Review all three differences, then choose the test that preserves the original.';
    }
    else if (a === 'rcdiffhint') {
        s.diffHintRC = (s.diffHintRC || 0) + 1;
        s.feedback52 = ['Compare what is above the person.', 'Compare the wreath and the written test log.', 'The song, wreath and written log differ; the vessels match.'][Math.min(2, s.diffHintRC - 1)];
        if (s.diffHintRC >= 3)
            s.diffRC = [0, 1, 2];
    }
    else if (a.startsWith('rcdiff:')) {
        if (k === 'same')
            s.feedback52 = 'That detail is unchanged. An echo exists in both vessels.';
        else if (!s.diffRC.includes(+k) && [0, 1, 2].includes(+k)) {
            s.diffRC.push(+k);
            s.feedback52 = 'Difference found: ' + diffLabels[+k];
        }
        else
            s.feedback52 = 'Already found.';
    }
    else if (a.startsWith('rcconclude:')) {
        if (k === '1' && s.diffRC.length === 3) {
            finishPuzzle52('consent', !!s.diffAssistedRC);
            return;
        }
        else
            s.feedback52 = 'Both vessels contain echoes. Which person still remembers?';
    }
    render();
    save();
    return;
} if (a === 'v5:hintSeparate') {
    s.feedback52 = 'The original is the memory with the sisters and their invitation. Keep that apart; return the other two.';
    render();
    return;
} actRC(a); };
render();
/* 2. Evidence boards, Library hotspots, transfer teaching moment and scene effects. */
/* RC2 creative-director refinements. Existing state machine, IDs and hotfix audio remain authoritative. */
const RC2 = 'assets/rc2/';
const rc2Img = (name, cls = '', alt = '') => `<img src="${mediaPath(RC2 + name)}" class="${cls}" alt="${safe(alt)}" draggable="false">`;
const rc2Portraits = { DUMBLEDORE: 'dumbledore', MCGONAGALL: 'mcgonagall', SNAPE: 'snape', FLITWICK: 'flitwick', PINCE: 'pince', 'MADAM PINCE': 'pince', PEEVES: 'peeves', KEEPER: 'keeper' };
const rc2Line = () => s.stage === 'dialogue' ? s.queue?.[s.line] || [] : [];
const rc2Memory = () => String(rc2Line()[2] || '').startsWith('A2-06-CS01-');
const rc2MemoryWarm = () => rc2Memory() && rc2Line()[2] !== 'A2-06-CS01-11';
const rc2OldSpeaker = speakerArt;
speakerArt = function (who, bg) {
    const line = rc2Line(), text = line[1] || '', id = line[2] || '';
    // The sisters are already in the illustration. No speaker overlay, even when the name is revealed.
    if (rc2Memory())
        return '';
    if (who === 'SORTING HAT')
        return rc2Img('hat-seated.png', 'rc2Portrait rc2Hat', 'Sorting Hat resting on its stool');
    if (who === 'UNKNOWN FIGURE')
        return `<div class="rc2Reflection" role="img" aria-label="An indistinct shade in the mirror">${vi('props/library/OBJ-LIB-03_Mirror_Ordinary.png', 'rc2MirrorFrame')}${rc2Img('keeper.png', 'rc2MirrorGhost')}</div>`;
    let name = rc2Portraits[who];
    if (!name)
        return rc2OldSpeaker(who, bg);
    let variant = '', cls = 'rc2Portrait rc2-' + name;
    if (who === 'MCGONAGALL' && s.next === 'end' && s.clockPhase === 'extracting') {
        variant = '-bell-medium';
        cls += ' rc2ConcernMedium';
    }
    if (who === 'DUMBLEDORE' && id === 'A3-04-CS02-04') {
        variant = '-comic';
        cls += ' rc2Comic';
    }
    return rc2Img(name + variant + '.png', cls, who);
};
// The new opening stays behind the glass, with a single stable world-coordinate frame.
owlArt = function (perched = false) { if (perched)
    return ''; return `<div class="rc2World rc2OwlWorld" aria-label="The messenger owl approaches outside the window"><div class="rc2WindowClip"><div class="rc2OwlTrack">${[0, 1, 2].map(i => rc2Img('owl-' + i + '.png', 'rc2OwlFrame rc2Frame' + i)).join('')}</div></div>${rc2Img('window-bars.png', 'rc2WindowBars')}</div>`; };
// Consistent clock motif across envelope and engraved reverse.
emblem = () => rc2Img('seal-clock.png', 'emblem', 'Wax seal: clock with twelve marks and an extra diamond');
envelope = () => `<div class="letterArt">${rc2Img('envelope-clock.png', 'envelope', 'Extra invitation with clock seal')}</div>`;
mirrorReverse = () => `<div class="mirrorReverse rc2Reverse">${rc2Img('mirror-reverse.png', '', 'Clock with twelve marks and a diamond engraved on the mirror’s reverse')}</div>`;
// Library search uses a precomposed room: props are in the scene before any click; only hit targets are interactive.
const rc2Hotspots = [
    [
        "quill",
        0.572,
        0.492,
        0.063,
        0.087
    ],
    [
        "hourglass",
        0.821,
        0.469,
        0.035,
        0.097
    ],
    [
        "mirror",
        0.808,
        0.365,
        0.045,
        0.1
    ],
    [
        "scroll",
        0.307,
        0.508,
        0.065,
        0.078
    ],
    [
        "ink",
        0.46,
        0.507,
        0.032,
        0.063
    ],
    [
        "book",
        0.692,
        0.593,
        0.038,
        0.071
    ],
    [
        "armillary",
        0.066,
        0.429,
        0.041,
        0.087
    ],
    [
        "specimen",
        0.77,
        0.475,
        0.043,
        0.087
    ],
    [
        "candle",
        0.547,
        0.045,
        0.026,
        0.086
    ],
    [
        "telescope",
        0.25,
        0.435,
        0.049,
        0.115
    ],
    [
        "revealer",
        0.955,
        0.485,
        0.045,
        0.083
    ],
    [
        "bow",
        0.56,
        0.235,
        0.066,
        0.075
    ]
];
libraryArt = () => `<div class="searchboard rc2Search" aria-label="Search the illustrated Library for six enchanted objects">${rc2Hotspots.map(([id, x, y, w, h]) => { let name = objects.find(o => o[0] === id)[1], target = ['quill', 'hourglass', 'mirror', 'telescope', 'revealer', 'bow'].includes(id), found = s.found.includes(id), hint = target && !found && s.hints.library >= 2; return `<button class="hotspot artHotspot rc2Hotspot ${found ? 'rc2Found' : ''} ${hint ? 'hinted' : ''}" style="left:${100 * x}%;top:${100 * y}%;width:${100 * w}%;height:${100 * h}%" data-act="object:${id}" aria-label="Inspect ${safe(name)}${found ? ', already found' : ''}" ${found ? 'aria-pressed="true"' : ''}>${found ? '<span aria-hidden="true">✓</span>' : ''}</button>`; }).join('')}</div>`;
const rc2InspectOriginal = inspectedArt;
inspectedArt = function () { if (s.stage === 'library' && s.inspectedObject === 'mirror')
    return `<div class="inspection">${vi('props/library/OBJ-LIB-03_Mirror_Ordinary.png', '', 'Tarnished mirror')}</div>`; return rc2InspectOriginal(); };
// The clock already occupies the new chamber artwork; show no duplicate miniature in this room.
const rc2ClockOriginal = clockArt;
clockArt = function () { return s.bg === 'DC-CLOCK' ? '' : rc2ClockOriginal(); };
// Physical evidence board: tap a report/page, inspect it, then place it in a tray or chronological slot.
// Existing P52 answer keys and validation are unchanged. This replaces the repetitive per-row question UI.
const rc2BoardIds = ['triage', 'records'];
const rc2BoardLabels = { triage: ['Missing recollection', 'Failing festive charm', 'Unchanged'], records: ['1 · earliest', '2', '3', '4 · latest', 'School register', 'Object catalogue'] };
const rc2ReportTitles = ['Warming charm', 'Professor Flitwick', 'Castle doorway', 'Enchanted snowfall', 'Student witness', 'Professor McGonagall'];
// The short label identifies document type, not the correct category/chronological position.
const rc2ArchiveTitles = ['A · Safety record', 'B · Object catalogue', 'C · Experiment sheet', 'D · School register', 'E · Notebook leaf', 'F · Experiment sheet'];
const rc2ArchiveRefs = { H4: 'A', H6: 'B', H2: 'C', H5: 'D', H1: 'E', H3: 'F' };
const rc2Display = (id, t) => id === 'records' ? String(t).replace(/H[1-6]/g, m => rc2ArchiveRefs[m]) : t;
const rc2Short = (id, i) => id === 'triage' ? rc2ReportTitles[i] : rc2ArchiveTitles[i];
const rc2RecordText = (id, i) => id === 'records' ? P52[id].rows[i].text.replace(/^H[1-6] · /, '') : P52[id].rows[i].text;
const rc2Selected = id => { let v = s.boardSelectedRC2?.[id]; return Number.isInteger(v) && v >= 0 && v < 6 ? v : null; };
const rc2BoardBase = puzzle52;
function rc2EvidenceBoard(id) {
    const p = P52[id], a = p52(id), sel = rc2Selected(id), h = s.hint52?.[id] || 0, assist = s.reveal52 === id, labels = rc2BoardLabels[id], r = puzzleResult52(id), placed = Array.from({ length: 6 }, (_, i) => i).filter(i => Number.isInteger(a[i])).length, allPlaced = placed === 6, placementsValid = !r.missing.some(i => i < 6) && !r.wrong.some(i => i < 6), reviewed = !!s.boardReviewedRC2?.[id];
    const cards = Array.from({ length: 6 }, (_, i) => `<button class="rc2Document ${Number.isInteger(a[i]) ? 'rc2Filed' : ''}" data-act="rc2card:${id}:${i}" aria-pressed="${sel === i}" ${assist ? 'disabled' : ''}><small>${id === 'triage' ? 'Witness report' : 'Historical record'}</small><b>${safe(rc2Short(id, i))}</b><span>${Number.isInteger(a[i]) ? 'Filed · ' + safe(labels[a[i]]) : 'Inspect and place'}</span></button>`).join('');
    const slots = labels.map((label, j) => `<section class="rc2Tray ${s.boardWrongRC2?.[id]?.some(i => a[i] === j) ? 'rc2TrayReview' : ''}"><button class="rc2Slot" data-act="rc2place:${id}:${j}" ${sel === null || assist ? 'disabled' : ''} aria-label="Place selected document in ${safe(label)}"><b>${safe(label)}</b><small>${sel === null ? 'Select a document first' : 'Place selected document'}</small></button><div class="rc2TrayCards">${Array.from({ length: 6 }, (_, i) => i).filter(i => a[i] === j).map(i => `<button class="rc2MiniDoc" data-act="rc2card:${id}:${i}" aria-pressed="${sel === i}" ${assist ? 'disabled' : ''}>${safe(rc2Short(id, i))}</button>`).join('') || '<span class="rc2Empty">Empty</span>'}</div></section>`).join('');
    const detail = sel === null ? '<div class="rc2ReadPlaceholder"><span aria-hidden="true">✦</span><p>Select a document to read its contents, then choose where it belongs.</p></div>' : `<div class="rc2ReadPaper"><small>${id === 'triage' ? 'Hogwarts · witness account' : 'Hogwarts · historical collection'}</small><h3>${safe(rc2Short(id, sel))}</h3><p>${safe(rc2RecordText(id, sel))}</p>${Number.isInteger(a[sel]) && !assist ? B('Return to unfiled papers', 'rc2unfile:' + id + ':' + sel) : ''}</div>`;
    const conclusions = (reviewed || assist || allPlaced && Object.keys(a).some(k => +k >= 6)) ? `<div class="rc2Conclusions"><h3>${id === 'triage' ? 'What do these reports tell us?' : 'What do the records establish?'}</h3>${p.rows.slice(6).map((row, n) => `<section data-row52="${n + 6}"><p>${safe(row.text)}</p><div class="evidenceOptions">${row.opts.map((t, j) => `<button data-act="v5:select:${id}:${n + 6}:${j}" aria-pressed="${a[n + 6] === j}" ${assist ? 'disabled' : ''}>${safe(rc2Display(id, t))}</button>`).join('')}</div></section>`).join('')}</div>` : '';
    // On assist, display a readable full solution alongside the filed cards; no guessing or hidden evidence.
    const assistedEvidence = assist ? `<details open class="rc2AssistedEvidence"><summary>Review the complete evidence</summary>${Array.from({ length: 6 }, (_, i) => `<p><b>${safe(labels[a[i]])}:</b> ${safe(rc2RecordText(id, i))}</p>`).join('')}</details>` : '';
    const reviewRack = `<div class="rc2ReviewRack ${id === 'records' ? 'rc2ReviewArchive' : ''}">${labels.map((label, j) => `<div class="rc2ReviewSlot"><b>${safe(label)}</b>${Array.from({ length: 6 }, (_, i) => i).filter(i => a[i] === j).map(i => `<button data-act="rc2card:${id}:${i}" aria-pressed="${sel === i}">${safe(rc2Short(id, i))}</button>`).join('')}</div>`).join('')}</div>${sel !== null ? `<div class="rc2ReviewDetail"><b>${safe(rc2Short(id, sel))}</b> · ${safe(rc2RecordText(id, sel))}</div>` : ''}${B('Review or revise placements', 'rc2edit:' + id)}`;
    const action = assist ? B('Continue with the evidence', 'v5:accept:' + id) : reviewed ? B('Confirm conclusion', 'v5:check:' + id) : B(id === 'triage' ? 'Did we remember right?' : 'Check the archive', 'rc2review:' + id);
    return `<div class="panel laterPanel rc2EvidencePanel ${id === 'records' ? 'rc2ArchivePanel' : ''}"><div class="rc2EvidenceHeader"><div><small>${id === 'triage' ? 'Great Hall · witness table' : 'Library · archive desk'}</small><h2>${safe(p.title)}</h2></div><span class="rc2Counter">${placed}/6 filed</span></div><p class="rc2Objective">${id === 'triage' ? 'Read each witness report and place it in the appropriate tray. Then decide what has changed.' : 'Put the four dated records in chronological order; file the school register and catalogue separately.'}</p>${reviewed && !assist ? (id === 'triage' ? '' : reviewRack) : `<div class="rc2EvidenceWorkspace"><div class="rc2DocumentDeck" aria-label="Documents">${cards}</div><div class="rc2ReadArea" aria-live="polite">${detail}</div><div class="rc2TrayStack ${id === 'records' ? 'rc2Timeline' : ''}" aria-label="Evidence destinations">${slots}</div></div>`}${assistedEvidence}${conclusions}<div class="rc2BoardFeedback"><p id="feedback52" role="status">${safe(s.feedback52 || '')}</p>${h ? `<p class="rc2Hint">${safe(rc2Display(id, p.hints[Math.min(h - 1, 2)]))}</p>` : ''}<div>${action}${!assist ? B('Hint', 'v5:hint:' + id) : ''}</div></div></div>`;
}
puzzle52 = function (id) { return rc2BoardIds.includes(id) ? rc2EvidenceBoard(id) : rc2BoardBase(id); };
/* Dialogue and ending data are now defined in authorized.js and later.js. */
const rc2OldRoom = startRoom;
startRoom = function (id) { if (id === 'astronomy' && !s.done.includes(id)) {
    s.loc = id;
    s.bg = rooms[id][1];
    talk([SCRIPT[5][0], L('NARRATOR', 'Professor Sinistra has left an observation exercise for the visiting students. The enchanted chart records twelve observations in each cycle. Complete the repeating pattern to check that the instrument is working properly.')], 'astronomy');
    return;
} return rc2OldRoom(id); };
// Retain the cause-and-effect teaching moment, not the old clickable cup UI. C03 is awarded on completion of dialogue.
potionFinish = function () { talk([SCRIPT[3][4], L('SNAPE', 'Observe the Transfer Tonic. A warming potion introduces warmth. This potion does something quite different. Watch the two cups.'), L('NARRATOR', 'Snape adds a drop to the cold cup. It begins to steam. At the same moment, frost forms around the rim of the warm cup.'), SCRIPT[3][6], SCRIPT[3][8], SCRIPT[3][9]], 'potionsDone'); };
const rc2Next = next;
next = function () { if (s.stage === 'dialogue' && s.next === 'potionsDone' && s.line === s.queue.length - 1)
    clue(3); return rc2Next(); };
const rc2OldAct = act;
act = function (a) {
    const [k, id, n] = a.split(':');
    if (k === 'transferDone' || k === 'compareCups') {
        if (s.stage === 'transfer') {
            potionFinish();
        }
        return;
    }
    if (rc2BoardIds.includes(id) && s.stage === 'v5_' + id && ['rc2card', 'rc2place', 'rc2unfile', 'rc2review', 'rc2edit'].includes(k)) {
        if (s.reveal52 === id)
            return;
        s.boardSelectedRC2 ??= {};
        s.boardReviewedRC2 ??= {};
        s.boardWrongRC2 ??= {};
        s.answers52 ??= {};
        s.answers52[id] ??= {};
        let ans = s.answers52[id];
        if (k === 'rc2card') {
            if (Number.isInteger(+n) && +n >= 0 && +n < 6) {
                s.boardSelectedRC2[id] = +n;
                s.feedback52 = '';
            }
        }
        if (k === 'rc2place') {
            const i = rc2Selected(id), j = +n;
            if (i === null || !Number.isInteger(j) || j < 0 || j >= rc2BoardLabels[id].length)
                return;
            if (id === 'records') {
                const other = Object.keys(ans).find(q => +q < 6 && +q !== i && ans[q] === j);
                if (other !== undefined) {
                    delete ans[other];
                    s.feedback52 = 'The previous record in this slot has returned to the desk.';
                }
                else
                    s.feedback52 = 'Record placed.';
            }
            else
                s.feedback52 = 'Report filed.';
            ans[i] = j;
            s.boardSelectedRC2[id] = null;
            s.boardReviewedRC2[id] = false;
            s.boardWrongRC2[id] = [];
            for (let i = 6; i < P52[id].rows.length; i++)
                delete ans[i];
        }
        if (k === 'rc2unfile' && +n >= 0 && +n < 6) {
            delete ans[+n];
            s.boardReviewedRC2[id] = false;
            s.boardWrongRC2[id] = [];
            for (let i = 6; i < P52[id].rows.length; i++)
                delete ans[i];
            s.feedback52 = 'Document returned to the desk.';
        }
        if (k === 'rc2edit') {
            s.boardReviewedRC2[id] = false;
            s.boardSelectedRC2[id] = null;
            s.feedback52 = 'Review the filed documents. You may change any placement.';
        }
        if (k === 'rc2review') {
            const r = puzzleResult52(id), missing = r.missing.filter(i => i < 6), wrong = r.wrong.filter(i => i < 6);
            s.boardWrongRC2[id] = wrong;
            if (missing.length)
                s.feedback52 = 'File all six documents before drawing a conclusion.';
            else if (wrong.length)
                s.feedback52 = (id === 'triage' ? 'Review the marked trays: decide whether each report describes a forgotten memory, a failing charm or something unchanged.' : 'Review the marked slots. Compare the dates, and distinguish the two reference records.');
            else {
                s.boardReviewedRC2[id] = true;
                s.feedback52 = 'The evidence is in order. Draw a conclusion from it.';
            }
        }
        render();
        save();
        return;
    }
    if (a.startsWith('v5:check:') && rc2BoardIds.includes(a.split(':')[2])) {
        const z = a.split(':')[2];
        if (s.stage === 'v5_' + z) {
            const r = puzzleResult52(z);
            if (!r.ok) {
                s.boardWrongRC2 ??= {};
                s.boardWrongRC2[z] = r.wrong.filter(i => i < 6);
                s.feedback52 = r.missing.length ? 'Complete the document placements and conclusions before confirming.' : 'Review the marked evidence and reconsider the conclusion.';
                render();
                save();
                return;
            }
        }
    }
    return rc2OldAct(a);
};
// Keep the real room art and avoid double blue overlays on the already frozen paintings.
const rc2Render = render;
render = function () {
    if (s.stage === 'transfer') {
        potionFinish();
        return;
    }
    rc2Render();
    let scene = $('scene'), game = $('game'), line = rc2Line();
    if (s.stage === 'library')
        scene.style.backgroundImage = `url('${asset('BG-03-SEARCH')}')`;
    if (rc2Memory()) {
        scene.style.backgroundImage = `url('${mediaPath(RC + 'memories/DC-MEM-01_SistersChristmas.png')}')`;
        scene.classList.toggle('cold', false);
        scene.classList.toggle('rc2MemoryCold', !rc2MemoryWarm());
    }
    else
        scene.classList.toggle('rc2MemoryCold', false);
    // Separate frozen images already contain their lighting. Remove redundant blue wash.
    if (!rc2Memory() && ['extracting', 'arrested'].includes(s.clockPhase) && ['BG-02', 'BG-03', 'BG-05', 'DC-CLOCK'].includes(s.bg))
        scene.classList.toggle('cold', false);
    if (typeof game.querySelector === 'function') {
        scene.classList.toggle('rc2ClockRoom', s.bg === 'DC-CLOCK');
        scene.classList.toggle('rc2ClockActive', s.bg === 'DC-CLOCK' && s.clockPhase === 'extracting');
        if (s.stage === 'dialogue' && s.next === 'mirror' && line[0] === 'NARRATOR' && line[1]?.includes('engraved'))
            game.insertAdjacentHTML('afterbegin', rc2Img('mirror-reverse.png', 'rc2MirrorReveal', 'Engraved clock on mirror reverse'));
        if (s.stage === 'dialogue' && s.next === 'potionsDone' && line[1] === 'The fireplace dims.')
            scene.classList.toggle('rc2FireDim', true);
        else
            scene.classList.toggle('rc2FireDim', false);
        if (s.stage === 'dialogue' && rc2Memory() && line[2] === 'A2-06-CS01-11')
            game.insertAdjacentHTML('afterbegin', '<div class="rc2NameReveal"><small>The missing name returns</small><b>Elspeth</b></div>');
        if (s.stage === 'v5_final')
            game.insertAdjacentHTML('afterbegin', '<div class="rc2Confetti" aria-hidden="true">' + Array.from({ length: 36 }, (_, i) => `<i style="--x:${(i * 37 + 13) % 100}%;--delay:${(i % 9) * .13}s;--fall:${3 + (i % 5) * .36}s;--spin:${(i % 2 ? 1 : -1) * (150 + i * 13)}deg;--c:${['#d4b46c', '#e7d9ac', '#b35a49', '#709376'][i % 4]}"></i>`).join('') + '</div>');
    }
};
render();
/* 3. Isolated GM encounter fixtures and test-state lifecycle. */
/* Isolated GM test fixtures. Never write synthetic progress to the normal adventure. */
const testTargets = [['Act I', [['opening', 'Opening / owl'], ['letter', 'Extra letter'], ['sorting', 'Sorting'], ['hub', 'Exploration map'], ['library', 'Library hidden objects'], ['potions', 'Potions deduction'], ['peeves0', 'Peeves choices'], ['astronomy', 'Astronomy chart'], ['charms', 'Physical Charms'], ['supper', 'Supper and bells']]], ['Act II', [['v5_triage', 'Witness reports'], ['v5_records', 'Archive reconstruction'], ['v5_keeper', 'Keeper encounter'], ['v5_cache', 'Physical cache'], ['v5_procedure', 'Stop / Separate / Restore'], ['v5_consent', 'Memory comparison'], ['v5_memoryIntro', 'Original memory cinematic'], ['v5_identity', 'Keeper identity']]], ['Act III', [['v5_clock', 'Clock / Winding Key'], ['v5_align', 'Place letter and mirror'], ['v5_echoes', 'Identify original memory'], ['v5_separate', 'Separate memories'], ['v5_ritual', 'Cooperative restoration'], ['v5_choice', 'Three endings'], ['epilogue', 'Christmas epilogue (repair sample)']]]];
function stopTestAudio() { clearTimeout(timer); stopBellSequence(); stopBellPreview(); if (window.speechSynthesis)
    speechSynthesis.cancel(); }
function testFixture(target, names, voice, cacheClues) {
    s = { ...d(), names: [...names], voice, cacheClues, gmTest: true };
    let act1 = ['library', 'potions', 'peeves0', 'astronomy', 'charms', 'supper'], later = target.startsWith('v5_') || target === 'epilogue';
    let pos = act1.indexOf(target);
    if (target !== 'opening' && target !== 'letter') {
        s.letterChoice = 'opened';
        s.letterContentsKnown = true;
        s.sealInspected = true;
        clue(1);
        item('letter', 'Extra invitation', letterText, 'GM test fixture');
    }
    if (target !== 'opening' && target !== 'letter' && target !== 'sorting') {
        s.results = names.map((name, i) => ({ id: 'student-' + i, name, house: ['E', 'S', 'W', 'T'][i % 4], specialty: specialties[i % 6], strength: strengths[i] }));
        s.student = names.length;
    }
    for (let i = 0; i < 4; i++) {
        if (later || pos > i) {
            s.done.push(['library', 'potions', 'courtyard', 'astronomy'][i]);
            clue(i + 2);
        }
    }
    if (later || pos > 0) {
        s.mirrorReflectionSeen = true;
        s.mirrorEmblemSeen = true;
        s.mirrorBorrowed = true;
        s.mirrorLocation = 'party';
        item('mirror', 'Tarnished mirror', 'Historical enchanted mirror.', 'GM test fixture');
    }
    if (later || target === 'supper') {
        clue(6);
        s.physical = 'assisted';
    }
    if (later) {
        s.act1Complete = true;
        s.containmentActive = true;
        s.clockPhase = 'extracting';
        s.journal.bell = ['The Thirteenth Bell', 'Thirteen bells rang.', 'Great Hall'];
        let order = testTargets.slice(1).flatMap(g => g[1].map(t => t[0]));
        let p = order.indexOf(target);
        if (p > 0) {
            evidence(7);
            s.done.push('triage');
            s.routeApproach = 'reported';
            s.catalogueKnown = true;
        }
        if (p > 1) {
            evidence(8, 9);
            s.done.push('records');
            s.cacheLeadKnown = true;
            s.passageLeadKnown = true;
        }
        if (p > 2) {
            evidence(10);
            s.keeperApproach = 'help';
            s.keeperRapport = 1;
        }
        if (p > 3) {
            for (let i = 0; i < 3; i++)
                cacheFind52(i, true);
        }
        if (p > 4) {
            evidence(13);
            s.procedureKnown = true;
            s.done.push('procedure');
        }
        if (p > 5) {
            evidence(14);
            s.willingEchoKnown = true;
            s.done.push('consent');
        }
        if (p > 6) {
            s.letterRecipientKnown = true;
            evidence(15);
            showLetter52();
        }
        if (p > 7) {
            evidence(16, 17);
            s.originalMemoryRevealed = true;
            s.identityKnown = true;
            s.findingsSent = true;
            s.chamberProtectionReady = true;
            s.done.push('identity');
        }
        if (p > 8) {
            s.keyUsed = true;
            s.clockPhase = 'arrested';
        }
        if (p > 9) {
            s.anchorPlaced = true;
            s.mirrorAligned = true;
        }
        if (p > 10)
            s.originalIdentified = true;
        if (p > 11) {
            s.originalSeparated = true;
            s.separationRC = { 0: 'return', 1: 'keep', 2: 'return' };
        }
        if (p > 12) {
            s.charmReady = true;
            s.clockPhase = 'released';
            s.memoriesRestored = true;
            s.restored = true;
            evidence(18);
        }
        if (target === 'epilogue') {
            s.ending = 'repair';
            s.finalDecision = 'repair';
            s.clockPhase = 'resolved';
            [s.clockDisposition, s.keeperDisposition, s.originalEcho] = endings52.repair.slice(3);
        }
        s.bg = p >= 8 ? 'DC-CLOCK' : p === 0 ? 'BG-02' : 'BG-03';
    }
    if (target === 'opening') {
        talk(part(0, 0, 2), 'delivery', 'DC-HOME');
        return;
    }
    if (target === 'supper') {
        supper();
        return;
    }
    if (target === 'epilogue') {
        s.bg = 'BG-02';
        act('v5:epilogue');
        return;
    }
    if (['library', 'potions', 'peeves0', 'astronomy'].includes(target)) {
        s.loc = target === 'peeves0' ? 'courtyard' : target;
        s.bg = rooms[s.loc][1];
    }
    else if (!later)
        s.bg = target === 'letter' ? 'BG-01' : 'BG-02';
    go(target);
}
function testStatus() { const el = $('gmTestStatus'); if (el)
    el.textContent = s.gmTest ? 'TEST MODE — separate save; prerequisites simulated.' : 'Normal adventure — test jumps will preserve this save.'; const b = $('gmTestReturn'); if (b)
    b.hidden = !s.gmTest; const badge = $('gmTestBadge'); if (badge)
    badge.hidden = !s.gmTest; }
function launchTest(target) { if (!testTargets.some(g => g[1].some(t => t[0] === target)))
    return; if (!confirm('Start an isolated test of this encounter? Current test progress will reset. Your normal adventure is preserved.'))
    return; stopTestAudio(); save(); const names = s.names.map((n, i) => n.trim() || 'Student ' + (i + 1)), voice = s.voice, cacheClues = s.cacheClues; KEY = BASE_KEY + '_test'; try {
    localStorage.setItem(BASE_KEY + '_test_active', '1');
}
catch (e) { } clearGMHistory(); $('ledger').hidden = true; $('gmPanel').hidden = true; testFixture(target, names, voice, cacheClues); testStatus(); }
function exitTest() { if (KEY === BASE_KEY)
    return; stopTestAudio(); KEY = BASE_KEY; try {
    localStorage.setItem(BASE_KEY + '_test_active', '0');
    s = { ...d(), ...JSON.parse(localStorage.getItem(BASE_KEY) || 'null') };
}
catch (e) {
    s = d();
} lastGMScene = null; $('ledger').hidden = true; $('gmPanel').hidden = true; go(s.stage); testStatus(); }
const actBeforeTest = act;
act = function (a) { if (a.startsWith('gmtest:')) {
    if (a === 'gmtest:return')
        exitTest();
    else
        launchTest(a.slice(7));
    return;
} actBeforeTest(a); if (a === 'reset' || a === 'begin') {
    if (KEY !== BASE_KEY) {
        s.gmTest = true;
        save();
    }
} testStatus(); };
const renderBeforeTest = render;
render = function () { if (KEY !== BASE_KEY)
    s.gmTest = true; renderBeforeTest(); testStatus(); };
testStatus();
/* 4. Final portrait, letter, archive and epilogue staging; saved dialogue compatibility. */
/* RC3.2 active integration. Loaded after RC2 and GM test wrappers. */
const RC32 = 'assets/rc31/';
/* Exact-text migration of old saved dialogue queues. Keep historical text only here. */
const old32 = new Map([
    ["There are certain things one expects at Christmas. Snow upon the rooftops. A fire in the grate. Perhaps a few Christmas presents beneath the tree. But every so often, Christmas brings something altogether unexpected.", ["NARRATOR", "Christmas is full of wonderful memories and traditions. Things we remember and have come to expect. But one Christmas was nearly forgotten, and this Christmas brought something unexpected.", undefined]],
    ["But there appears to be a small problem. The owl has delivered one more letter than there are students. And this one seems to have forgotten whom it was meant for.", ["NARRATOR", "An invitation to Hogwarts for a Christmas feast. How exciting! Wait a moment…the owl has delivered a letter that doesn’t have a student. This letter seems to have forgotten whom it was meant for. What should we do with it?", undefined]],
    ["Off you go, then. Hogwarts is particularly good at surprising people who think they know what to expect. Most pleasantly, I should add.", ["DUMBLEDORE", "Off you go, then. Hogwarts is particularly good at surprising people who think they know what to expect. Most pleasantly, I should add. Everything is safe, except for the things that might kill you.", undefined]],
    ["Someone has rearranged my labels. I had intended to correct them myself, but since you are here, let us see whether you can recognize an elementary mistake. Match each bottle to its contents. No tasting, smelling or spells. I would prefer that you use your brains first.", ["SNAPE", "Someone invisible snuck into my classroom this afternoon and rearranged my labels. I suspect it to be a few famous Gryffendor students that you might know. I had intended to correct them myself, but since you’re here, let us see whether you can recognize an elementary mistake. Match each bottle to its contents. No tasting, smelling or spells. I would prefer that you use your brains first.", undefined]],
    ["Oh, you'd have enjoyed the other one! Much stranger than you lot. Kept wandering about the corridors, listening at doors.", ["PEEVES", "You all are a much more lively…or alive, at least, than the other person I saw tonight! Much stranger than you lot. Kept wandering around the hallways, listening at doors.", undefined]],
    ["Minerva. Filius. With me, please. Quickly.", ["DUMBLEDORE", "Minerva. Filius. May I have a word?", undefined]],
    ["Keep that curious letter close. It may matter more than I thought.", ["MCGONAGALL", "I feel that letter you have calling to me, like the voice of a student I can’t quite remember. Keep it safe. It may hold the answer to why all of this is happening.", "A2-01-LR"]],
    ["Thank you. Next time, bring something unusual to us a little sooner. For now, keep it safe.", ["MCGONAGALL", "I feel that letter you have calling to me, like the voice of a student I can’t quite remember. Keep it safe. It may hold the answer to why all of this is happening.", "A2-01-LC1"]],
    ["Keep that unusual letter and its contents safe. We may need to compare them with other evidence.", ["MCGONAGALL", "I can feel a strange magic is at work here. Something close by, but I do not know what it is. Something familiar, like an old student.", "A2-01-LO"]],
    ["Very well. Keep your belongings close, and tell me if anything else behaves strangely.", ["MCGONAGALL", "I can feel a strange magic is at work here. Something close by, but I do not know what it is. Something familiar, like an old student.", "A2-01-LC2"]],
    ["The register and some loose papers are filed under that mark. You may examine them. I must see to the books before the damp does.", ["PINCE", "Let me see that mirror. Hm…there’s a charmed compartment on here. People put them in books all the time to hide magical text from muggles.", "A2-02-E01-07"]],
    ["Mara returned the displaced recollections before sealing her clock. Breaking it now, before recovering them, could destroy the stored impressions.", ["PINCE", "Mara returned the displaced recollections before sealing her clock. Breaking it now, before recovering them, could destroy the stored impressions.", "A2-02-E02-01"]],
    ["The figure has gone. Mara's safety record mentioned tools kept away from the clock. If the clock is running again, those tools may be the only safe way to stop it.", ["NARRATOR", "The figure has gone. Mara's safety record mentioned memories kept away from the clock. If the clock is running again, those tools may be the only safe way to stop it.", "A2-03-E02-02"]],
    ["Three small marks appear on the parchment. The words settle into instructions for places in your own surroundings.", ["NARRATOR", "As you touch the seal, words begin to appear on the back of the letter.", "A2-04-E01-03"]],
    ["A winding key. Mara's note says it must be turned back to arrest the extraction. Do not use it until you reach the mechanism.", ["PINCE", "A winding key. Mara's note says it must be turned back to lock the extraction process and prevent any further memories from being extracted. Do not use it until you reach the mechanism.", "A2-04-FIND-K"]],
    ["The passage descends beneath the familiar stonework of Hogwarts. The ticking grows louder. At its end stands an extraordinary clock. Its ordinary dial has twelve marks. Above them, a thirteenth glows.", ["NARRATOR", "The passage descends beneath the familiar stonework of Hogwarts. The ticking grows louder. At its end stands an extraordinary clock. Its dial strangely has 13 marks instead of 12.", "A3-01-E01-01"]],
    ["Protection in place! The enchantment will not reach beyond this boundary while we hold it. But the clock is still drawing memories from within it.", ["FLITWICK", "We have put protections in place! The enchantment cannot steal memories from beyond this boundary while we hold it. But the clock is still holding stolen memories within it.", "A3-01-E01-02"]],
    ["Stopping the theft need not destroy what you have kept. Let us show you.", ["FLITWICK", "Stopping the theft need not destroy what you have kept. Let us show you.", "A3-01-E02-02"]],
    ["That's it. Back against the winding. Slowly now.", ["DUMBLEDORE", "That’s it. Back against the winding. Slowly now.", "A3-01-E02-03"]],
    ["The key has done its work. The journal plan is open at Separate. The clock is quiet, but the glass is full of memories.", ["NARRATOR", "The key has done its work. The clock is quiet, but the glass is full of memories.", "A3-02-E01-01"]],
    ["Separate: place the letter beside the mirror, then identify the matching memory.", ["NARRATOR", "Identify the original memory before returning the others.", "A3-02-P01-01"]],
    ["I thought I was keeping something safe. I was taking it from them. Mara knew that. I had forgotten.", ["KEEPER", "Mara knew the difference. I remember now. She knew that memories were meant to be shared, not stolen.", "A3-02-E02-01"]],
    ["We could dismantle it now that the other memories are safe. We could remove its compulsory enchantment and finish Mara's gentler design. Or we could disconnect it, seal it properly and allow its guardian a different home. All three would end the danger.", ["DUMBLEDORE", "Now that the memories are returned, we could dismantle the clock, which would destroy the Keeper’s echo of Mara. Or, we could simply remove the enchantment that steals memories, following and honoring Mara’s updated design. That would allow the Keeper to continue watching over the clock. Or we could disconnect the clock from magic and find a new home for the Keeper—perhaps a nice portrait here at Hogwarts. All three would end the danger.", "A3-02-E02-03"]]
]);
// Migrate previously saved dialogue queues without resetting progress.
function refresh32() { if (!Array.isArray(s.queue))
    return; s.queue = s.queue.map(a => { if (!Array.isArray(a))
    return a; if (a[2] && AUTH[a[2]])
    return AUTH[a[2]].slice(); return old32.has(a[1]) ? old32.get(a[1]).filter(x => x !== undefined) : a; }); }
const img32 = (file, cls = '', alt = '') => `<img src="${mediaPath(RC32 + file)}" class="${cls}" alt="${safe(alt)}">`;
const oldSpeaker32 = speakerArt;
speakerArt = function (who, bg) {
    if (rc2Memory())
        return '';
    let [_, t = '', id = ''] = rc2Line(), f = '';
    if (who === 'MCGONAGALL')
        f = /Especially then|Headmaster!/.test(t) ? 'headmistress-dry.png' : /Albus\?|calling to me/.test(t) ? 'headmistress-worried.png' : /Filius, surely|strange magic/.test(t) ? 'headmistress-confused.png' : 'headmistress-serious.png';
    if (who === 'DUMBLEDORE' && (/^No\.$|I mistook the earlier|May I have a word/.test(t) || id === 'A3-01-E02-03'))
        f = id === 'A3-01-E02-03' ? 'headmaster-serious.png' : 'headmaster-concerned.png';
    if (who === 'FLITWICK')
        f = /Good gracious|warming charm is still/.test(t) ? 'flitwick-confused.png' : /Stopping the theft|protections in place/.test(t) ? 'flitwick-serious.png' : 'flitwick-curious.png';
    if (who === 'PINCE' || who === 'MADAM PINCE') {
        if (/trying to remember|Let me see that mirror|journal entries/.test(t))
            f = 'pince-confused.png';
    }
    if (who === 'PEEVES')
        f = /other person|Odd little creature|voice/.test(t) ? 'peeves-curious.png' : 'peeves-mischievous.png';
    if (who === 'KEEPER' || who === 'UNKNOWN FIGURE')
        f = /lose her|difference/.test(t) ? 'keeper-disturbance.png' : /Give it back|waited so long/.test(t) ? 'keeper-beckoning.png' : 'keeper-watcher.png';
    return f ? img32(f, 'rc2Portrait rc32Portrait', who) : oldSpeaker32(who, bg);
};
emblem = () => img32('seal-wax-full.png', 'emblem', 'Wax seal');
envelope = () => `<div class="letterArt">${img32('extra-envelope.png', 'envelope', 'Extra invitation')}</div>`;
const bottle32 = potionBottle;
potionBottle = function (i) { return i === 0 || i === 2 ? `<div class="potionArt">${img32(i === 0 ? 'potion-frozen-full.png' : 'potion-warm-full.png', 'rc32Potion', i === 0 ? 'Bottle coated in frost' : 'Warm glowing bottle')}</div>` : bottle32(i); };
const docs32 = ['journal-spring-1892.jpg', null, 'journal-dec-1891.jpg', 'school-register-1891.jpg', 'journal-autumn-1891.jpg', 'journal-early-1892.jpg'];
const board32 = puzzle52;
puzzle52 = function (id) { let h = board32(id); if (id !== 'records')
    return h; h = h.replace(/(<button class="rc2Document[^>]*data-act="rc2card:records:(\d)"[^>]*>)/g, (_m, start, i) => start + (docs32[i] ? img32(docs32[i], 'rc32ArchiveImg', 'Historical document') : '')); let sel = rc2Selected('records'); if (sel !== null && docs32[sel])
    h = h.replace(/(<div class="rc2ReadArea"[^>]*>)/, '$1' + img32(docs32[sel], 'rc32ReadImg', 'Selected journal page')); return h.replace('<div class="rc2EvidenceWorkspace">', '<div class="rc32Refs">' + img32('school-register-1891.jpg', '', 'School register') + rc2Img('mirror-reverse.png', '', 'Mirror reverse') + '</div><div class="rc2EvidenceWorkspace">'); };
const go32 = go;
go = function (stage) { go32(stage); if (stage === 'v5_passage' && s.stage === 'v5_passage')
    act('v5:figure'); };
const render32 = render;
render = function () { refresh32(); render32(); const line = rc2Line(), g = $('game'), scene = $('scene'); if (s.stage === 'dialogue' && line[0] === 'LETTER') {
    g.innerHTML = `<div class="rc32Letter">${img32(s.letterRecipientKnown ? 'letter-original-memory.jpg' : 'letter-mysterious-faded.jpg', '', 'Mara’s letter')}${dialogueNav()}</div>`;
} if (s.stage === 'v5_keeper')
    g.innerHTML = g.innerHTML.replace(/<img[^>]*OBJ-LIB-03_Mirror_Fading[^>]*>/, img32('keeper-watcher.png', 'laterIllustration', 'Unfamiliar figure')); if (s.stage === 'v5_name')
    g.innerHTML = g.innerHTML.replace(envelope(), img32('letter-original-memory.jpg', 'laterIllustration', 'Restored letter')); scene.classList.toggle('rc32Air', line[2] === 'A3-02-P01-09'); if (line[2] === 'A3-04-CS02-01') {
    scene.style.backgroundImage = `url('${mediaPath(RC32 + 'saved-seat-full.webp')}')`;
    if (typeof g.insertAdjacentHTML === 'function')
        g.insertAdjacentHTML('afterbegin', `<div class="rc32Seat" style="background-image:url('${mediaPath(RC32 + 'saved-seat-full.webp')}')"></div>`);
} if (s.stage === 'v5_cache')
    g.innerHTML = g.innerHTML.replace(envelope(), emblem()); };
if (s.stage === 'v5_align' && s.clockPhase === 'arrested') {
    s.anchorPlaced = true;
    s.mirrorAligned = true;
    s.stage = 'v5_echoes';
}
refresh32();
render();
if (typeof document.createElement === 'function') {
    const badge = document.createElement('span');
    badge.className = 'rc32Build';
    badge.textContent = 'RC3.2';
    document.body.appendChild(badge);
}
