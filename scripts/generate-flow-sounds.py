"""Original procedural QuickFlow event sounds. No reference samples or composition exports."""
import math,random,array,wave
from pathlib import Path
root=Path(__file__).resolve().parents[1]
if Path.cwd().resolve()!=root:raise RuntimeError('Run from assigned worktree')
rate=48000
for name,seconds in [('flow-travel',2.0),('flow-arrival',.16),('flow-verified',.22),('flow-rejected',.18)]:
 rng=random.Random(65199861);samples=[];smooth=0
 for i in range(round(rate*seconds)):
  t=i/rate;p=t/seconds;noise=rng.uniform(-1,1);smooth=.94*smooth+.06*noise
  fade=min(1,t/.025,(seconds-t)/.045)
  if name=='flow-travel':
   # Quantum laser / energy beam sweep gliding across the connection line.
   envelope=math.sin(math.pi*p)**1.8
   sweep=520+660*math.sin(math.pi*p)**0.85
   phase=2*math.pi*(520*t+660*(t-seconds/(2*math.pi)*math.sin(math.pi*p)))
   beam=0.55*math.sin(phase)+0.25*math.sin(2*phase+0.4*math.sin(2*math.pi*18*t))+0.12*math.sin(3*phase)
   shimmer=(noise-smooth)*0.22
   v=(beam*0.18+shimmer)*envelope
  elif name=='flow-arrival':v=(math.sin(2*math.pi*920*t)+.3*math.sin(2*math.pi*1380*t))*math.exp(-t*30)*.3
  elif name=='flow-verified':v=(math.sin(2*math.pi*660*t)+.45*math.sin(2*math.pi*990*t))*math.exp(-t*15)*.25
  else:v=(math.sin(2*math.pi*240*t)+.22*noise)*math.exp(-t*27)*.25
  samples.append(v*max(0,fade))
 peak=max(abs(v) for v in samples)
 pcm=array.array('h',(round(v/peak*.5*32767)for v in samples))
 path=root/'public/audio/engine'/f'{name}.wav';path.parent.mkdir(parents=True,exist_ok=True)
 with wave.open(str(path),'wb')as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(rate);f.writeframes(pcm.tobytes())
 print(name,seconds)
