import {createPacketReplay} from '../style2/packetMotion';
import {diagramViewAt} from '../style2/layout';
import {visualAnchorDesign} from '../style2/visualAnchors';
import {framingFor} from './framing';
import {chapterPlaybackAt,visibleActorsForScene,routeActors,diagramForMoment,diagramForScene,segmentAt,timeline,QF3_SCENES,type RouteKey} from './model';

/** One visibility selection is consumed by both moving packet drawing and motion audio. */
export const visibleReplayFlowsAt=(frame:number)=>{
 const {timing,local,spec}=segmentAt(frame);
 if(!spec||(timing.id==='CH05.S05'&&local>=24))return [];
 const motion=diagramForMoment(timing,local),visible=visibleActorsForScene(spec);
 if(motion.previousSpec&&motion.progress<1)for(const actor of visibleActorsForScene(motion.previousSpec))visible.add(actor);
 return chapterPlaybackAt(frame,timing).flows.filter(flow=>routeActors[flow.route].every(actor=>visible.has(actor)));
};
/** Visibility/flow changes occur only at the existing scene, cue and layout-transition boundaries. */
export const qf3MotionBoundaries=()=>[...new Set(timeline.segments.flatMap(segment=>[
 segment.from,segment.from+segment.durationInFrames,
 ...segment.cues.map(cue=>segment.from+cue.startFrame),
 ...(QF3_SCENES[segment.id]?[segment.from+Math.min(48,segment.durationInFrames)]:[]),
 ...(segment.id==='CH05.S05'?[segment.from+24]:[]),
]))].sort((a,b)=>a-b);

/** Geometry/camera samples are shared across flows and cached only for real transition poses. */
const framing=new Map<string,ReturnType<typeof framingFor>>();
const frameGeometry=new Map<string,{routes:ReturnType<typeof diagramForScene>['routes'];cameraScale:number}>();
const framingAt=(id:string)=>{
 let value=framing.get(id);
 if(!value){value=framingFor(QF3_SCENES[id],diagramForScene(id));framing.set(id,value);}
 return value;
};
export const packetGeometryAt=(frame:number)=>{
 const {timing,local,spec}=segmentAt(frame);
 if(!spec)throw Error(`No diagram at packet frame ${frame}`);
 const key=`${timing.id}:${Math.min(48,local)}`;
 let sample=frameGeometry.get(key);
 if(!sample){
  const motion=diagramForMoment(timing,local),target=framingAt(timing.id),previous=motion.previousSpec?framingAt(motion.previousSpec.sceneId):undefined;
  const camera=diagramViewAt(target.cameraBounds,{x:80,y:300,width:1760,height:470},{previousContent:previous?.cameraBounds,maxScale:1.65,referenceRowReserve:visualAnchorDesign.cameraReserve,frame,origin:timing.from});
  sample={routes:motion.diagram.routes,cameraScale:camera.scale};frameGeometry.set(key,sample);
 }
 return sample;
};
const schedules=new Map<string,ReturnType<typeof createPacketReplay>>();
const windows=new Map<string,number>();
/** A new narrated direction interrupts the old flight; it never waits for an obsolete arrival. */
export const packetFlightEndAt=(start:number,route:RouteKey)=>{
 const key=`${start}:${route}`,cached=windows.get(key);if(cached!==undefined)return cached;
 const {timing}=segmentAt(start),segments=timeline.segments.filter(s=>s.chapterId===timing.chapterId&&QF3_SCENES[s.id]),last=segments.at(-1)!;
 const pair=[...routeActors[route]].sort().join('/');
 let end=last.from+last.durationInFrames-1;
 for(const segment of segments)for(const cue of segment.cues){
  const frame=segment.from+cue.startFrame;if(frame<=start||frame>end)continue;
  const flow=chapterPlaybackAt(frame,segment).flows.find(flow=>[...routeActors[flow.route]].sort().join('/')===pair);
  if(flow&&(flow.route!==route||flow.start!==start))end=frame-1;
 }
 windows.set(key,end);return end;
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
