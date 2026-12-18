/* RC4 audition voice manifest — approved source metadata, audio files local only. */
const AUDITION_VOICES = [
  {
    "id": "aud_dumbledore_01",
    "speaker": "Dumbledore",
    "text": "Welcome! Welcome to Hogwarts! I am delighted that you could join us for Christmas.",
    "audio": "assets/audio/auditions/aud_dumbledore_01.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_dumbledore_02",
    "speaker": "Dumbledore",
    "text": "No.",
    "audio": "assets/audio/auditions/aud_dumbledore_02.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_mcgonagall_01",
    "speaker": "McGonagall",
    "text": "Headmaster.",
    "audio": "assets/audio/auditions/aud_mcgonagall_01.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_mcgonagall_02",
    "speaker": "McGonagall",
    "text": "Students, remain together!",
    "audio": "assets/audio/auditions/aud_mcgonagall_02.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_sorting_hat_01",
    "speaker": "Sorting Hat",
    "text": "Christmas Eve? Really? I had rather hoped to spend the evening beside the fire. Very well. Let’s see what we’ve got.",
    "audio": "assets/audio/auditions/aud_sorting_hat_01.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_sorting_hat_02",
    "speaker": "Sorting Hat",
    "text": "Not easily frightened, are you? Or perhaps frightened and willing to carry on anyway. There’s an important difference. Better be... GRYFFINDOR!",
    "audio": "assets/audio/auditions/aud_sorting_hat_02.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_peeves_01",
    "speaker": "Peeves",
    "text": "Firsties! Firsties! Fresh from the Hat! One looks confused and another looks flat!",
    "audio": "assets/audio/auditions/aud_peeves_01.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_peeves_02",
    "speaker": "Peeves",
    "text": "Didn’t laugh, though. Didn’t even tell me to be quiet. Just said, “That’s not her voice.”",
    "audio": "assets/audio/auditions/aud_peeves_02.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_flitwick_01",
    "speaker": "Flitwick",
    "text": "Ah! Wonderful! You’re here! I do hope you’ve been enjoying yourselves.",
    "audio": "assets/audio/auditions/aud_flitwick_01.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_flitwick_02",
    "speaker": "Flitwick",
    "text": "Good gracious... Minerva? Why is there a tree in the Great Hall?",
    "audio": "assets/audio/auditions/aud_flitwick_02.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_snape_01",
    "speaker": "Snape",
    "text": "I would prefer that you use your brains first.",
    "audio": "assets/audio/auditions/aud_snape_01.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_snape_02",
    "speaker": "Snape",
    "text": "Hmm. That was not part of the demonstration.",
    "audio": "assets/audio/auditions/aud_snape_02.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_madam_pince_01",
    "speaker": "Madam Pince",
    "text": "No food. No running. No unnecessary noise. And absolutely no experimental magic near the books.",
    "audio": "assets/audio/auditions/aud_madam_pince_01.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_madam_pince_02",
    "speaker": "Madam Pince",
    "text": "Oh. That is peculiar. I don’t recall it doing that before.",
    "audio": "assets/audio/auditions/aud_madam_pince_02.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_mara_vale_01",
    "speaker": "Mara Vale",
    "text": "You should see Hogwarts at Christmas!",
    "audio": "assets/audio/auditions/aud_mara_vale_01.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_mara_vale_02",
    "speaker": "Mara Vale",
    "text": "Until then, there will always be a place for you at my table.",
    "audio": "assets/audio/auditions/aud_mara_vale_02.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_elspeth_01",
    "speaker": "Elspeth",
    "text": "Do the ghosts come to supper too?",
    "audio": "assets/audio/auditions/aud_elspeth_01.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_elspeth_02",
    "speaker": "Elspeth",
    "text": "Will you save me a place at your table?",
    "audio": "assets/audio/auditions/aud_elspeth_02.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_the_keeper_01",
    "speaker": "The Keeper",
    "text": "There you are.",
    "audio": "assets/audio/auditions/aud_the_keeper_01.mp3",
    "scene": "Auditions"
  },
  {
    "id": "aud_the_keeper_02",
    "speaker": "The Keeper",
    "text": "Again. Just once more.",
    "audio": "assets/audio/auditions/aud_the_keeper_02.mp3",
    "scene": "Auditions"
  }
];

// Full text + speaker matching only. Typographical punctuation is normalized, not wording.
const RecordedVoiceRC4 = (() => {
    const exactIds = ['aud_dumbledore_02','aud_mcgonagall_02','aud_sorting_hat_01','aud_peeves_01','aud_flitwick_02','aud_snape_02'];
    const norm=t=>String(t??'').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/…/g,'...').replace(/\s+/g,' ').trim();
    const byId=id=>AUDITION_VOICES.find(r=>r.id===id);
    const canon=p=>({'MADAM PINCE':'PINCE','MARA VALE':'MARA','THE KEEPER':'KEEPER','YOUNGER GIRL':'ELSPETH'}[String(p).toUpperCase()]||String(p).toUpperCase());
    const keeperIds=['aud_the_keeper_01','aud_the_keeper_02'];
    function match(t,person){
        const who=canon(person);
        if(['UNKNOWN VOICE','KEEPER'].includes(who)&&norm(t)===norm(keeperIds.map(id=>byId(id).text).join(' ')))return keeperIds.map(byId);
        const row=exactIds.map(byId).find(r=>canon(r.speaker)===who&&norm(r.text)===norm(t));
        return row?[row]:[];
    }
    let active=null, sequence=0;
    function stop(){
        sequence++;
        if(active){active.onended=null;active.onerror=null;try{active.pause();active.currentTime=0;}catch(e){}active=null;}
    }
    function play(rows,{onStatus=()=>{},onFailure=()=>{},onEnd=()=>{}}={}){
        stop();const run=sequence;
        if(!rows.length||typeof window.Audio!=='function'){onFailure(rows);return;}
        function next(i){
            if(run!==sequence)return;
            if(i>=rows.length){active=null;onEnd();return;}
            let audio;
            try{audio=new window.Audio(rows[i].audio);}catch(e){onFailure(rows.slice(i));return;}
            active=audio;let settled=false;
            const fail=()=>{if(settled||run!==sequence||active!==audio)return;settled=true;stop();onFailure(rows.slice(i));};
            audio.onerror=fail;
            audio.onended=()=>{if(settled||run!==sequence||active!==audio)return;settled=true;audio.onended=null;audio.onerror=null;next(i+1);};
            try{const promise=audio.play();if(promise?.then)promise.then(()=>{if(!settled&&run===sequence&&active===audio)onStatus(rows[i]);},fail);else onStatus(rows[i]);}catch(e){fail();}
        }
        next(0);
    }
    function statusText(row){
        if(exactIds.includes(row.id))return row.id==='aud_snape_02'?'Exact shorter line; current route uses a longer line':'Exact dialogue match';
        if(keeperIds.includes(row.id))return 'Joined Keeper reveal';
        return 'Audition only — dialogue differs or is not currently spoken';
    }
    function preview(id){
        const row=byId(id);if(!row)return;
        const status=t=>{const node=document.getElementById('auditionVoiceStatus');if(node)node.textContent=t;};
        if(s.stage==='chimes'){status('Finish or pause the bell cinematic before previewing dialogue.');return;}
        stopVoice();if(typeof stopBellPreview==='function')stopBellPreview();
        status('Loading '+row.speaker+'…');
        play([row],{onStatus:()=>status('Playing '+row.speaker+': '+row.text),onFailure:()=>status('Recording could not play. Check the audio asset add-on and try again.'),onEnd:()=>status('Finished: '+row.speaker)});
    }
    function panel(){
        return '<fieldset id="auditionVoices"><legend>Voice auditions (RC4 test)</legend><p class="gmSmall">Preview the 20 approved samples without changing game progress. Matching lines play automatically when Voice is on.</p><button data-act="audition:stop">Stop voice preview</button><p id="auditionVoiceStatus" role="status">Select a recording.</p>'+AUDITION_VOICES.map((r,i)=>'<div class="auditionEntry"><button data-act="audition:'+r.id+'">'+safe(r.speaker+' · '+(i%2+1))+'</button><small>'+safe(statusText(r))+'</small><p>'+safe(r.text)+'</p></div>').join('')+'</fieldset>';
    }
    return {match,play,stop,preview,panel,statusText};
})();
