"""Offline Chromium regression for the integrated RC4 celestial clock."""
from pathlib import Path
from collections import deque
from playwright.sync_api import sync_playwright
import os
ROOT=Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1366,'height':768})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto((ROOT/'index.html').as_uri())
    def js(code):return page.evaluate(code)
    def click(id):page.locator('#cc-'+id).click()
    def start():
        js("act('gmtest:astronomy')")
        assert js('s.stage')=='astronomy'
        assert js('CelestialClock.getState().positions')==[3,2,4]
        assert js('!s.journal.C05')
    page.on('dialog',lambda d:d.accept())
    start()
    assert js("Array.from(document.querySelectorAll('#celestialClock img')).every(x=>x.complete&&x.naturalWidth>0)")
    assert page.locator('#cc-revelation').is_hidden()
    assert page.locator('#cc-xiii').evaluate('(e)=>getComputedStyle(e).opacity')=='0'
    page.screenshot(path='/tmp/rc4-clock-start.png')
    click('control0')
    assert js('CelestialClock.getState().positions')==[5,3,4]
    assert js('CelestialClock.turn(1)') is False
    page.wait_for_timeout(550)
    click('undo')
    assert js('CelestialClock.getState().positions')==[3,2,4]
    for _ in range(3):click('hint')
    assert 'Suggested next move' in page.locator('#cc-hints').inner_text()
    click('reset')
    click('control2');page.wait_for_timeout(550)
    saved=js('CelestialClock.getState()')
    page.reload()
    assert js('CelestialClock.getState()')==saved
    click('reset')
    js("window.events=[];window.addEventListener('celestial-clock:complete',e=>events.push(e.detail))")
    for i in [0,0,1,1,2]:
        click('control'+str(i));page.wait_for_timeout(550)
    assert js('!s.journal.C05')
    assert page.locator('#cc-revelation').is_hidden()
    page.wait_for_timeout(1200)
    assert 0<page.locator('#cc-dots .lit').count()<12
    page.wait_for_timeout(2200)
    assert page.locator('#cc-dots .lit').count()==12
    assert page.locator('#cc-revelation').is_visible()
    assert js("events.length===1&&!events[0].assisted&&events[0].clueId==='C05'&&!!s.journal.C05&&s.done.includes('A1-06-P01')")
    assert page.locator('#cc-undo').is_disabled() and page.locator('#cc-reset').is_disabled()
    assert js('CelestialClock.reset()') is False
    page.screenshot(path='/tmp/rc4-clock-solved.png')
    page.reload()
    assert page.locator('#cc-revelation').is_visible()
    assert js('!!s.journal.C05')
    click('continue')
    assert js('s.next')=='astroDone'
    js("act('next');act('next')")
    assert js("s.stage==='hub'&&s.done.includes('astronomy')")
    start()
    js("act('override:astronomy')")
    assert js('!s.journal.C05')
    page.wait_for_timeout(450)
    page.reload()
    page.wait_for_timeout(3100)
    assert js("s.celestialClock.assisted&&!!s.journal.C05")
    assert page.locator('#cc-revelation').is_visible()
    start()
    js('CelestialClock.setReduced(true)')
    for i in [0,0,1,1,2]:
        js('CelestialClock.turn('+str(i)+')');page.wait_for_timeout(30)
    # Save DURING final rotation/reveal and re-open; no early clue and no duplicate reward.
    assert js('!s.journal.C05')
    page.reload();page.wait_for_timeout(3100)
    assert js("s.done.filter(x=>x==='A1-06-P01').length===1&&!!s.journal.C05")
    # Independent reverse BFS, actual runtime shortest-path implementation.
    q=deque([(0,0,0)]);dist={(0,0,0):0}
    while q:
        v=q.popleft()
        for i in range(3):
            n=tuple((x-(2 if j==i else 1 if j==(i+1)%3 else 0))%8 for j,x in enumerate(v))
            if n not in dist:dist[n]=dist[v]+1;q.append(n)
    paths=js("""()=>{const out={};for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++){const v=[a,b,c],p=CelestialClock.shortest(v);if(p.reduce((q,i)=>CelestialClock.step(q,i),v).some(Boolean))throw Error('invalid path');out[v.join()]=p.length;}return out}""")
    assert len(paths)==512 and all(paths[','.join(map(str,k))]==v for k,v in dist.items())
    start();page.set_viewport_size({'width':390,'height':844})
    page.screenshot(path='/tmp/rc4-clock-mobile.png')
    assert js('document.documentElement.scrollWidth<=innerWidth')
    page.locator('#cc-control0').focus();page.keyboard.press('Enter')
    assert js('CelestialClock.getState().positions')==[5,3,4]
    assert not errors,errors
    browser.close()
    print('PASS: offline browser, actual controls, 512 shortest paths, hints, animation lock, save/resume, timed 12+XIII reveal, C05 once, continuation, GM assist, keyboard and mobile width.')
