"""Native browser smoke test for the installed Great Hall encounter."""
from pathlib import Path
from os import environ
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
for name in ('hall','feather','flitwick','mcgonagall'):
    assert (ROOT/f'assets/props/witness/{name}.webp').is_file(), 'Install the witness asset add-on first'
with sync_playwright() as p:
    args={'headless':True}
    if environ.get('CHROMIUM_PATH'): args['executable_path']=environ['CHROMIUM_PATH']
    browser=p.chromium.launch(**args)
    for size in [{'width':1920,'height':1080},{'width':1024,'height':768},{'width':390,'height':844}]:
        page=browser.new_page(viewport=size); errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto((ROOT/'index.html').as_uri())
        page.evaluate("act('gmtest:v5_triage')")
        page.locator('.wrHall').wait_for()
        assert page.locator('.wrSpot').count()==6
        for i,id in enumerate(['festive','magic','flitwick','mcgonagall','programme','gift']):
            selector=f'[data-act="witness:inspect:{id}"]'
            page.locator(('.wrSmallMap ' if size['width']<650 else '.wrHall ')+selector).click()
            page.locator(f'.wrDialog [data-act="witness:observe:{id}"]').click()
            assert 'Observation recorded' in page.locator('.wrDialog').inner_text()
            if i==0:
                page.reload()
                assert 'Observation recorded' in page.locator('.wrDialog').inner_text()
            page.locator('.wrDialog [data-act="witness:close"]').click()
            assert f'{i+1} / 6 investigated' in page.locator('.wrHeader').inner_text()
        page.locator('[data-act="witness:report"]').click()
        page.locator('[data-act="witness:theory:0"]').click()
        assert 'your levitation charm worked' in page.locator('.wrDialog').inner_text()
        page.locator('[data-act="witness:theory:2"]').click()
        assert 'C07' in page.locator('.wrDialog').inner_text()
        page.locator('[data-act="witness:continue"]').click()
        assert page.evaluate("!!s.journal.C07 && s.next==='v5_libraryIntro'")
        assert not errors,errors
        page.close()
    browser.close()
print('PASS: native witness report hotspot clicks, mobile map, reload, report and continuation.')
