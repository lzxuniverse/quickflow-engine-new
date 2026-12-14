"""Original procedural mechanical transition source asset, explicitly owner requested.

No film samples, external downloads, speech synthesis or composition exports.
"""
import array
import math
import random
import wave
from pathlib import Path

root=Path(__file__).resolve().parents[1]
if Path.cwd().resolve()!=root:raise RuntimeError('Run from assigned worktree')
rate=48000;seconds=0.8;rng=random.Random(2741)
samples=[];smooth=0.0
for i in range(int(rate*seconds)):
    t=i/rate
    noise=rng.uniform(-1,1);smooth=0.88*smooth+0.12*noise
    servo=math.sin(2*math.pi*(120*t+250*t*t))*math.sin(math.pi*t/seconds)**2*0.17
    air=(noise-smooth)*math.sin(math.pi*t/seconds)**2*0.065
    clunk=0.0
    for at in (0.12,0.39,0.58):
        dt=t-at
        if dt>=0:
            clunk+=(math.sin(2*math.pi*155*dt)+0.4*math.sin(2*math.pi*411*dt))*math.exp(-dt*42)*0.22
            clunk+=noise*math.exp(-dt*115)*0.12
    fade=min(1,t/.02,(seconds-t)/.06)
    samples.append((servo+air+clunk)*max(0,fade))
peak=max(abs(s)for s in samples)
pcm=array.array('h',(int(s/peak*0.65*32767)for s in samples))
target=root/'public/audio/engine/mechanical-transition.wav';target.parent.mkdir(parents=True,exist_ok=True)
with wave.open(str(target),'wb')as f:
    f.setnchannels(1);f.setsampwidth(2);f.setframerate(rate);f.writeframes(pcm.tobytes())
print('Original source SFX:',target,'duration',seconds,'peak',0.65)
