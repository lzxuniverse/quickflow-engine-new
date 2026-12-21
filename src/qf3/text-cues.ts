import narration from './narration.sources.json';
import {narratedItemAt,spokenCueFrame} from '../style2/textTiming';
import {timeline,type Qf3Segment} from './model';
import type {SceneVisualSpec} from './scenes.data';

export type TextAnchor=number|string;
const sources=new Map(narration.segments.map(segment=>[segment.id,segment]));
const measured=new Map<string,number>();
/** Episode adapters choose the meaning; the engine resolves the measured time. */
export const textAt=(timing:Qf3Segment,anchor:TextAnchor)=>{
 if(typeof anchor==='number'){
  const cue=timing.cues.find(cue=>cue.index===anchor);
  if(!cue)throw Error(`Missing text cue ${timing.id}/${anchor}`);
  return cue.startFrame;
 }
 const key=`${timing.id}:${timing.audioFrom}:${anchor}`;
 let frame=measured.get(key);
 if(frame===undefined){
  const source=sources.get(timing.id);
  if(!source||timing.audioFrom===null)throw Error(`Missing measured narration for ${timing.id}`);
  frame=spokenCueFrame(source.words,anchor,{fps:timeline.fps,offsetFrames:timing.audioFrom-timing.from});
  measured.set(key,frame);
 }
 return frame;
};

/** [title, complete summary] anchors; no copy, source audio or scene lengths are changed. */
const takeawayPlan:Readonly<Record<string,readonly (readonly [TextAnchor,TextAnchor])[]>>={
 'CH00.S01':[[0,1],[2,2]],
 'CH00.S02':[['The model can propose','propose a check'],[3,3]],
 'CH00.S03':[[0,0],[3,'unlock private databases']],
 'CH01.S01':[[0,'standard way'],[1,'actual answer']],
 'CH01.S02':[[1,1],[0,'booked room']],
 'CH01.S03':[[1,3],[4,4]],
 'CH01.S04':[[0,0],[2,3]],
 'CH01.S05':[[0,'authorized'],[1,'Friday']],
 'CH06.S03':[[1,1],[3,3],[4,4]],
};
export const takeawayCuesFor=(spec:SceneVisualSpec,timing:Qf3Segment)=>spec.cards.map((card,index)=>{
 const plan=takeawayPlan[spec.sceneId]?.[index];
 const titleAt=textAt(timing,plan?.[0]??card.highlightOnCue??0),bodyAt=textAt(timing,plan?.[1]??card.highlightOnCue??0);
 if(bodyAt<titleAt)throw Error(`Summary precedes its title: ${spec.sceneId}/${card.title}`);
 return {card,titleAt,bodyAt};
});
export const takeawayAt=(spec:SceneVisualSpec,timing:Qf3Segment,local:number)=>narratedItemAt(takeawayCuesFor(spec,timing),local);
