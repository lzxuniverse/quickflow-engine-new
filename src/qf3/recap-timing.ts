import narration from './narration.sources.json';
import {spokenCueFrame} from '../style2/textTiming';
import {compileWorkflowRecap} from '../style2/participation';
import type {Point} from '../style2/tokens';
import type {Qf3Segment} from './model';
import {workflowPlans,routeActors} from './recap-plan';

type Projection={routes:Readonly<Record<keyof typeof routeActors,readonly Point[]>>;cameraScale:number};
const sources=new Map(narration.segments.map(segment=>[segment.id,segment]));
const cache=new Map<string,ReturnType<typeof compileWorkflowRecap<string,keyof typeof routeActors>>>();
export const workflowActivityFor=(timing:Qf3Segment,projectAt:(frame:number)=>Projection,fps:number)=>{
 const plan=workflowPlans[timing.id];if(!plan)throw Error(`Missing narrated workflow plan: ${timing.id}`);
 const key=`${timing.id}:${timing.from}:${fps}`;
 let activity=cache.get(key);
 if(!activity){
  const anchorAt=(anchor:number|string)=>{
   if(typeof anchor==='number'){
    const cue=timing.cues.find(cue=>cue.index===anchor);if(!cue)throw Error(`Missing recap cue ${timing.id}/${anchor}`);return timing.from+cue.startFrame;
   }
   const source=sources.get(timing.id);if(!source||timing.audioFrom===null)throw Error(`Missing measured recap narration: ${timing.id}`);
   return spokenCueFrame(source.words,anchor,{fps,offsetFrames:timing.audioFrom});
  };
  activity=compileWorkflowRecap({beats:plan.map(beat=>({...beat,at:beat.at===undefined?undefined:anchorAt(beat.at),outcome:beat.verified?'verified' as const:'pending' as const})),routes:routeActors,start:timing.from,end:timing.from+timing.durationInFrames-1,fps,sampleAt:(frame,route)=>{
   const projection=projectAt(frame);return {points:projection.routes[route],cameraScale:projection.cameraScale};
  }});
  cache.set(key,activity);
 }
 return activity;
};
export const recapActivityFor=workflowActivityFor;
