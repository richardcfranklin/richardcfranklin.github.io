from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']); page=b.new_page(viewport={'width':1280,'height':720}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(Path('index.html').resolve().as_uri()); print(page.title());
 def click(a): page.locator('[data-act="'+a+'"]').first.click()
 def stage():return page.evaluate('s.stage')
 def dialogue():
  for _ in range(40):
   if stage()!='dialogue':return
   click('next')
  raise Exception('dialogue loop')
 for n,branch in [(6,'opened'),(3,'reported'),(10,'concealed')]:
  page.evaluate('localStorage.clear()');page.reload();
  for _ in range(abs(n-6)):click('add' if n>6 else 'remove:0')
  click('begin');dialogue();click('delivered');dialogue();click('letter:'+branch);dialogue()
  for i in range(n):
   for j in range(3):click('answer:'+str(i%4))
   click('student')
  dialogue();assert stage()=='hub';assert page.evaluate('s.results.length')==n
  for room in (['library','potions','courtyard','astronomy'] if n==6 else ['astronomy','courtyard','potions','library']):
   click('room:'+room);dialogue()
   if room=='library':
    for o in ['quill','hourglass','mirror']:click('object:'+o)
    click('libraryFinish');dialogue();click('borrow')
   elif room=='potions':
    for i,v in enumerate([1,2,0]):page.locator(f'[data-bottle="{i}"]').select_option(str(v))
    click('checkPotions');dialogue();click('transferDone');dialogue()
   elif room=='courtyard':
    for i in range(3):click(f'peeves:{i}:0');dialogue()
   else:click('star:2');dialogue();click('starDone');dialogue()
   assert stage()=='hub',stage()
  click('charms');dialogue();click('gm');click('physical:'+('success' if n==6 else 'assisted'));click('gm');dialogue();assert stage()=='chimes';click('afterBell');dialogue();assert stage()=='end';assert page.evaluate('Object.keys(s.journal).filter(x=>/^C0/.test(x)).length')==6;page.reload();assert stage()=='end';print(n,branch,'passed')
 assert not errors,errors
 b.close()
