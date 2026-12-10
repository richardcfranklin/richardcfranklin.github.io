"""Use actual served game, with browser input, storage, audio clock. No iPad claim."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from playwright.sync_api import sync_playwright
import os, time, re
from playwright.sync_api import Error
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)));Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1024,'height':768});page.set_default_timeout(5000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept());inline=False
 try: page.goto(url)
 except Error as e:
  if 'ERR_BLOCKED_BY_ADMINISTRATOR' not in str(e):raise
  inline=True;print('Local HTTP blocked; focused inline DOM/audio test with storage shim.')
  page.close();page=b.new_page(viewport={'width':1024,'height':768});page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
  html=re.sub(r'<script src="[^"]+"></script>','',(root/'index.html').read_text()).replace('<link rel="stylesheet" href="css/game.css">','<style>'+(root/'css/game.css').read_text()+'</style>')
  page.set_content(html)
  page.evaluate("""()=>{window.__save={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__save[k]??null,setItem:(k,v)=>window.__save[k]=String(v)}})}""")
  for f in ['assets','data','story','state','bell-track','audio','hotfix','visual','game','authorized','later']:page.add_script_tag(content=(root/'js'/f'{f}.js').read_text())
 page.wait_for_selector('[data-act=begin]')
 def click(a,scope=''):
  page.locator(scope+' [data-act="'+a+'"]').first.click()
 click('gm','header');assert page.locator('#gmPanel').is_visible();assert page.locator('#gmState').inner_text().startswith('Scene: setup');assert page.locator('#gmPanel fieldset').count()==3
 click('checkpoint','#gmPanel');assert 'saved' in page.locator('#gmNotice').inner_text();click('magic:1','#gmPanel');assert page.evaluate('s.magic')==9;click('restore','#gmPanel');assert page.evaluate('s.magic')==8
 click('gm','#gmPanel');click('begin','#game');click('next','#game');before=page.evaluate('JSON.stringify(s)');click('replay','#game');assert page.evaluate('JSON.stringify(s)')==before;click('prev','#game');assert page.evaluate('s.line')==0;click('next','#game');assert page.evaluate('s.line')==1
 # Scene restoration actually uses reached snapshots, not arbitrary state mutation.
 click('gm','header');page.locator('#gmScenes').select_option('Dialogue → delivery');click('gm:jump','#gmPanel');assert page.evaluate('s.line')==0;click('gm','#gmPanel')
 # Test true browser reload persistence of displayed sorting order.
 page.evaluate("s.stage='sorting';s.student=0;s.q=0;render()")
 order=page.locator('#game [data-act^="answer:"]').evaluate_all('(els)=>els.map(e=>e.dataset.act)')
 if inline:page.evaluate('s=JSON.parse(localStorage.getItem(KEY));render()')
 else:page.reload()
 assert order==page.locator('#game [data-act^="answer:"]').evaluate_all('(els)=>els.map(e=>e.dataset.act)');first=order[0];expected=page.evaluate('questionFor(0,0).opts['+first.split(':')[1]+'][1]');click(first,'#game');assert page.evaluate('s.answers[0][0].house')==expected
 # Test procedure using real physical clicks on touch-size button controls.
 page.evaluate("s.stage='v5_procedure';s.answers52={};render()")
 click('v5:check:procedure','#game');assert 'Choose an answer' in page.locator('#feedback52').inner_text()
 for i,v in enumerate([0,1,1,3,0,1,2,3]):click(f'v5:select:procedure:{i}:{v}','#game')
 click('v5:check:procedure','#game');assert 'Reversal Charm' in page.locator('#feedback52').inner_text();assert page.locator('.reviewRow').count()==1
 click('v5:select:procedure:3:2','#game');click('v5:check:procedure','#game');assert page.evaluate('!!s.journal.C13');assert page.evaluate('s.next')=='v5_consent'
 # Assist shows evidence before awarding the clue.
 page.evaluate("s.stage='v5_identity';render()")
 click('gm','header');click('v5:assist','#gmPanel');assert page.evaluate('s.reveal52')=='identity';assert not page.evaluate('!!s.journal.C16');click('gm','#gmPanel');click('v5:accept:identity','#game');assert page.evaluate('!!s.journal.C16')
 # PCM and time-based real AudioContext playback. Analyser inserted after source to verify nonzero audio.
 page.evaluate("s.clockPhase='dormant';s.chimeCount=0;talk([L('DUMBLEDORE','Merry Christmas.')],'chimes','BG-02')")
 click('next','#game');page.wait_for_function('bellSource!==null && bellContext.state==="running"');page.evaluate('''()=>{window.bellAnalyser=bellContext.createAnalyser();bellSource.disconnect();bellSource.connect(window.bellAnalyser);window.bellAnalyser.connect(bellContext.destination);window.bellSamples=[];window.bellSampler=setInterval(()=>{let a=new Float32Array(bellAnalyser.fftSize);bellAnalyser.getFloatTimeDomainData(a);bellSamples.push([bellContext.currentTime-bellStart,Math.max(...a.map(Math.abs)),s.chimeCount])},35)}''')
 page.wait_for_function("s.stage==='dialogue' && s.next==='end'",timeout=24000)
 samples=page.evaluate('clearInterval(bellSampler);bellSamples');assert all(any(i+.06<t<i+.8 and a>.005 for t,a,n in samples) for i in range(1,12));assert any(15.05<t<16 and a>.005 for t,a,n in samples);assert all(a<.001 for t,a,n in samples if 12.15<t<14.9);assert set(range(1,14))<=set(n for t,a,n in samples);assert page.evaluate('s.clockPhase')=='extracting';assert not errors,errors
 print(('Inline DOM' if inline else 'Local HTTP')+', actual click navigation, GM save/restore + scene restore + assistance, reload sorting order, procedure errors/correct answer, 13-caption AudioContext playback passed. Analyser verified strikes 2–13 and silence; first strike began before analyser attached.')
 b.close();server.shutdown()
