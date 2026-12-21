import {createPacketReplay} from '../style2/packetMotion';
import {chapterPlaybackAt,chapterFlowPlan,diagramProjectionAt,visibleActorsForScene,routeActors,diagramForMoment,segmentAt,timeline,QF3_SCENES,type RouteKey} from './model';

/** One visibility selection is consumed by both moving packet drawing and motion audio. */
export const visibleReplayFlowsAt=(frame:number)=>{
 const {timing,local,spec}=segmentAt(frame);
 if(!spec||(timing.id==='CH05.S05'&&local>=24))return [];
 const motion=diagramForMoment(timing,local),visible=visibleActorsForScene(spec);
 if(motion.previousSpec&&motion.progress<1)for(const actor of visibleActorsForScene(motion.previousSpec))visible.add(actor);
 return chapterPlaybackAt(frame,timing).movingFlows.filter(flow=>routeActors[flow.route].every(actor=>visible.has(actor)));
};
/** Include finite departures/completions so sound visibility matches drawing at every hop. */
export const qf3MotionBoundaries=()=>[...new Set(timeline.segments.flatMap(segment=>[
 segment.from,segment.from+segment.durationInFrames,
 ...segment.cues.map(cue=>segment.from+cue.startFrame),...chapterFlowPlan(segment).flows.flatMap(flow=>[flow.start,flow.end!]),
 ...(QF3_SCENES[segment.id]?[segment.from+Math.min(48,segment.durationInFrames)]:[]),
 ...(segment.id==='CH05.S05'?[segment.from+24]:[]),
]))].sort((a,b)=>a-b);

export const packetGeometryAt=diagramProjectionAt;
const schedules=new Map<string,ReturnType<typeof createPacketReplay>>();
/** Drawing and audio use the compiler's first-arrival boundary, never a second replay clock. */
export const packetFlightEndAt=(start:number,route:RouteKey)=>{
 const {timing}=segmentAt(start),flow=chapterFlowPlan(timing).flows.find(flow=>flow.start===start&&flow.route===route);
 if(flow?.end===undefined)throw Error(`Missing finite packet flight: ${route}@${start}`);
 return flow.end-1;
};
const scheduleFor=(start:number,route:RouteKey)=>{
 const key=`${start}:${route}`;
 let schedule=schedules.get(key);
 if(!schedule){
  schedule=createPacketReplay({start,end:packetFlightEndAt(start,route),fps:timeline.fps,sampleAt:frame=>{
   const sample=packetGeometryAt(frame);return {points:sample.routes[route],cameraScale:sample.cameraScale};
  }});
  schedules.set(key,schedule);
 }
 return schedule;
};
export const replayPacketAt=(frame:number,start:number,route:RouteKey)=>scheduleFor(start,route).at(frame);
export const firstPacketArrivalAt=(start:number,route:RouteKey)=>scheduleFor(start,route).firstArrival();
export const packetPassWindows=(start:number,route:RouteKey)=>scheduleFor(start,route).passes();
