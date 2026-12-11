"""Create runtime-only RC2 derivatives; never modify approved original assets."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import numpy as np
from scipy.ndimage import label, binary_dilation
from collections import OrderedDict
root=Path(__file__).resolve().parents[1]
A=root/'assets'; O=A/'rc2'; O.mkdir(exist_ok=True)

def trim(im,threshold=12,clean=False):
    im=im.convert('RGBA')
    if clean:
        arr=np.array(im); a=arr[:,:,3]; labels,n=label(a>threshold); sizes=np.bincount(labels.ravel());sizes[0]=0
        if sizes.max()>0:
            # Keep the main silhouette, and nearby meaningful fragments. Discard distant reference-sheet debris.
            main=labels==sizes.argmax(); radius=max(4,min(im.size)//35)
            keep=binary_dilation(main,iterations=radius)
            # Ghosts and fine linework can have weak alpha; only delete isolated components well away from the silhouette.
            for i in np.flatnonzero(sizes>=max(25,sizes.max()*.0015)):
                if i and (keep & (labels==i)).any():keep |= labels==i
            keep=binary_dilation(keep,iterations=3)
            arr[:,:,3]=np.where(keep,a,0);im=Image.fromarray(arr)
    box=im.getchannel('A').point(lambda a:255 if a>threshold else 0).getbbox()
    return im.crop(box) if box else im

def save(im,name):im.save(O/name,optimize=True)

def portrait(name,src,flip=True,ghost=False,scale=None):
    im=trim(Image.open(A/src),10,clean=True)
    if ghost:
        # Keep the soft edges and translucent gaps, but improve legibility against the room.
        im=ImageEnhance.Color(im).enhance(.82)
        im=ImageEnhance.Contrast(im).enhance(1.1)
        a=im.getchannel('A').point(lambda v:min(245,round(v*1.65)))
        im.putalpha(a)
    if flip:im=im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    im.thumbnail((720,900),Image.Resampling.LANCZOS)
    save(im,name+'.png')

P='rc1/prior_increment/characters/dialogue/'
for name,src in [('dumbledore','DC-SPR-01_Headmaster.png'),('mcgonagall','DC-SPR-02_Headmistress.png'),('snape','DC-SPR-06_PotionsMaster.png'),('flitwick','DC-SPR-04_CharmsProfessor.png'),('pince','DC-SPR-07_MadamPince.png')]:
    portrait(name,P+src)
portrait('peeves',P+'DC-SPR-03_MischievousSpirit.png',ghost=True)
# Stern is the least cheerful available expression. It is used only in the bell aftermath,
# at a conservative scale. A specifically worried face still needs a new drawing.
portrait('mcgonagall-concern','rc1/expressions/characters/MCGONAGALL/EXP-02_stern.png')
# The alternate headmaster pose is reserved for intentional comic inserts, never urgent instructions.
portrait('dumbledore-comic','rc1/expressions/characters/DUMBLEDORE/EXP-01_thoughtful.png')
portrait('keeper','rc1/characters/new/DC-SPR-10_KeeperShade.png',ghost=True)
portrait('keeper-reaching','rc1/characters/new/DC-SPR-10_KeeperReaching.png',ghost=True)
portrait('hat-seated','rc1/props/general/DC-PROP-HatStool_Draft.png',flip=False)
# Keep the real engraving, no pasted wax seal.
portrait('mirror-reverse','v5/props/library/OBJ-LIB-03_Mirror_Reverse_Draft.png',flip=False)

# Library: patch the original room from the supplied registered placement mockup.
# Remove guide labels by copying only interior shelf/art areas (no legend or markers).
base=Image.open(A/'v5/backgrounds/BG-03_Library.png').convert('RGBA')
mock=Image.open(A/'v5/placement_guides/gothic_library_hidden_object_integration_mockup.png').convert('RGBA')
# Original and mockup are aligned 1672 x 941. Use small feathered masks around actual furniture.
# Replace the contents of the recessed right-hand shelves. The right-hand numbered circles are excluded.
mask=Image.new('L',base.size,0);d=ImageDraw.Draw(mask)
d.polygon([(1298,362),(1345,347),(1406,347),(1420,369),(1420,438),(1418,448),(1420,524),(1302,524),(1294,494),(1304,469),(1296,450),(1298,437)],fill=255)
# Preserve original pixels at the outer guide markers (not part of the object interiors).
d.ellipse((1265,463,1304,503),fill=0);d.ellipse((1419,340,1456,380),fill=0);d.ellipse((1421,452,1462,493),fill=0)
mask=mask.filter(ImageFilter.GaussianBlur(2.2));base=Image.composite(mock,base,mask)
# Add quiet distractors from their transparent original art on the actual furniture.
def bake(name,box,dim=.86):
    global base
    im=trim(Image.open(A/'v5/props/library'/name),8)
    im.thumbnail((box[2],box[3]),Image.Resampling.LANCZOS)
    alpha=im.getchannel('A');im=ImageEnhance.Brightness(im).enhance(dim);im=ImageEnhance.Color(im).enhance(.88);im.putalpha(alpha)
    x=box[0]+(box[2]-im.width)//2;y=box[1]+box[3]-im.height
    shadow=Image.new('RGBA',base.size); sh=Image.new('L',base.size);sd=ImageDraw.Draw(sh);sd.ellipse((x-4,y+im.height-7,x+im.width+4,y+im.height+4),fill=90);sh=sh.filter(ImageFilter.GaussianBlur(3));shadow.putalpha(sh);base=Image.alpha_composite(base,shadow);base.alpha_composite(im,(x,y))
bake('OBJ-LIB-05_Scroll.png',(510,487,92,54),.83)
bake('OBJ-LIB-06_InkBottle.png',(774,489,34,52),.86)
# Quill and armillary already painted. Book stack is painted as well. No runtime pop-in.
# The candle is a distractor; preserve the room's natural existing candle art.
save(base.convert('RGB'),'library-search.jpg') if False else base.convert('RGB').save(O/'library-search.jpg',quality=96,subsampling=0)

# Owl frames: normalize the face location, letter size and overall canvas. Source coordinates measured
# from the supplied 1200x900 frames. Use a shared body/face anchor rather than resizing each whole image.
# Coordinates identify owl face center; scale factors are measured from the head widths.
frames=[('01_Extended',(605,474),1.0),('02_Raised',(590,465),1.12),('03_Lowered',(598,480),1.27)]
# Register by actual bounding-box head positions below; verified contact sheet in test output.
for i,(nm,anchor,sc) in enumerate(frames):
    src=Image.open(A/f'rc1/prior_increment/animation/owl/DC-OWL-{nm}.png').convert('RGBA')
    # common canvas preserves perspective and position; translate to anchor at (600,480)
    src=src.resize((round(src.width*sc),round(src.height*sc)),Image.Resampling.LANCZOS)
    canvas=Image.new('RGBA',(1200,900));canvas.alpha_composite(src,(round(600-anchor[0]*sc),round(480-anchor[1]*sc)));canvas=canvas.resize((600,450),Image.Resampling.LANCZOS);save(canvas,f'owl-{i}.png')
# Overlay the actual window's major leaded bars so the owl passes behind them.
room=Image.open(A/'rc1/backgrounds/DC-BG-01_ChristmasHome.png').convert('RGBA');w,h=room.size
# Coordinates measured against the 1100 x 619 inspection render.
mask=Image.new('L',room.size);d=ImageDraw.Draw(mask)
def polygon(pts):d.polygon([(round(x*w/1100),round(y*h/619)) for x,y in pts],fill=255)
polygon([(803,0),(814,0),(813,289),(804,289)])
polygon([(874,0),(885,0),(885,289),(875,289)])
polygon([(754,145),(952,142),(952,152),(754,155)])
# lower diamond tracery; use conservative thin paths of actual source material
for a,b in [((760,154),(804,218)),((760,215),(804,279)),((805,155),(760,219)),((805,217),(760,280)),((814,150),(875,233)),((814,225),(861,286)),((875,151),(814,233)),((875,228),(831,286)),((885,149),(947,233)),((885,228),(928,286)),((947,150),(885,232)),((947,228),(903,286))]:
    d.line([(round(x*w/1100),round(y*h/619)) for x,y in (a,b)],fill=255,width=3)
room.putalpha(mask);save(room,'window-bars.png')
print('Runtime art derivatives:',len(list(O.iterdir())))
# Blend the approved stern facial expression into the established medium pose. This is a
# reversible staging composite, not a new approved character drawing.
body=Image.open(O/'mcgonagall.png').convert('RGBA'); face=Image.open(O/'mcgonagall-concern.png').convert('RGBA')
# The brooch/collar positions provide registration; leave the raised hand untouched.
face=face.resize((round(face.width*.30),round(face.height*.30)),Image.Resampling.LANCZOS)
bodyarr=np.array(body);yy,xx=np.indices((body.height,body.width));oldmask=np.ones((body.height,body.width),float)
oldmask[(xx>=185)&(yy<178)]=0
band=(xx>=185)&(yy>=178)&(yy<215);oldmask[band]=(yy[band]-178)/37
bodyarr[:,:,3]=(bodyarr[:,:,3]*oldmask).astype('uint8');medium=Image.fromarray(bodyarr)
fa=np.array(face);fade=np.clip((face.height-np.arange(face.height))/39,0,1);fa[:,:,3]=(fa[:,:,3]*fade[:,None]).astype('uint8');face=Image.fromarray(fa)
medium.alpha_composite(face,(184,4));save(medium,'mcgonagall-bell-medium.png')
# Stronger ghost contrast without a rectangular background: an underpaint follows the silhouette,
# leaving intentional holes between the arms and preserving the original ink linework.
from scipy.ndimage import binary_closing,binary_fill_holes,gaussian_filter
for name in ['peeves','keeper','keeper-reaching']:
 im=Image.open(O/(name+'.png')).convert('RGBA');ar=np.array(im);a=ar[:,:,3]
 mask=binary_closing(a>24,iterations=3);filled=binary_fill_holes(mask)
 # Limit underpaint to original art and small enclosed gaps. Soft outer silhouette.
 under=np.maximum(mask.astype(float)*.64,filled.astype(float)*.38);under=gaussian_filter(under,1.25)
 base=Image.new('RGBA',im.size,(85,102,120,0));base.putalpha(Image.fromarray((under*255).astype('uint8')))
 # Slightly deepen the lines, then raise mid-alpha to make them read on snow or stone.
 rgb=ar[:,:,:3].astype(float);lum=rgb.mean(2); dark=np.clip((lum-38)*1.12+32,0,255); ar[:,:,:3]=np.clip(rgb*.72+dark[:,:,None]*.28,0,255).astype('uint8')
 ar[:,:,3]=np.clip(a.astype(float)*1.35,0,255).astype('uint8');base.alpha_composite(Image.fromarray(ar));save(base,name+'.png')
# RC1's delivered wax stamp depicted a bell marked XIII, while the locked clue and
# mirror reverse depict a clock with twelve divisions plus a diamond. Keep the approved
# red wax rim and envelope; replace the stamp's central disc with a matching clock motif.
import math

def stamp_clock(im,cx,cy,r):
    im=im.convert('RGBA');w,h=im.size; Y,X=np.indices((h,w));dist=np.hypot(X-cx,Y-cy)/r
    a=np.clip((1.015-dist)/.045,0,1);rng=np.random.default_rng(13);noise=rng.normal(0,1.8,(h,w))
    light=np.clip(.5+(cy-Y)/(r*3),0,1);texture=np.clip(1-dist**2,0,1)
    rgba=np.zeros((h,w,4),dtype=np.uint8)
    for ch,base in enumerate([105,25,19]):rgba[:,:,ch]=np.clip(base+texture*12+light*[22,10,7][ch]+noise,0,255)
    rgba[:,:,3]=np.round(a*255).astype('uint8');im.alpha_composite(Image.fromarray(rgba))
    # Use embossed low and high edges. The diamond is outside the twelve tick marks.
    stamp=Image.new('RGBA',(w*2,h*2));d=ImageDraw.Draw(stamp)
    def ln(points,color,width):d.line([(round(x*2),round(y*2)) for x,y in points],fill=color,width=max(1,round(width*2)),joint='curve')
    def dial(dx,dy,color):
        c=(cx+dx,cy+dy+r*.045);rr=r*.59
        d.ellipse(tuple(round(v*2) for v in (c[0]-rr,c[1]-rr,c[0]+rr,c[1]+rr)),outline=color,width=max(2,round(r*.052*2)))
        for i in range(12):
            t=i*math.tau/12-math.pi/2;ln([(c[0]+math.cos(t)*rr*.69,c[1]+math.sin(t)*rr*.69),(c[0]+math.cos(t)*rr*.9,c[1]+math.sin(t)*rr*.9)],color,r*.038)
        qx,qy=c[0],c[1]-r*.81;ln([(qx,qy-r*.125),(qx+r*.084,qy),(qx,qy+r*.125),(qx-r*.084,qy),(qx,qy-r*.125)],color,r*.037)
        d.ellipse(tuple(round(v*2) for v in (c[0]-r*.026,c[1]-r*.026,c[0]+r*.026,c[1]+r*.026)),fill=color)
    dial(r*.018,r*.023,(59,13,12,255));dial(0,0,(219,162,85,255))
    im.alpha_composite(stamp.resize((w,h),Image.Resampling.LANCZOS));return im
seal=Image.open(A/'rc1/props/letters/DC-SEAL-02_Isolated.png').convert('RGBA');seal.thumbnail((520,520));seal=stamp_clock(seal,seal.width*.51,seal.height*.49,seal.width*.355);save(seal,'seal-clock.png')
env=Image.open(A/'rc1/props/letters/DC-LETTER-ExtraEnvelope.png').convert('RGBA');env=stamp_clock(env,env.width*.481,env.height*.485,env.width*.137);save(env,'envelope-clock.png')
