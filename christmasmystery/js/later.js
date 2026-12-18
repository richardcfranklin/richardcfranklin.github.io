/* V5.2: authorized later-act scenes, compact interaction staging. */
const A = id => { if (!AUTH[id])
    throw Error('Missing script ' + id); return AUTH[id]; }, seq = (prefix, n) => Array.from({ length: n }, (_, i) => prefix + String(i + 1).padStart(2, '0'));
function say52(ids, next, bg = s.bg) { talk(ids.map(A), next, bg); }
function evidence(...ns) { for (const n of ns) {
    let k = 'C' + String(n).padStart(2, '0');
    s.journal[k] = [({ 7: 'Missing Christmas recollections', 8: 'Mara Vale', 9: 'Recoverable recollections', 10: 'The letter recognized', 11: 'Winding Key', 12: 'Reversal Charm', 13: 'The procedure', 14: 'Willing recollection', 15: 'Elspeth', 16: 'The magical echo', 17: 'Mara’s safeguard', 18: 'Three safe resolutions' })[n], CLUE52[k], s.stage];
} }
const row = (text, opts, answer) => ({ text, opts, answer });
const trays = ['Missing recollection', 'Failing festive charm', 'Unchanged'], slots = ['1 · earliest', '2', '3', '4 · latest', 'School register', 'Object catalogue'], ops = ['Stop — arrest extraction', 'Separate — identify and keep the original apart', 'Restore — return displaced memories', 'Decide — resolve the mechanism'];
const P52 = { triage: { title: 'What has actually changed?', prefix: 'A2-01-P01', rows: [...['T4', 'T1', 'T6', 'T3', 'T2', 'T5'].map(k => row(CARD52[k], trays, ({ 'T1': 0, 'T2': 0, 'T3': 1, 'T4': 1, 'T5': 2, 'T6': 2 })[k])), row('Which explanation fits all six observations?', ['All memories and magic are disappearing', 'Christmas recollections are being lost, and festive charms are failing alongside them', 'The castle’s physical history has been rewritten'], 1)], hints: ['Read the second half of each report.', 'The forgotten song and tree tradition are recollections; the snow and warming are charms.', 'The two ordinary observations are unchanged; the losses are Christmas-specific.'] }, records: { title: 'The Archive of 1891', prefix: 'A2-02-P01', rows: [...['H4', 'H6', 'H2', 'H5', 'H1', 'H3'].map(k => row(k + ' · ' + CARD52[k], slots, +k[1] - 1)), row('Who created the Everlasting Hour? Choose the claim and supporting records.', ['Catalogue keeper — H6/H3', 'Mara Vale — H2/H5', 'Unknown modern professor — H1/H6'], 1), row('What do the records establish about stolen recollections?', ['Destroyed forever — H1/H2', 'Sent into the past — H2/H5', 'Displaced and recoverable — H3/H4'], 2)], hints: ['Distinguish dated events from reference records.', 'Autumn → December → early 1892 → spring. Compare the initials with the register.', 'H2/H5 identify Mara; H3/H4 prove recovery.'] }, procedure: { title: 'Stop · Separate · Restore · Decide', prefix: 'A2-05-P01', intro: ['Turn the Winding Key backward to arrest extraction. Do not disturb the stored impressions.', 'The original letter identifies the recollection chosen for preservation. The silver mirror makes the stored impressions distinguishable. Use both after extraction has stopped.', 'Return only the displaced recollections to their owners. First distinguish them from the original. Several willing participants may steady the reversal together.', 'Do not dismantle, alter, or permanently seal the mechanism until the displaced recollections have been safely returned.', 'Warmth moved from one cup to another. The first became cold.', 'Willing, coordinated participation stabilizes an enchantment.'], rows: [...['Winding Key', 'Tarnished Mirror', 'Original Letter', 'Reversal Charm'].map((t, i) => row('Match tool: ' + t, ops, [0, 1, 1, 2][i])), ...['First', 'Second', 'Third', 'Fourth'].map((t, i) => row(t + ' operation', ops, i))], hints: ['What must stop first?', 'Key first; mirror and letter together next.', 'Stop → separate → return → resolve.'] }, consent: { title: 'Two tests of memory magic', prefix: 'A2-05-P01-MEM', rows: [row('Test A: The clock extracts the recollection without asking. Afterward, the person cannot recall the song; an impression remains in the device.', ['Extraction', 'Willing echo'], 0), row('Test B: The person willingly recalls and shares the song. Afterward, the person still remembers it; an echo is also visible.', ['Extraction', 'Willing echo'], 1), row('Which principle is safe?', ['One happy memory powers the original clock forever', 'The old extraction must be removed; willingly offered echoes can soften and be renewed by choice', 'Erase the person’s original memory to preserve a copy'], 1)], hints: ['What can the person still remember?', 'Test B leaves the original intact.', 'A = extraction, B = willing echo; remove compulsory extraction.'] }, identity: { title: 'Who is the figure?', prefix: 'A2-06-P01', intro: ['E1: Memory transcript: “Always, Elspeth. Right next to me.”', 'E2: Figure: “It was meant for her.” It is seeking a voice.', 'E3: Mara’s spring notebook: “I have left an enchanted impression of myself to guard the sealed clock. It contains what I remember and what I have learned; it is not my living self.”', 'E4: Figure: “I am doing what I was left to do.”', 'E5: Guardian instruction leaf: “Guard the sealed clock. Protect the original memory. Prevent the enchantment from harming others.”', 'E6: The figure said, “I wound the clock again. I heard her.” Christmas recollections are now missing.'], rows: [row('Whose voice is being sought?', ['Mara — E3/E4', 'Elspeth — E1/E2', 'A current student — E5/E6'], 1), row('What is the figure?', ['Mara’s magical echo — E3/E4', 'Mara herself — E1/E2', 'Mara’s ghost — E5/E6'], 0), row('What instruction has it forgotten?', ['Preserve every recollection forever — E1/E2', 'Invite Elspeth to Hogwarts — E3/E4', 'Prevent harm and respect the seal — E5/E6'], 2)], hints: ['Compare Mara’s writing with what the figure remembers.', 'E3 describes an impression; E5 lists its instructions.', 'Elspeth’s voice; magical echo; prevent harm and respect the seal.'] } };
function p52(id) { return s.answers52?.[id] || {}; }
function puzzle52(id) { let p = P52[id], a = p52(id), h = s.hint52?.[id] || 0; return panel(p.title, `${id === 'procedure' ? '<p>Complete both sections: match each of the four tools to its operation, then put all four operations in order. The mirror and letter share an operation; the final decision needs no tool.</p>' : ''}${p.intro ? '<details open><summary>Evidence to consult</summary>' + p.intro.map(t => '<p>' + safe(t) + '</p>').join('') + '</details>' : ''}<div class="evidenceRows">${p.rows.map((r, i) => `${id === 'procedure' && (i === 0 || i === 4) ? '<h3>' + (i === 0 ? '1 · Match tools to operations' : '2 · Put operations in order') + '</h3>' : ''}<div class="evidenceRow hotEvidence" data-row52="${i}"><span>${safe(r.text)}</span><div class="evidenceOptions" role="group" aria-label="${safe(r.text)}">${r.opts.map((t, j) => `<button data-act="v5:select:${id}:${i}:${j}" aria-pressed="${a[i] === j}" ${s.reveal52 === id ? 'disabled' : ''}>${safe(t)}</button>`).join('')}</div></div>`).join('')}</div><p id="feedback52" role="status">${safe(s.feedback52 || '')}</p>${h ? '<p>' + safe(p.hints[Math.min(h - 1, 2)]) + '</p>' : ''}${s.reveal52 === id ? B('Continue with the evidence', 'v5:accept:' + id) : B('Check evidence', 'v5:check:' + id) + B('Hint', 'v5:hint:' + id)}`); }
function puzzleResult52(id) { const rows = P52[id].rows, a = p52(id), missing = [], wrong = []; rows.forEach((r, i) => { if (!Number.isInteger(a[i]) || a[i] < 0 || a[i] >= r.opts.length)
    missing.push(i);
else if (a[i] !== r.answer)
    wrong.push(i); }); return { ok: !missing.length && !wrong.length, missing, wrong }; }
function startLater() { if (s.clockPhase !== 'extracting' || ![1, 2, 3, 4, 5, 6].every(n => s.journal['C0' + n]))
    return; s.act1Complete = true; s.containmentActive = true; const branch = s.letterChoice === 'reported' ? 'A2-01-LR' : s.letterDisclosed ? 'A2-01-LC1' : s.letterChoice === 'concealed' ? 'A2-01-LC' : 'A2-01-LO'; say52([...seq('A2-01-E01-', 4), branch, ...(branch === 'A2-01-LC' ? [] : ['RC32-REVIEW'])], branch === 'A2-01-LC' ? 'v5_disclose' : 'v5_triageIntro', 'BG-02'); }
function enter52(id) { s.feedback52 = ''; s.reveal52 = null; go('v5_' + id); }
function finishPuzzle52(id, assisted = false) { s.feedback52 = ''; s.reveal52 = null; let p = P52[id]; s.done.includes(id) || s.done.push(id); let line = assisted && AUTH[p.prefix + '-ASSIST'] ? p.prefix + '-ASSIST' : p.prefix + '-CORRECT'; if (id === 'triage') {
    evidence(7);
    say52([line, 'A2-01-E02-01'], 'v5_libraryIntro', 'BG-02');
} if (id === 'records') {
    evidence(8, 9);
    s.cacheLeadKnown = true;
    say52([line, 'A2-02-E02-01', 'A2-02-E02-01B', 'A2-02-E02-02', s.rapport >= 4 || s.peevesFavor ? 'A2-02-PEE-H' : s.rapport > 0 ? 'A2-02-PEE-N' : 'A2-02-PEE-L'], s.rapport <= 0 && !s.peevesFavor ? 'v5_riddle' : 'v5_passage', 'BG-03');
} if (id === 'procedure') {
    evidence(13);
    s.procedureKnown = true;
    say52([line, 'A2-05-P01-MEM-INTRO'], 'v5_consent', 'BG-03');
} if (id === 'consent') {
    evidence(14);
    s.willingEchoKnown = true;
    say52(['A2-05-P01-MEM-CORRECT', 'A2-05-P01-MEM-02', 'A2-05-E02-01'], 'v5_memoryIntro', 'BG-03');
} if (id === 'identity') {
    evidence(16, 17);
    s.originalMemoryRevealed = true;
    s.identityKnown = true;
    say52([line], 'v5_sendFindings', 'BG-03');
} }
const cacheKeys = ['K', 'R', 'N'], cacheNames = ['Winding Key', 'Reversal Charm fragment', 'Personal note'], cacheDefault = ['Where stories stand shoulder to shoulder, seek the little thing that turns.', 'Where tired travelers rest their heads, a sleeping secret waits beside them.', 'Where winter visitors leave their coats, a folded promise waits.'];
const cacheText = ['To arrest the extraction, turn the Winding Key backward. Do not disturb the stored impressions. The clock must be stopped before the displaced recollections are returned. — M. Vale', 'Return only the displaced recollections to their owners. First distinguish them from the original. Several willing participants may steady the reversal together. The original must remain separate until the fate of the mechanism is decided. — M. Vale', 'I had thought that if I could keep one moment perfectly clear, I need never be afraid of forgetting it. I did not understand what the clock would take from other people. Her voice is precious to me. So are the recollections that belong to everyone else. I must not forget that again. I have put the tools where they can be recovered without opening the clock. I hope there will never be a need for them. — Mara'];
function cacheFind52(i, assisted = false) { s.cache52 ??= {}; if (s.cache52[i])
    return; s.cache52[i] = assisted ? 'assisted' : 'physical'; if (i === 0) {
    item('key', cacheNames[i], cacheText[i], 'Hidden cache');
    evidence(11);
} if (i === 1) {
    item('reversal', cacheNames[i], cacheText[i], 'Hidden cache');
    evidence(12);
} if (i === 2) {
    s.cacheNoteKnown = true;
    s.journal.cacheNote = ['Mara’s personal note', cacheText[i], 'Hidden cache'];
} }
const endings52 = {
    "destroy": [
        "Dismantle the clock",
        "The danger ends permanently. The original magical echo and its guardian fade, but the invitation and the story you have witnessed remain.",
        "A",
        "destroyed",
        "faded",
        "ended"
    ],
    "repair": [
        "Prevent extraction",
        "Remove the part of the enchantment that steals recollections. Willingly offered echoes can remain and fade naturally. The Keeper stays as guardian under faculty supervision.",
        "B",
        "repaired",
        "guardian",
        "accessibleFading"
    ],
    "seal": [
        "Seal the clock, save the memories",
        "Disconnect and seal the clock. All stolen memories are already safe. The original impression lies dormant and may fade; Dumbledore gives the Keeper a new home in a portrait.",
        "C",
        "sealed",
        "portrait",
        "dormantFading"
    ]
};
function showLetter52() { s.letterContentsKnown = true; item('letter', s.letterRecipientKnown ? 'Extra invitation — Elspeth' : 'Extra invitation', s.letterRecipientKnown ? letterText.replace('______', 'Elspeth') : letterText, 'Arrival'); }
function recall52() { s.letterRecipientKnown = true; evidence(15); if (s.inventory.letter) {
    s.inventory.letter.name = 'Extra invitation — Elspeth';
    s.inventory.letter.desc = s.letterContentsKnown ? letterText.replace('______', 'Elspeth') : 'Sealed envelope. Recipient: Elspeth.';
} say52(['A2-06-P01-INTRO'], 'v5_identity'); }
function arrest52() { if (s.clockPhase !== 'extracting' || !s.inventory.key)
    return; s.keyUsed = true; s.clockPhase = 'arrested'; say52(seq('A3-01-E02-', 6), 'v5_tools', 'DC-CLOCK'); }
function release52() { if (s.clockPhase !== 'arrested' || !s.originalIdentified || !s.originalSeparated || !s.charmReady) {
    s.feedback52 = s.clockPhase !== 'arrested' ? 'First stop extraction with the Winding Key.' : !s.originalSeparated ? 'First identify and separate the original with the letter and mirror.' : 'First confirm the Reversal Charm.';
    render();
    return;
} s.restorationParticipation = Object.entries(s.participation52 || {}).filter(([i, v]) => v !== 'Decline').map(([i, v]) => ({ id: 'student-' + i, name: s.names[+i], action: v })); s.clockPhase = 'released'; s.memoriesRestored = true; s.restored = true; say52([...seq('A3-02-P01-', 9).slice(5), ...seq('A3-02-E02-', 3)], 'v5_choiceIntro', 'DC-CLOCK'); }
function ending52(id) { if (!endings52[id] || s.clockPhase !== 'released' || !s.memoriesRestored || !s.journal.C18)
    return; s.ending = id; s.finalDecision = id; let e = endings52[id]; say52(seq('A3-03-CS-' + e[2], id === 'destroy' ? 5 : id === 'repair' ? 6 : 7), 'v5_resolve', 'DC-CLOCK'); }
function epilogue52() { let e = endings52[s.ending]; if (!e)
    return; s.clockPhase = 'resolved'; [s.clockDisposition, s.keeperDisposition, s.originalEcho] = e.slice(3); say52(['A3-03-E02-01'], 'v5_return', 'DC-CLOCK'); }
const render4 = render;
render = function () { if (!s.stage.startsWith('v5_')) {
    render4();
    if (s.stage === 'end') {
        s.act1Complete = true;
        save();
        $('game').innerHTML = panel('The Thirteenth Bell', '<p>Christmas is slipping away.</p>' + B('Continue to Act II', 'v5:start'));
    }
    return;
} let id = s.stage.slice(3), h = ''; if (P52[id])
    h = puzzle52(id);
else {
    let body = '', title = '';
    const screen = (t, b) => { title = t; body = b; };
    const link = (t, k) => B(t, 'v5:' + k);
    switch (id) {
        case 'disclose':
            screen('The extra letter', envelope() + link('Show the extra letter', 'disclose:yes') + link('Keep it private for now', 'disclose:no'));
            break;
        case 'triageIntro':
            screen('Something Is Missing', link('Examine the witness reports', 'triage'));
            break;
        case 'libraryIntro':
            screen('Follow the lead', s.routeApproach ? link('Examine the records', 'library') : link('Report the discovery', 'route:reported') + link('Ask Peeves to show the way', 'route:peeves') + link('Follow the glowing letter', 'route:letter'));
            break;
        case 'retrieve':
            screen('Retrieve the mirror', mirrorReverse() + link(s.inventory.mirror ? 'Compare the mirror with records' : 'Retrieve the mirror', 'retrieve'));
            break;
        case 'riddle':
            screen('Peeves’ riddle', '<p>What has hands but can’t throw a snowball?</p>' + ['A clock', 'A suit of armour', 'We surrender'].map((t, i) => link(t, 'riddle:' + i)).join(''));
            break;
        case 'passage':
            screen('The old passage', link('Examine the reflection', 'figure'));
            break;
        case 'keeper':
            screen('The unfamiliar figure', vi('props/library/OBJ-LIB-03_Mirror_Fading.png', 'laterIllustration', 'Clouded mirror') + ['Offer to help find the voice', 'Ask why the letter matters', 'Refuse to surrender the letter'].map((t, i) => link(t, 'keeper:' + i)).join('') + (!s.letterContentsKnown ? link('Read the letter', 'read') : ''));
            break;
        case 'cacheIntro':
            screen('Recover Mara’s cache', link('Start the retrieval charm', 'cacheIntro'));
            break;
        case 'cache':
            screen('Mara’s Hidden Cache', envelope() + '<p>Search only permitted, safe locations. GM confirms each find.</p>' + cacheKeys.map((k, i) => `<div class="cacheCard"><b>${k}</b> ${safe((s.cacheClues || cacheDefault)[i])}${s.cache52?.[i] ? '<p>✓ ' + safe(s.cache52[i]) + ' — ' + safe(cacheText[i]) + '</p>' : link('GM confirms find', 'cache:' + i)}</div>`).join('') + `<p>${Object.keys(s.cache52 || {}).length}/3 recovered</p>` + link('Continue with cache', 'cacheDone'));
            break;
        case 'memoryIntro':
            screen('The mirror shines', link('Look into the mirror', 'memory'));
            break;
        case 'name':
            screen('The original memory', '<div class="rc2MemoryStill"><img src="assets/memories/DC-MEM-01_SistersChristmas.png" alt="The sisters together at Christmas"></div>' + envelope() + '<h2>Elspeth</h2>' + (!s.letterContentsKnown ? link('Read the letter', 'read') : '<p>' + safe(s.inventory.letter.desc) + '</p>') + link('Examine the evidence', 'identity'));
            break;
        case 'sendFindings':
            screen('You know what happened', link('Ask Professor Dumbledore for help', 'sendFindings'));
            break;
        case 'chamberIntro':
            screen('Beneath Hogwarts', link('Enter the passage', 'chamber'));
            break;
        case 'clock':
            screen('The Everlasting Hour', clockArt() + '<p>The memories are held safe. The process must be reversed.</p>' + link('Turn the key backwards', 'arrest') + link('Review Mara’s instructions', 'review'));
            break;
        case 'tools':
            screen('Prepare the Reversal Charm', clockArt() + link('Prepare the tools', 'tools'));
            break;
        case 'align':
            screen('Identify the original memory', envelope() + mirrorReverse() + link(s.anchorPlaced ? '✓ Letter placed' : 'Place the letter', 'anchor') + link(s.mirrorAligned ? '✓ Mirror aligned' : 'Align the mirror', 'align') + (s.anchorPlaced && s.mirrorAligned ? link('Compare the impressions', 'echoes') : ''));
            break;
        case 'echoes':
            screen('Identify the original memory', '<p>Which scene matches the invitation and its promise of a place at the table?</p>' + echoCardsRC() + '<p>' + safe(s.feedback52 || '') + '</p>');
            break;
        case 'separate':
            screen('Separate the memories', '<p>Keep the original apart. Place the other two memories in Return to owners. Nothing is released yet.</p>' + separationRC());
            break;
        case 'ritual':
            screen('The Counter-Enchantment', clockArt() + '<p>Confirm the Reversal Charm, then invite willing contributions. Nobody needs to reveal or give up a memory. Faculty cover any declined or unconfirmed tasks. Confirm each player’s contribution only after it actually occurs.</p>' + link(s.charmReady ? '✓ Charm ready' : 'Confirm Reversal Charm', 'charm') + s.names.map((n, i) => `<div class="cacheCard"><b>${safe(n)}</b> · ${safe(s.participation52?.[i] || 'Not confirmed')}<br>${['Silent Recollection', 'Cherished Christmas Memory', 'Wish', 'Rhythm or Gesture', 'Decline'].map((t, j) => link(t, 'join:' + i + ':' + j)).join('')}</div>`).join('') + (s.charmReady ? link('Confirm group ready; release the displaced memories', 'release') : '<p>Confirm the Reversal Charm first.</p>') + '<p role="status">' + safe(s.feedback52 || '') + '</p>');
            break;
        case 'choiceIntro':
            screen('The memories are restored', link('Discuss the future of the clock', 'choices'));
            break;
        case 'choice':
            screen('The Keeper’s Choice', '<div class="endingGrid">' + Object.entries(endings52).map(([k, e]) => `<div class="cacheCard"><h3>${e[0]}</h3><p>${e[1]}</p>${link(s.endingPreview === k ? '✓ Selected' : 'Choose this ending', 'preview:' + k)}</div>`).join('') + '</div>' + (s.endingPreview ? link('Confirm group decision', 'commit') + link('Cancel selection', 'cancel') : ''));
            break;
        case 'resolve':
            screen('The danger has ended', link('Continue', 'resolve'));
            break;
        case 'return':
            screen('Return to the Great Hall', link('Return to supper', 'epilogue'));
            break;
        case 'credits':
            screen('Personal recognition', s.names.map((n, i) => `<p><b>${safe(n)}</b> · ${safe(H[s.results[i]?.house]?.name || 'Student')}<br>${s.participation52?.[i] && s.participation52[i] !== 'Decline' ? 'You helped hold a difficult charm steady. There is a great deal of magic in knowing how to work with others.' : 'I hope you will bring your curiosity and your particular talents with you when you return. We shall be glad to see you.'}</p>`).join('') + link('See the extra place at the table', 'table'));
            break;
        case 'final':
            s.gameComplete = true;
            s.epilogueSeen = true;
            screen('Merry Christmas from Hogwarts', envelope() + `<div class="tablePlaces">${[...s.names, 'Elspeth'].map((n, i) => `<div class="place ${i === s.names.length ? 'extraPlace' : ''}"><span aria-hidden="true"></span><small>${safe(n)}</small></div>`).join('')}</div><p>${s.names.length + 1} places at the table. One is saved for Elspeth.</p><p>${safe(endings52[s.ending]?.[0] || '')}</p>`);
            break;
        default: screen('Resume adventure', '<p>This older checkpoint needs a new run from Act I.</p>');
    }
    h = panel(title, body);
} $('scene').style.backgroundImage = `url('${asset(s.bg)}')`; $('scene').classList.toggle('cold', ['extracting', 'arrested'].includes(s.clockPhase) && id !== 'name'); $('game').innerHTML = h.replace('class="panel"', 'class="panel laterPanel"'); $('magic').textContent = 'Castle Magic ' + s.magic + '/10'; updateGMStatus(); save(); };
const act4 = act;
act = function (a) {
    if (!a.startsWith('v5:')) {
        if (a === 'gm') {
            act4(a);
            if (!$('gmPanel').hidden) {
                let box = $('gmPanel');
                if (!document.getElementById('cacheConfig52')) {
                    box.insertAdjacentHTML('beforeend', '<div id="cacheConfig52"><h3>Physical cache clues</h3>' + cacheDefault.map((t, i) => '<label>' + cacheKeys[i] + ' <input data-cache52="' + i + '" value="' + safe((s.cacheClues || cacheDefault)[i]) + '"></label>').join('<br>') + '</div>');
                }
            }
            return;
        }
        if ((a === 'hub' || a.startsWith('override:') || a.startsWith('physical:')) && ['extracting', 'arrested', 'released', 'resolved'].includes(s.clockPhase))
            return;
        return act4(a);
    }
    let [, k, v, w] = a.split(':'), id = s.stage.slice(3);
    switch (k) {
        case 'start':
            if (s.stage === 'end')
                startLater();
            break;
        case 'disclose':
            if (id !== 'disclose')
                break;
            s.letterDisclosed = v === 'yes';
            if (s.letterDisclosed)
                s.facultyTrust = Math.min(2, s.facultyTrust + 1);
            say52([v === 'yes' ? 'A2-01-LC1' : 'A2-01-LC2', 'RC32-REVIEW', 'A2-01-P01-INTRO'], 'v5_triage');
            break;
        case 'triage':
            say52(['A2-01-P01-INTRO'], 'v5_triage');
            break;
        case 'route':
            if (s.routeApproach)
                break;
            s.routeApproach = v;
            if (v === 'reported')
                s.facultyTrust = Math.min(2, s.facultyTrust + 1);
            talk([L('MCGONAGALL', v === 'reported' ? 'Very well. The library passage is within our protective boundary. Go straight there, together. I shall be at the Hall if you need me.' : 'The library passage is protected. Straight there and back if anything changes. No detours.')], 'v5_libraryIntro');
            break;
        case 'library':
            if (!s.routeApproach)
                break;
            say52(['A2-02-E01-01', 'A2-02-E01-02', s.inventory.mirror ? 'A2-02-E01-04' : 'A2-02-E01-03'], 'v5_retrieve', 'BG-03');
            break;
        case 'retrieve':
            if (!s.inventory.mirror)
                item('mirror', 'Tarnished mirror', 'Historical enchanted mirror.', 'Library');
            s.mirrorBorrowed = true;
            s.mirrorLocation = 'party';
            let known = s.catalogueKnown;
            s.catalogueKnown = true;
            say52([known ? 'A2-02-E01-05' : 'A2-02-E01-06', 'A2-02-E01-07', 'RC32-PINCE-2', 'RC32-PINCE-3', 'A2-02-P01-INTRO'], 'v5_records');
            break;
        case 'select': {
            if (id !== v || !P52[id] || s.reveal52 === id)
                break;
            let i = +w, j = +a.split(':')[4], r = P52[id].rows[i];
            if (!r || !Number.isInteger(j) || j < 0 || j >= r.opts.length)
                break;
            s.answers52 ??= {};
            s.answers52[id] ??= {};
            s.answers52[id][i] = j;
            s.feedback52 = '';
            save();
            if (document.querySelectorAll) {
                for (const el of document.querySelectorAll('[data-row52="' + i + '"] button'))
                    el.setAttribute('aria-pressed', String(el.dataset.act === a));
                const f = $('feedback52');
                if (f)
                    f.textContent = '';
            }
            break;
        }
        case 'check': {
            if (id !== v || !P52[id] || s.reveal52 === id)
                break;
            let p = P52[id], r = puzzleResult52(id);
            if (r.ok)
                finishPuzzle52(id);
            else {
                let lines = [];
                if (r.missing.length)
                    lines.push('Choose an answer for: ' + r.missing.map(i => p.rows[i].text).join(' / ') + '.');
                if (r.wrong.length)
                    lines.push('Review: ' + r.wrong.map(i => p.rows[i].text).join(' / ') + '. ' + (AUTH[p.prefix + '-WRONG']?.[1] || 'Compare the evidence and try again.'));
                s.feedback52 = lines.join(' ');
                let scroll = $('game').querySelector?.('.panel')?.scrollTop || 0;
                render();
                let pn = $('game').querySelector?.('.panel');
                if (pn)
                    pn.scrollTop = scroll;
                if (document.querySelectorAll)
                    for (const i of [...r.missing, ...r.wrong])
                        document.querySelector('[data-row52="' + i + '"]')?.classList.add('reviewRow');
            }
            break;
        }
        case 'hint':
            s.hint52 ??= {};
            s.hint52[id] = (s.hint52[id] || 0) + 1;
            render();
            break;
        case 'accept':
            if (s.reveal52 === id)
                finishPuzzle52(id, true);
            break;
        case 'riddle':
            say52([v === '0' ? 'A2-02-PEE-L1' : 'A2-02-PEE-L2', 'A2-02-PEE-L3'], 'v5_passage');
            break;
        case 'figure':
            if (id !== 'passage')
                break;
            s.passageLeadKnown = true;
            say52([...(s.keeperConcernExpressed ? ['A2-02-PEE-C'] : []), 'A2-03-E01-01', 'A2-03-E01-03'], 'v5_keeper');
            break;
        case 'keeper':
            if (id !== 'keeper')
                break;
            s.keeperApproach = ['help', 'question', 'refuse'][+v];
            s.keeperRapport = [1, 0, -1][+v];
            say52(['A2-03-D01-' + ['A', 'B', 'C'][+v], ...(false ? ['A2-03-E01-OPEN'] : []), 'A2-03-E01-05', 'A2-03-E02-01', 'A2-03-E02-02'], 'v5_cacheIntro');
            break;
        case 'read':
            showLetter52();
            talk([L('LETTER', s.inventory.letter.desc)], s.stage);
            break;
        case 'cacheIntro':
            say52(seq('A2-04-E01-', 3), 'v5_cache');
            break;
        case 'cache':
            if (id === 'cache' && !s.cache52?.[+v]) {
                cacheFind52(+v);
                say52(['A2-04-FIND-' + cacheKeys[+v]], 'v5_cache');
            }
            break;
        case 'cacheDone':
            if (id === 'cache' && Object.keys(s.cache52 || {}).length === 3)
                say52(['A2-04-E02-01', 'A2-05-E01-01', 'A2-05-P01-INTRO'], 'v5_procedure');
            break;
        case 'memory':
            say52(seq('A2-06-CS01-', 11), 'v5_name', 'BG-03');
            break;
        case 'identity':
            if (id === 'name')
                recall52();
            break;
        case 'sendFindings':
            s.findingsSent = true;
            say52(['A2-06-E02-01', 'A2-06-E02-02', 'A2-06-E02-03'], 'v5_chamberIntro');
            break;
        case 'chamber':
            s.chamberProtectionReady = true;
            if (![...Array(17)].every((_, i) => s.journal['C' + String(i + 1).padStart(2, '0')]) || !['letter', 'mirror', 'key', 'reversal'].every(x => s.inventory[x]))
                return;
            say52([...seq('A3-01-E01-', 4), ...(s.keeperApproach ? ['A3-01-CB-' + ({ help: 'A', question: 'B', refuse: 'C' })[s.keeperApproach]] : []), 'A3-01-E01-05'], 'v5_clock', 'DC-CLOCK');
            break;
        case 'review':
            talk([L('NARRATOR', CLUE52.C13)], 'v5_clock');
            break;
        case 'arrest':
            if (id === 'clock')
                arrest52();
            break;
        case 'tools':
            if (id !== 'tools' || s.clockPhase !== 'arrested')
                break;
            s.anchorPlaced = true;
            s.mirrorAligned = true;
            say52(['A3-02-E01-01', 'A3-02-E01-02', 'A3-02-P01-02'], 'v5_echoes');
            break;
        case 'anchor':
            if (id !== 'align')
                break;
            s.anchorPlaced = true;
            render();
            break;
        case 'align':
            if (id !== 'align')
                break;
            s.mirrorAligned = true;
            render();
            break;
        case 'echoes':
            if (s.anchorPlaced && s.mirrorAligned)
                say52(['A3-02-P01-02'], 'v5_echoes');
            break;
        case 'echo':
            if (+v === 1 && s.clockPhase === 'arrested' && s.anchorPlaced && s.mirrorAligned) {
                s.originalIdentified = true;
                s.feedback52 = '';
                go('v5_separate');
            }
            else {
                s.feedback52 = A('A3-02-P01-WRONG')[1];
                render();
            }
            break;
        case 'place':
            if (id === 'separate') {
                s.separationRC ??= {};
                s.separationRC[v] = w;
                render();
            }
            break;
        case 'confirmSeparate':
            if (id === 'separate') {
                if (s.separationRC?.[1] === 'keep' && s.separationRC?.[0] === 'return' && s.separationRC?.[2] === 'return') {
                    s.originalSeparated = true;
                    s.feedback52 = '';
                    say52(['A3-02-P01-03', 'A3-02-P01-04', 'A3-02-P01-05'], 'v5_ritual');
                }
                else {
                    s.feedback52 = 'The sisters’ invitation stays apart; the Hall and courtyard memories belong to others.';
                    render();
                }
            }
            break;
        case 'charm':
            if (id !== 'ritual')
                break;
            s.charmReady = true;
            render();
            break;
        case 'join':
            if (id !== 'ritual')
                break;
            s.participation52 ??= {};
            s.participation52[v] = ['Silent Recollection', 'Cherished Christmas Memory', 'Wish', 'Rhythm or Gesture', 'Decline'][+w];
            render();
            break;
        case 'release':
            if (id === 'ritual')
                release52();
            break;
        case 'choices':
            if (!s.memoriesRestored || s.clockPhase !== 'released')
                break;
            evidence(18);
            say52(seq('A3-03-E01-', 5), 'v5_choice');
            break;
        case 'preview':
            if (id !== 'choice' || !endings52[v])
                break;
            s.endingPreview = v;
            render();
            break;
        case 'cancel':
            delete s.endingPreview;
            render();
            break;
        case 'commit':
            if (id === 'choice')
                ending52(s.endingPreview);
            break;
        case 'resolve':
            epilogue52();
            break;
        case 'epilogue':
            say52([...seq('A3-04-CS01-', 6), ...(s.peevesFavor ? ['A3-04-PEE-H'] : []), 'A3-04-END-' + endings52[s.ending][2], 'A3-04-E01-01'], 'v5_credits', 'BG-02');
            break;
        case 'table':
            say52(seq('A3-04-CS02-', 5), 'v5_final', 'BG-02');
            break;
        case 'assist':
            if (P52[id]) {
                s.answers52 ??= {};
                s.answers52[id] = Object.fromEntries(P52[id].rows.map((r, i) => [i, r.answer]));
                s.reveal52 = id;
                s.assisted5 ??= [];
                s.assisted5.push(id);
                s.feedback52 = 'GM assistance: review the completed evidence before continuing.';
                render();
            }
            else if (id === 'cache') {
                let missing = cacheKeys.map((_, i) => i).filter(i => !s.cache52?.[i]);
                missing.forEach(i => cacheFind52(i, true));
                say52(['A2-04-GM', ...missing.map(i => 'A2-04-FIND-' + cacheKeys[i])], 'v5_cache');
            }
            else if (id === 'keeper') {
                s.keeperApproach = null;
                s.keeperRapport = 0;
                say52(['A2-03-E01-05', 'A2-03-E02-01', 'A2-03-E02-02'], 'v5_cacheIntro');
            }
            else if (id === 'clock')
                arrest52();
            else if (id === 'align') {
                s.anchorPlaced = s.mirrorAligned = true;
                act('v5:echoes');
            }
            else if (id === 'echoes') {
                act('v5:echo:1');
            }
            else if (id === 'separate') {
                s.separationRC = { 0: 'return', 1: 'keep', 2: 'return' };
                render();
            }
            else if (id === 'ritual') {
                s.charmReady = true;
                release52();
            }
            break;
    }
};
document.addEventListener('change', e => { let ci = e.target.dataset.cache52; if (ci !== undefined) {
    s.cacheClues ??= [...cacheDefault];
    s.cacheClues[+ci] = e.target.value;
    save();
    return;
} let x = e.target.dataset.p52; if (!x)
    return; let [id, i] = x.split(':'); s.answers52 ??= {}; s.answers52[id] ??= {}; if (e.target.value === '')
    delete s.answers52[id][i];
else
    s.answers52[id][i] = +e.target.value; save(); });
// Name becomes observable at the end of the memory, independent of opening the letter.
const next52 = next;
next = function () { if (s.stage === 'dialogue' && s.line === s.queue.length - 1 && s.next === 'v5_cacheIntro')
    evidence(10); if (s.stage === 'dialogue' && s.line === s.queue.length - 1 && s.next === 'v5_name') {
    s.letterRecipientKnown = true;
    evidence(15);
    if (s.inventory.letter) {
        s.inventory.letter.name = 'Extra invitation — Elspeth';
        s.inventory.letter.desc = s.letterContentsKnown ? letterText.replace('______', 'Elspeth') : 'Sealed envelope. Recipient: Elspeth.';
    }
} next52(); };
render();
