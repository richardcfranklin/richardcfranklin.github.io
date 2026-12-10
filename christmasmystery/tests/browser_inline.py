"""Chromium rendering fallback when local navigation is blocked. Test-only storage shim and inlined image copies."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
from io import BytesIO
import re,base64,json,os
root=Path(__file__).resolve().parents[1]; assets={}
for p in list((root/'assets/v5').rglob('*.png'))+list((root/'assets/runtime').glob('*.png'))+list((root/'assets/rc1').rglob('*.png')):
 if any(x in p.parts for x in ['reference_sheets','placement_guides','concepts']):continue
 im=Image.open(p);im.thumbnail((1200,1200));buf=BytesIO();im.save(buf,'WEBP',quality=82);assets[str(p.relative_to(root))]='data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()
html=re.sub(r'<script src="[^"]+"></script>','',(root/'index.html').read_text()).replace('<link rel="stylesheet" href="css/game.css">','<style>'+(root/'css/game.css').read_text()+'</style>')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']); errors=[]
 def setup(n):
  page=b.new_page(viewport={'width':1280,'height':720} if n!=10 else {'width':1024,'height':768},reduced_motion='reduce');page.set_default_timeout(3500);page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html)
  page.evaluate('''assets=>{window.__assets=assets;window.__save={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__save[k]??null,setItem:(k,v)=>window.__save[k]=String(v),clear:()=>window.__save={}}});const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,get:d.get,set(v){d.set.call(this,v.replace(/src="(assets\\/[^\"]+)"/g,(m,p)=>'src="'+(window.__assets[p]||p)+'"'))}})}''',assets)
  for f in ['assets','data','story','state','bell-track','audio','hotfix','visual','rc-art','game','authorized','later','rc-final']:
   src=(root/'js'/f'{f}.js').read_text()
   if f in ('assets','rc-art'):src+='\nfor(const k in ASSETS)if(window.__assets[ASSETS[k]])ASSETS[k]=window.__assets[ASSETS[k]];'
   page.add_script_tag(content=src)
  return page
 def click(a):page.locator('[data-act="'+a+'"]').first.evaluate('(el)=>el.click()')
 def stage():return page.evaluate('s.stage')
 def dialogue():
  for _ in range(50):
   if stage()!='dialogue':return
   click('next')
  raise Exception('dialogue loop')
 def snap(name):
  if n==6 and os.getenv('V51_SHOTS'):page.screenshot(path=str(Path(os.environ['V51_SHOTS'])/(name+'.png')),animations='disabled')
 n=6;page=setup(n)
 def step(a):click(a);dialogue()
 step('begin');step('delivered');step('letter:opened')
 for i in range(n):
  for j in range(3):click('answer:'+str(i%4))
  step('student')
 for room in ['library','potions','courtyard','astronomy']:
  step('room:'+room)
  if room=='library':
   for o in ['quill','hourglass','mirror']:click('object:'+o)
   click('libraryFinish');step('mirrorTurn');step('borrow')
  if room=='potions':
   for i,v in enumerate([1,2,0]):page.locator(f'[data-bottle="{i}"]').evaluate('(el,v)=>{el.value=String(v);el.dispatchEvent(new Event("input",{bubbles:true}))}',v)
   step('checkPotions');step('transferDone')
  if room=='courtyard':
   for i in range(3):step(f'peeves:{i}:0')
  if room=='astronomy':step('star:2');step('starDone')
 step('charms');click('gm');click('physical:assisted');click('gm');dialogue();step('afterBell');step('v5:start');step('v5:triage')
 def solve(id):
  assert stage()=='v5_'+id,(id,stage())
  sol=page.evaluate(f'P52.{id}.rows.map(x=>x.answer)')
  for i,v in enumerate(sol):click(f'v5:select:{id}:{i}:{v}')
  print(id,sol,page.evaluate('s.answers52'),flush=True);step('v5:check:'+id);print(id,stage(),page.evaluate('s.feedback52'),errors,flush=True)
 solve('triage');step('v5:route:reported');step('v5:library');step('v5:retrieve');solve('records')
 if stage()=='v5_riddle':step('v5:riddle:0')
 step('v5:figure');step('v5:keeper:1');step('v5:cacheIntro')
 for i in range(3):step('v5:cache:'+str(i))
 step('v5:cacheDone');solve('procedure');click('rcdiff:0');click('rcdiff:1');click('rcdiff:2');step('rcconclude:1');step('v5:memory');step('v5:identity');solve('identity');step('v5:sendFindings');step('v5:chamber');step('v5:arrest');step('v5:tools');click('v5:anchor');click('v5:align');step('v5:echoes');step('v5:echo:1');click('v5:place:0:return');click('v5:place:1:keep');click('v5:place:2:return');step('v5:confirmSeparate');click('v5:charm');click('v5:join:0:3');step('v5:release');step('v5:choices');click('v5:preview:repair');step('v5:commit');step('v5:resolve');step('v5:epilogue');step('v5:table');assert stage()=='v5_final';assert page.evaluate('Object.keys(s.journal).filter(k=>/^C[0-9][0-9]$/.test(k)).length')==18;assert not errors,errors;print('6-player browser path passed',flush=True);b.close()
