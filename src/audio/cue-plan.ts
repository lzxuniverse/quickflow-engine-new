import transition from '../../config/transitions.json';
import events from '../../config/events.json';
export type SoundKind='travel'|'arrival'|'verified'|'rejected'|'transition';
export type SoundCue={id:string;kind:SoundKind;frame:number;asset?:string;durationSeconds?:number;volume?:number};
export type SpeechGap={from:number;to:number};
/** Event sounds are enabled by default. Explicit gaps restrict playback; otherwise quiet ducked gains apply. */
export const resolveCueSounds=(cues:readonly SoundCue[],gaps?:readonly SpeechGap[],fps=30)=>{
const planned=cues.flatMap(c=>{
 const preset=c.kind==='transition'?{asset:transition.asset,durationSeconds:.8,volume:transition.volume}:events[c.kind];
 if((c.kind==='transition'?!transition.enabled:!events.enabled)&&!c.asset)return [];
 const asset=c.asset??preset.asset,seconds=c.durationSeconds??preset.durationSeconds;
 const durationFrames=Math.max(1,Math.round(seconds*fps)),from=c.frame-(c.kind==='transition'?Math.round(.4*fps):0);
 if(gaps&&!gaps.some(g=>from>=g.from&&from+durationFrames<=g.to))return [];
 const volume=Math.max(0,Math.min(c.volume??preset.volume,c.kind==='travel'?.06:.2));
 return [{...c,asset,from,durationFrames,volume,playbackRate:c.kind==='travel'?Math.max(.0625,Math.min(4,preset.durationSeconds/seconds)):1}];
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
