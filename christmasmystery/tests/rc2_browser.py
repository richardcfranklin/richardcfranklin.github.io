"""RC2 rendered approval frames and control-path test. The sandbox blocks navigations,
so use actual release HTML/CSS/JS in an inline Chromium document with a localStorage shim.
Artwork is loaded from the packaged originals/derivatives, re-encoded at display resolution.
No mockup redraws. These are rendered screenshots, not device/Safari verification.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
from io import BytesIO
import base64,re,json,os,sys
root=Path(__file__).resolve().parents[1]
out=Path(os.environ.get('RC2_SHOTS','/tmp/rc2-shots'));out.mkdir(parents=True,exist_ok=True)
mods=['assets','data','story','state','bell-track','audio','hotfix','visual','rc-art','game','authorized','later','rc-final','rc2','gm-test-jump']
html=re.sub(r'<script src="[^"]+"></script>','',(root/'index.html').read_text()).replace('<link rel="stylesheet" href="css/game.css">','<style>'+(root/'css/game.css').read_text()+'</style>')
# Only map the assets a rendered frame actually references. This avoids loading the entire 200 MB package into the harness.
def datauri(path):
    f=root/path
    if not f.is_file():raise FileNotFoundError(path)
    im=Image.open(f).convert('RGBA' if 'A' in Image.open(f).getbands() else 'RGB')
    im.thumbnail((1460,950),Image.Resampling.LANCZOS)
    buf=BytesIO();im.save(buf,'WEBP',quality=90,method=2)
    return 'data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']); errors=[]
    def setup(width=1366,height=900):
        page=b.new_page(viewport={'width':width,'height':height},reduced_motion='no-preference',device_scale_factor=1);page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept());page.set_content(html,wait_until='domcontentloaded',timeout=8000)
        page.evaluate('''()=>{window.__save={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__save[k]??null,setItem:(k,v)=>window.__save[k]=String(v),clear:()=>window.__save={}}});window.confirm=()=>true}''')
        for f in mods:page.add_script_tag(content=(root/'js'/f'{f}.js').read_text())
        return page
    def assets_for_scene(page):
        # Use the actual paths resolved by the game at this exact state.
        paths=page.evaluate('''()=>{let all=[...document.querySelectorAll('#scene img')].map(i=>i.getAttribute('src')).filter(p=>p&&p.startsWith('assets/'));let b=document.querySelector('#scene').style.backgroundImage.match(/assets\/[^"')]+/);if(b)all.push(b[0]);return [...new Set(all)]}''')
        mapping={f:datauri(f) for f in paths}
        page.evaluate('''map=>{for(const i of document.querySelectorAll('#scene img')){let p=i.getAttribute('src');if(map[p])i.src=map[p]}let el=document.querySelector('#scene'),m=el.style.backgroundImage.match(/assets\/[^"')]+/);if(m&&map[m[0]])el.style.backgroundImage='url("'+map[m[0]]+'")'}''',mapping)
        page.evaluate('''async()=>{await Promise.all([...document.querySelectorAll('#scene img')].map(i=>i.decode().catch(()=>{})));let bg=document.querySelector('#scene').style.backgroundImage.match(/^url\("?(.*?)"?\)$/);if(bg){let i=new Image();i.src=bg[1];await i.decode().catch(()=>{})}}''')
        return len(paths)
    def snap(page,name,delay=100):
        n=assets_for_scene(page);page.wait_for_timeout(delay);page.screenshot(path=str(out/(name+'.png')),timeout=10000);print('rendered',name,n,'art paths',flush=True)
    def click(page,a,real=False):
        loc=page.locator('[data-act="'+a+'"]').first
        if real:loc.click(timeout=3000)
        else:loc.evaluate('(el)=>el.click()')
    def stage(page):return page.evaluate('s.stage')
    def dialogue(page):
        for _ in range(60):
            if stage(page)!='dialogue':return
            click(page,'next')
        raise Exception('dialogue loop')
    def step(page,a):click(page,a);dialogue(page)
    # Full six-player path using release controls, including the new placement interactions.
    page=setup(1280,800)
    click(page,'begin',True);dialogue(page);step(page,'delivered');step(page,'letter:opened')
    for i in range(6):
        for j in range(3):click(page,'answer:'+str(i%4))
        step(page,'student')
    for room in ['library','potions','courtyard','astronomy']:
        step(page,'room:'+room)
        if room=='library':
            snap(page,'01-library-search')
            for o in ['quill','hourglass','mirror']:click(page,'object:'+o)
            click(page,'libraryFinish');click(page,'mirrorTurn');click(page,'next');snap(page,'02-mirror-engraving-dialogue');dialogue(page);snap(page,'03-mirror-reverse');step(page,'borrow')
        if room=='potions':
            for i,v in enumerate([1,2,0]):page.locator(f'[data-bottle="{i}"]').evaluate('(el,v)=>{el.value=String(v);el.dispatchEvent(new Event("input",{bubbles:true}))}',v)
            step(page,'checkPotions')
        if room=='courtyard':
            for i in range(3):step(page,f'peeves:{i}:0')
        if room=='astronomy':step(page,'star:2');step(page,'starDone')
    step(page,'charms');click(page,'gm');click(page,'physical:assisted');click(page,'gm');dialogue(page);step(page,'afterBell');step(page,'v5:start');step(page,'v5:triage')
    def solve(id):
        assert stage(page)=='v5_'+id,(id,stage(page));sol=page.evaluate(f'P52.{id}.rows.map(x=>x.answer)')
        if id in ('triage','records'):
            for i,v in enumerate(sol[:6]):
                click(page,f'rc2card:{id}:{i}',True)
                if i==0:snap(page,('04-witness-report' if id=='triage' else '06-archive-record'))
                click(page,f'rc2place:{id}:{v}',True)
            click(page,'rc2review:'+id,True)
            assert page.evaluate(f's.boardReviewedRC2.{id}')
            for i,v in enumerate(sol[6:],6):click(page,f'v5:select:{id}:{i}:{v}')
            snap(page,('05-witness-filed' if id=='triage' else '07-archive-filed'))
        else:
            for i,v in enumerate(sol):click(page,f'v5:select:{id}:{i}:{v}')
        step(page,'v5:check:'+id)
    solve('triage');step(page,'v5:route:reported');step(page,'v5:library');step(page,'v5:retrieve');solve('records')
    if stage(page)=='v5_riddle':step(page,'v5:riddle:0')
    step(page,'v5:figure');step(page,'v5:keeper:1');step(page,'v5:cacheIntro')
    for i in range(3):step(page,'v5:cache:'+str(i))
    step(page,'v5:cacheDone');solve('procedure');click(page,'rcdiff:0');click(page,'rcdiff:1');click(page,'rcdiff:2');step(page,'rcconclude:1');click(page,'v5:memory');click(page,'next');snap(page,'08-memory-warm');dialogue(page);step(page,'v5:identity');solve('identity');step(page,'v5:sendFindings');click(page,'v5:chamber');snap(page,'09-clock-room');dialogue(page);step(page,'v5:arrest');step(page,'v5:tools');click(page,'v5:anchor');click(page,'v5:align');step(page,'v5:echoes');step(page,'v5:echo:1');click(page,'v5:place:0:return');click(page,'v5:place:1:keep');click(page,'v5:place:2:return');step(page,'v5:confirmSeparate');click(page,'v5:charm');click(page,'v5:join:0:3');step(page,'v5:release');step(page,'v5:choices');snap(page,'10-ending-choices');click(page,'v5:preview:repair');step(page,'v5:commit');step(page,'v5:resolve');step(page,'v5:epilogue');step(page,'v5:table');assert stage(page)=='v5_final';snap(page,'11-christmas-celebration',1300)
    assert page.evaluate('Object.keys(s.journal).filter(k=>/^C[0-9][0-9]$/.test(k)).length')==18;assert not errors,errors;print('Six-player browser control path complete; actual artwork loaded for 11 frames; no page exceptions.',flush=True)
    # Tablet-size isolated staging checks through the retained GM test menu.
    page=setup(1180,820)
    def jump(t):page.evaluate('(t)=>act("gmtest:"+t)',t)
    jump('opening');click(page,'next');snap(page,'12-owl-window',3900)
    jump('sorting');snap(page,'13-hat-on-stool')
    jump('potions');page.evaluate('''()=>{s.stage='hub';act('room:potions');s.line=2;render()}''');snap(page,'14-snape-medium')
    jump('peeves0');page.evaluate('''()=>{s.stage='hub';act('room:courtyard');s.line=1;render()}''');snap(page,'15-peeves-medium')
    jump('supper');page.evaluate('s.line=s.queue.length-1;render()');snap(page,'16-dumbledore-medium');page.evaluate('afterBell();s.line=1;render()');snap(page,'17-mcgonagall-bell')
    jump('v5_triage');click(page,'rc2card:triage:0',True);snap(page,'18-tablet-witness');jump('v5_records');click(page,'rc2card:records:4',True);snap(page,'19-tablet-archive');
    jump('v5_keeper');page.evaluate('''()=>{talk([AUTH['A2-03-E01-03']],'v5_keeper','BG-03')}''');snap(page,'20-keeper-reflection')
    assert not errors,errors;print('Tablet-size staging screenshots complete; no page exceptions.',flush=True);b.close()
