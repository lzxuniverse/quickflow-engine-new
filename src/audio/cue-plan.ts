import transition from '../../config/transitions.json';
import events from '../../config/events.json';
import type {PacketPassWindow} from '../style2/packetMotion';
export type SoundKind='travel'|'arrival'|'verified'|'rejected'|'transition';
export type SoundCue={id:string;kind:SoundKind;frame:number;asset?:string;durationSeconds?:number;volume?:number;motionWindow?:PacketPassWindow};
export type SpeechGap={from:number;to:number};
/** Every visible line pass gets motion sound, independently of operation/decision events. */
export const packetTravelCues=(id:string,passes:readonly PacketPassWindow[],visibleWindows:readonly PacketPassWindow[],fps=30):SoundCue[]=>{
 if(!id||!Number.isFinite(fps)||fps<=0)throw Error('Invalid packet sound clock');
 const visible:PacketPassWindow[]=[];
 for(const window of [...visibleWindows].sort((a,b)=>a.from-b.from)){
  if(!Number.isFinite(window.from)||!Number.isFinite(window.to)||window.to<=window.from)throw Error('Invalid packet visibility window');
  const last=visible.at(-1);
  if(last&&window.from<=last.to)visible[visible.length-1]={from:last.from,to:Math.max(last.to,window.to)};
  else visible.push(window);
 }
 return passes.flatMap(pass=>{
  if(!Number.isFinite(pass.from)||!Number.isFinite(pass.to)||pass.to<=pass.from)throw Error('Invalid packet pass window');
  return visible.flatMap(window=>{
   const from=Math.max(pass.from,window.from),to=Math.min(pass.to,window.to);
   return to>from?[{id:`${id}:${pass.from}:${from}`,kind:'travel' as const,frame:from,durationSeconds:(to-from)/fps,motionWindow:pass}]:[];
  });
 });
};
/** Event sounds are enabled by default. Explicit gaps restrict playback; otherwise quiet ducked gains apply. */
export const resolveCueSounds=(cues:readonly SoundCue[],gaps?:readonly SpeechGap[],fps=30)=>{
const planned=cues.flatMap(c=>{
 const preset=c.kind==='transition'?{asset:transition.asset,durationSeconds:.8,volume:transition.volume}:events[c.kind];
 if((c.kind==='transition'?!transition.enabled:!events.enabled)&&!c.asset)return [];
 const asset=c.asset??preset.asset,seconds=c.durationSeconds??preset.durationSeconds;
 const durationFrames=Math.max(1,Math.round(seconds*fps)),from=c.frame-(c.kind==='transition'?Math.round(.4*fps):0);
 if(c.motionWindow&&(c.kind!=='travel'||!Number.isFinite(c.motionWindow.from)||!Number.isFinite(c.motionWindow.to)||c.motionWindow.to<=c.motionWindow.from||from<c.motionWindow.from||from+durationFrames>c.motionWindow.to+1e-8))throw Error('Invalid motion sound window');
 if(gaps&&!gaps.some(g=>from>=g.from&&from+durationFrames<=g.to))return [];
 const volume=Math.max(0,Math.min(c.volume??preset.volume,c.kind==='travel'?.06:.2));
 const motionSeconds=c.motionWindow?(c.motionWindow.to-c.motionWindow.from)/fps:seconds;
 const playbackRate=c.kind==='travel'?Math.max(.0625,Math.min(4,preset.durationSeconds/motionSeconds)):1;
 const trimBefore=c.kind==='travel'&&c.motionWindow?Math.max(0,Math.round((from-c.motionWindow.from)*playbackRate)):0;
 return [{...c,asset,from,durationFrames,volume,playbackRate,trimBefore}];
});
// Keep simultaneous line passes from stacking the same source into a loud burst.
return planned.map(c=>{
 if(c.kind!=='travel')return c;
 const peers=planned.filter(p=>p.kind==='travel'&&p.from<c.from+c.durationFrames&&p.from+p.durationFrames>c.from);
 const times=[c.from,...peers.map(p=>p.from).filter(f=>f>=c.from&&f<c.from+c.durationFrames)];
 const concurrency=Math.max(1,...times.map(f=>peers.filter(p=>f>=p.from&&f<p.from+p.durationFrames).length));
 return {...c,volume:c.volume/concurrency};
});
};
