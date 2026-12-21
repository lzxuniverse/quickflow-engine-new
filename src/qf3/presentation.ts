import {packetTravelCues,type SoundCue} from '../audio/cue-plan';
import type {PacketPassWindow} from '../style2/packetMotion';
import {timeline,type Qf3Segment,type RouteKey} from './model';
import {packetPassWindows,qf3MotionBoundaries,visibleReplayFlowsAt} from './packet-motion';

/** Domain content stays here; pass/visibility intersection and playback policy belong to the engine. */
const planMotionSounds=():readonly SoundCue[]=>{
 const boundaries=qf3MotionBoundaries(),flows=new Map<string,{start:number;route:RouteKey;visible:PacketPassWindow[]}>();
 for(let i=0;i<boundaries.length-1;i++){
  const from=boundaries[i],to=boundaries[i+1];
  for(const flow of visibleReplayFlowsAt(from)){
   const key=`${flow.start}:${flow.route}`;
   let entry=flows.get(key);
   if(!entry){entry={start:flow.start,route:flow.route,visible:[]};flows.set(key,entry);}
   entry.visible.push({from,to});
  }
 }
 return [...flows].flatMap(([key,flow])=>packetTravelCues(`qf3-motion:${key}`,packetPassWindows(flow.start,flow.route),flow.visible,timeline.fps)).sort((a,b)=>a.frame-b.frame||a.id.localeCompare(b.id));
};
export const qf3SoundCues=planMotionSounds();
/** Compatibility view of starts within a scene; it does not truncate cross-scene motion. */
export const soundCuesForSegment=(timing:Qf3Segment):SoundCue[]=>qf3SoundCues.filter(cue=>cue.frame>=timing.from&&cue.frame<timing.from+timing.durationInFrames);
