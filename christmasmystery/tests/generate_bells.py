import numpy as np, wave, base64, json
from pathlib import Path
fs=22050
# Original offline modal bell synthesis, not a field recording. Metallic partials, strike transient, decaying resonances.
def strike(duration,f,deep=False):
 t=np.arange(round(duration*fs))/fs; y=np.zeros_like(t); rng=np.random.default_rng(1313)
 for ratio,amp,dec in [(0.5,.22,.44),(1,.55,.48),(1.2,.27,.29),(1.5,.17,.24),(2,.33,.18),(2.38,.18,.12),(2.76,.1,.09),(3.01,.1,.07),(4.16,.07,.055),(5.43,.04,.03)]:
  y+=amp*np.sin(2*np.pi*f*ratio*t+rng.uniform(0,6.28))*np.exp(-t/(dec*(2.9 if deep else 1)))
 y+=.035*rng.normal(size=len(t))*np.exp(-t/.011)
 y*=np.minimum(t/.004,1)*np.minimum((duration-t)/.055,1)
 return y/max(abs(y))
y=np.zeros(round(fs*18.5)); b=strike(.98,440); extra=strike(3.45,165,True)
for i in range(12):y[i*fs:i*fs+len(b)]=b*.55
y[15*fs:15*fs+len(extra)]=extra*.67
p=Path('assets/audio/thirteen_bells.wav')
with wave.open(str(p),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(fs);w.writeframes((y*32767).astype('<i2').tobytes())
# Embedded copy avoids fetch/CORS restrictions for file://, no external dependency.
Path('js/bell-track.js').write_text('/* Original offline rendered bell track; same bytes as assets/audio/thirteen_bells.wav. */\nconst BELL_TRACK_BASE64='+json.dumps(base64.b64encode(p.read_bytes()).decode())+';\n')
