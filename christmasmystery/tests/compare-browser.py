from pathlib import Path
import re, json, base64, mimetypes, hashlib, os, sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
from io import BytesIO
import argparse
parser=argparse.ArgumentParser(description='Compare this game with an intact Windows-fixed RC3.2 baseline using an inline Chromium test harness.')
parser.add_argument('baseline',type=Path,help='Extracted original Windows-fixed RC3.2 code root')
parser.add_argument('--current',type=Path,default=Path(__file__).resolve().parents[1])
parser.add_argument('--media',type=Path,help='Game root containing the clean assets directory; defaults to current root')
parser.add_argument('--chromium',default=os.environ.get('CHROMIUM','/usr/bin/chromium'))
args=parser.parse_args(); old=args.baseline.resolve(); new=args.current.resolve(); media=(args.media or new).resolve()
# No navigation to local HTTP/file URLs: load the exact entry point markup and CSS/JS from disk.
# Test-only storage and confirm shims, never included in runtime.
def prepare(b, root):
    html=(root/'index.html').read_text()
    scripts=re.findall(r'<script src="([^"?]+)(?:\?[^" ]*)?"></script>',html)
    html=re.sub(r'<script src="[^" ]+"></script>','',html)
    html=re.sub(r'<link rel="stylesheet" href="([^"?]+)(?:\?[^" ]*)?">',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
    p=b.new_page(viewport={'width':1366,'height':768},device_scale_factor=1,reduced_motion='reduce')
    errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(5000)
    p.set_content(html,wait_until='domcontentloaded')
    p.evaluate('''()=>{let state=23456;Math.random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};Date.now=()=>1765800000000;window.__save={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__save[k]??null,setItem:(k,v)=>window.__save[k]=String(v),clear:()=>window.__save={}}});window.confirm=()=>true}''')
    for f in scripts:p.add_script_tag(content=(root/f).read_text())
    assert not errors,errors
    return p,errors

def snapshot(p):
    return p.evaluate('''()=>({state:s,key:KEY,store:window.__save,game:document.querySelector('#game').innerHTML,sceneClass:document.querySelector('#scene').className,sceneStyle:document.querySelector('#scene').getAttribute('style'),gm:document.querySelector('#gmPanel').innerHTML,hud:document.querySelector('#compactHud').innerHTML,build:document.querySelector('.rc32Build').textContent,layout:[document.querySelector('#scene').getBoundingClientRect().y,document.querySelector('#scene').getBoundingClientRect().height,document.querySelector('#game').getBoundingClientRect().width]})''')

def assert_equal(a,b,label):
    if a!=b:
        keys=[k for k in a if a[k]!=b.get(k)]
        raise AssertionError(f'{label}: mismatch {keys}')

def load_art(p):
    paths=p.evaluate('''()=>{let a=[...document.querySelectorAll('#scene img')].map(i=>i.getAttribute('src'));for(let el of document.querySelectorAll('#scene,#scene *')){let m=el.style.backgroundImage.match(/url\\(["']?(assets\\/[^"')]+)["']?\\)/);if(m)a.push(m[1])}return [...new Set(a.filter(x=>x&&x.startsWith('assets/')))]}''')
    mapping={}
    for path in paths:
        f=media/path
        if not f.is_file():raise AssertionError('missing artwork: '+path)
        # Render original bytes, not substitutions or redrawn art.
        mapping[path]='data:'+mimetypes.guess_type(str(f))[0]+';base64,'+base64.b64encode(f.read_bytes()).decode('ascii')
    p.evaluate('''async map=>{for(const i of document.querySelectorAll('#scene img')){const src=i.getAttribute('src');if(map[src])i.src=map[src]}for(let e of document.querySelectorAll('#scene,#scene *')){let m=e.style.backgroundImage.match(/url\\(["']?(assets\\/[^"')]+)["']?\\)/);if(m&&map[m[1]])e.style.backgroundImage=`url('${map[m[1]]}')`}await Promise.all([...Object.values(map).map(x=>{let i=new Image();i.src=x;return i.decode().catch(()=>{})})]);}''',mapping)
    return len(mapping)

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=args.chromium,headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    a,ae=prepare(b,old); c,ce=prepare(b,new)
    assert_equal(snapshot(a),snapshot(c),'initial setup')
    targets=a.evaluate('testTargets.flatMap(g=>g[1].map(t=>t[0]))')
    for t in targets:
        for p in (a,c):p.evaluate('(t)=>act("gmtest:"+t)',t)
        assert_equal(snapshot(a),snapshot(c),t)
    print(f'PASS: real Chromium DOM, stage/state, save store, markup and scene geometry match across all {len(targets)} isolated GM destinations.',flush=True)
    shots=['opening','library','potions','v5_records','v5_keeper','v5_clock']
    for t in shots:
        for p in (a,c):p.evaluate('(t)=>act("gmtest:"+t)',t)
        if t=='v5_records':
            for p in (a,c):p.evaluate('act("rc2card:records:0")')
        assert_equal(snapshot(a),snapshot(c),t+' before art')
        count=load_art(a);assert count==load_art(c)
        x=Image.open(BytesIO(a.screenshot(animations='disabled',timeout=10000))).convert('RGB');y=Image.open(BytesIO(c.screenshot(animations='disabled',timeout=10000))).convert('RGB')
        diff=ImageChops.difference(x,y).getbbox()
        assert diff is None,(t,'pixel difference',diff)
        print(f'PASS: pixel-identical baseline vs consolidated {t} frame; {count} actual media paths loaded.',flush=True)
    assert not ae and not ce,(ae,ce)
    print('PASS: no browser page exceptions.',flush=True)
    b.close()
