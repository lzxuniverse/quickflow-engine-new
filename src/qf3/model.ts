import {sparseDiagramLayout} from '../style2/layout';
import timeline from './timeline.generated.json';
import introductions from './activation.generated.json';
import {attachedElbowRoute, portPoint,type RoutePort} from '../style2/routing';
import type {Point} from '../style2/tokens';
import {platformSideAnchor} from '../style2/IsoPlatform';
import {pointOnRoute, reveal, routeLength, routeSegment,roundedRoute,settle} from '../style2/motion';
import {chapterActivityAt} from '../style2/activity';
import {compileSequentialFlows,assertWorkflowCoverage} from '../style2/participation';
import {visibleActorsForScene} from './participants';
import {routeActors,routeEndpoints,workflowPlans,sceneMotionContracts} from './recap-plan';
import {workflowActivityFor} from './recap-timing';
import {framingFor} from './framing';
import {diagramViewAt} from '../style2/layout';
import {visualAnchorDesign} from '../style2/visualAnchors';
import type {ChapterActivityEvent,ChapterFlow,PacketReceipt} from '../style2/activity';
import {QF3_SCENES, type SceneVisualSpec,type ActorId} from './scenes.data';

export {timeline, QF3_SCENES};
export {visibleActorsForScene,routeActors};
/** Full continuity roster: visibility changes never reassign an actor's identity color. */
export const qf3Actors=[
 {id:'qf3-user',actor:'human'},
 {id:'qf3-model',actor:'ai-model'},
 {id:'qf3-client',actor:'mcp-client'},
 {id:'qf3-server',actor:'mcp-server'},
 {id:'qf3-booking',actor:'booking-system'},
] as const;

export type Qf3Segment = (typeof timeline.segments)[number];
export type Qf3Chapter = (typeof timeline.chapters)[number];
export type Qf3Cue = Qf3Segment['cues'][number];

export const qf3Spec = {
  id: 'qf3',
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: timeline.durationInFrames,
} as const;

export const segmentAt = (frame: number) => {
  const timing =
    timeline.segments.find((s) => frame >= s.from && frame < s.from + s.durationInFrames) ??
    timeline.segments.at(-1)!;
  const chapter = timeline.chapters[timing.chapter];
  const spec: SceneVisualSpec | undefined = QF3_SCENES[timing.id];
  return {timing, chapter, spec, local: frame - timing.from};
};

export const cueFrame = (timing: Qf3Segment, index: number): number => {
  const c = timing.cues[index];
  return c ? c.startFrame : 12;
};

export const cueEndFrame = (timing: Qf3Segment, index: number): number => {
  const c = timing.cues[index];
  return c ? c.endFrame : Math.max(24, timing.durationInFrames - 15);
};

// Read left to right; request and response reuse one physical conduit per pair.
export const hostBoundary = {x:390,y:315,width:695,height:425} as const;
const authoredNodes = {
 user:{x:70,y:400,width:260,height:240,treatment:'compact' as const,ports:[
  {id:'out',x:260,y:160,direction:'out' as const},{id:'in',x:260,y:160,direction:'in' as const}]},
 model:{x:790,y:400,width:260,height:240,treatment:'compact' as const,ports:[
  {id:'in-user',x:0,y:160,direction:'in' as const},{id:'out-user',x:0,y:160,direction:'out' as const},
  {id:'out-client',x:260,y:160,direction:'out' as const},{id:'in-client',x:260,y:160,direction:'in' as const},
  {id:'right',x:260,y:160,direction:'out' as const}]},
 client:{x:1510,y:400,width:260,height:240,treatment:'compact' as const,ports:[
  {id:'in-model',x:0,y:160,direction:'in' as const},{id:'out-model',x:0,y:160,direction:'out' as const},
  {id:'out',x:260,y:160,direction:'out' as const},{id:'in',x:260,y:160,direction:'in' as const}]},
 server:{x:2230,y:400,width:260,height:240,treatment:'compact' as const,ports:[
  {id:'in',x:0,y:160,direction:'in' as const},{id:'out-client',x:0,y:160,direction:'out' as const},
  {id:'out-booking',x:260,y:160,direction:'out' as const},{id:'in-booking',x:260,y:160,direction:'in' as const}]},
 booking:{x:2950,y:400,width:280,height:240,treatment:'compact' as const,ports:[
  {id:'in',x:0,y:160,direction:'in' as const},{id:'out',x:0,y:160,direction:'out' as const}]},
} as const;
type ActorKey=keyof typeof authoredNodes;
export type DiagramNodes=Record<ActorKey,{x:number;y:number;width:number;height:number;treatment:'compact';ports:readonly RoutePort[]}>;
const anchorNode=(key:ActorKey,node:DiagramNodes[ActorKey],vertical=false):DiagramNodes[ActorKey]=>({...node,ports:node.ports.map(p=>{
 let side:'left'|'right'|'top'|'bottom'=key==='user'?'right':key==='booking'?'left':key==='model'?(p.id.includes('user')?'left':'right'):key==='client'?(p.id.includes('model')?'left':'right'):(p.id==='in'||p.id==='out-client'?'left':'right');
 if(vertical&&key==='model'&&(p.id==='out-client'||p.id==='in-client'))side='bottom';
 if(vertical&&key==='client'&&(p.id==='in-model'||p.id==='out-model'))side='top';
 return {...p,...platformSideAnchor(node.width,node.height,side)};
})});
export const nodes=Object.fromEntries(Object.entries(authoredNodes).map(([key,node])=>[key,anchorNode(key as ActorKey,{...node,y:node.y+platformSideAnchor(260,node.height,'left').y-platformSideAnchor(node.width,node.height,'left').y})])) as DiagramNodes;
const rawRouteSet=(nodes:DiagramNodes)=>({
 ...Object.fromEntries(Object.entries(routeEndpoints).map(([route,{from,to}])=>[route,attachedElbowRoute({node:nodes[from.actor],port:from.port},{node:nodes[to.actor],port:to.port})])) as Record<keyof typeof routeEndpoints,readonly Point[]>,
 modelToBookingUnknown:[portPoint(nodes.model,'right'),{x:nodes.model.x+nodes.model.width+90,y:nodes.model.y-90},{x:nodes.booking.x-90,y:nodes.booking.y-90},portPoint(nodes.booking,'in')] as const,
} as const);
const routeSet=(actors:DiagramNodes)=>{
 const r=rawRouteSet(actors);
 const userToHost=roundedRoute(r.userToHost),modelToClient=roundedRoute(r.modelToClient),clientToServer=roundedRoute(r.clientToServer),serverToBooking=roundedRoute(r.serverToBooking);
 return {userToHost,hostToUser:[...userToHost].reverse(),modelToClient,clientToModel:[...modelToClient].reverse(),clientToServer,serverToClient:[...clientToServer].reverse(),serverToBooking,bookingToServer:[...serverToBooking].reverse(),modelToBookingUnknown:r.modelToBookingUnknown};
};
export const routes=routeSet(nodes);

export type RouteKey = Exclude<keyof typeof routes, 'modelToBookingUnknown'>;

const dockTrack = (points: readonly {x: number; y: number}[]) => {
  const len = routeLength(points);
  if (len <= 28) return points;
  return routeSegment(points, 0, (len - 22) / len);
};

export const tracks: Record<RouteKey, readonly {x: number; y: number}[]> = {
  userToHost: dockTrack(routes.userToHost),
  hostToUser: dockTrack(routes.hostToUser),
  modelToClient: dockTrack(routes.modelToClient),
  clientToModel: dockTrack(routes.clientToModel),
  clientToServer: dockTrack(routes.clientToServer),
  serverToClient: dockTrack(routes.serverToClient),
  serverToBooking: dockTrack(routes.serverToBooking),
  bookingToServer: dockTrack(routes.bookingToServer),
};

export const packetStateAt = (
  routeKey: RouteKey,
  localFrame: number,
  startFrame: number,
  durationFrames = 48,
  sceneRoutes:Record<RouteKey,readonly Point[]>=routes,
) => {
  const track = dockTrack(sceneRoutes[routeKey]);
  const progress = reveal(localFrame, startFrame, durationFrames);
  const pos = pointOnRoute(track, progress);
  const visible = localFrame >= startFrame;
  const moving = localFrame >= startFrame && localFrame < startFrame + durationFrames;
  const arrived = localFrame >= startFrame + durationFrames;
  return {track, progress, pos, visible, moving, arrived, arrivalFrame: startFrame + durationFrames};
};

/** Explicit scene geometry; same side anchors drive blocks, routes and packets. */
const layeredScenes=new Set(['CH01.S03','CH02.S04','CH02.S05','CH03.S03']);
const overviewScenes=new Set(['CH00.S02','CH01.S01','CH01.S04','CH04.S05','CH06.S03']);
const place=(key:ActorKey,x:number,y:number,height=240)=>anchorNode(key,{...nodes[key],x,y:y+platformSideAnchor(260,height,'left').y-platformSideAnchor(nodes[key].width,height,'left').y,height});
const buildDiagramForScene=(sceneId:string)=>{
 let actors:DiagramNodes={user:place('user',70,400),model:place('model',590,400),client:place('client',1110,400),server:place('server',1630,400),booking:place('booking',2150,400)},purpose='Follow the measured request or response in processing order',reading='Sequential request / response',sequential=true,verticalModelClient=false;
 if(sceneId==='CH00.S01'){
  actors={...nodes,user:place('user',80,400),model:place('model',840,400),booking:place('booking',1610,400)};purpose='A confident answer is not evidence of a live hotel check';sequential=false;
 }else if(layeredScenes.has(sceneId)){
  // Present the focused Host as a wide responsibility group, rather than
  // forcing a tall stack to shrink to the height of the video diagram lane.
  actors={...nodes};
  purpose='Separate model reasoning from host-controlled tool access';reading='Responsibility groups inside Host';sequential=false;
 }else if(overviewScenes.has(sceneId)){
  actors={user:place('user',70,400),model:place('model',730,400),client:place('client',1390,400),server:place('server',2050,400),booking:place('booking',2710,520)};
  purpose='Distinguish the MCP backbone from the external data dependency';reading='MCP backbone with backend dependency';sequential=false;
 }else if(sceneId==='CH01.S02'){
  actors={...nodes,model:place('model',550,410),booking:place('booking',1350,410)};
  purpose='Compare model knowledge with independent live data without implying a real connection';reading='Model knowledge versus live records';sequential=false;
 }
 const spec=QF3_SCENES[sceneId];
 const layout=spec?sparseDiagramLayout(actors,[...visibleActorsForScene(spec)].filter(id=>id!=='host')):{nodes:actors,cameraReferenceNodes:undefined};
 actors=layout.nodes;
 const cameraReference=layout.cameraReferenceNodes?{nodes:layout.cameraReferenceNodes,routes:routeSet(layout.cameraReferenceNodes)}:undefined;
 return {nodes:actors,routes:routeSet(actors),cameraReference,hostBoundary,purpose,reading,sequential,verticalModelClient};
};

const sceneGeometryCache=new Map<string,ReturnType<typeof buildDiagramForScene>>();
export const diagramForScene=(sceneId:string)=>{
 let geometry=sceneGeometryCache.get(sceneId);
 if(!geometry){geometry=buildDiagramForScene(sceneId);sceneGeometryCache.set(sceneId,geometry);}
 return geometry;
};

type SceneActivity={events:readonly ChapterActivityEvent[];flows:readonly ChapterFlow<RouteKey>[];receipts?:readonly PacketReceipt<string,RouteKey>[]};
const sceneActivityCache=new Map<string,SceneActivity>();
export const sceneActivityFor=(segment:Qf3Segment):SceneActivity=>{
 const cached=sceneActivityCache.get(segment.id);if(cached)return cached;
 const spec=QF3_SCENES[segment.id];if(!spec)return {events:[],flows:[]};
 if(workflowPlans[segment.id]){const activity=workflowActivityFor(segment,diagramProjectionAt,timeline.fps);sceneActivityCache.set(segment.id,activity);return activity;}
 const visible=visibleActorsForScene(spec),events:ChapterActivityEvent[]=[],flows:ChapterFlow<RouteKey>[]=[];
 const expand=(actor:string|null)=>actor&&visible.has(actor as ActorId)?[actor]:[];
 for(const cue of segment.cues){
  const at=segment.from+cue.startFrame;
  // A reveal/emphasis cue identifies teaching focus, not an actual request or reply.
  events.push({frame:at,ids:[...expand(cue.source),...expand(cue.target),`detail:${segment.id}:${cue.index}`]});
 }
 for(const packet of [spec.packet,spec.secondaryPacket])if(packet){
  const start=segment.from+cueFrame(segment,packet.cueIndex??0);
  events.push({frame:start,ids:[...routeActors[packet.route],`route:${packet.route}`]});
  flows.push({route:packet.route,id:packet.id,label:packet.label,outcome:packet.outcome??'pending',start});
 }
 const activity={events,flows};sceneActivityCache.set(segment.id,activity);return activity;
};
const chapterPlanCache=new Map<string,SceneActivity>();
/** Authoritative bounded motion plan; activation history remains independent of packet lifetime. */
export const chapterFlowPlan=(timing:Qf3Segment):SceneActivity=>{
 const cached=chapterPlanCache.get(timing.chapterId);if(cached)return cached;
 const segments=timeline.segments.filter(s=>s.chapterId===timing.chapterId&&QF3_SCENES[s.id]);
 const events:ChapterActivityEvent[]=introductions.filter(event=>event.chapterId===timing.chapterId),flows:ChapterFlow<RouteKey>[]=[],receipts:PacketReceipt<string,RouteKey>[]=[];
 let pending:(ChapterFlow<RouteKey>&{until:number})[]=[];
 const flush=(end:number)=>{
  if(!pending.length)return;
  const compiled=compileSequentialFlows({flows:pending,routes:routeActors,start:segments[0].from,end,fps:timeline.fps,sampleAt:(frame,route)=>{
   const projection=diagramProjectionAt(frame);return {points:projection.routes[route],cameraScale:projection.cameraScale};
  }});
  flows.push(...compiled.flows);receipts.push(...compiled.receipts);pending=[];
 };
 for(const [index,segment] of segments.entries()){
  const activity=sceneActivityFor(segment);events.push(...activity.events);
  if(workflowPlans[segment.id]){
   flush(segment.from-1);flows.push(...activity.flows);receipts.push(...activity.receipts??[]);continue;
  }
  for(const flow of activity.flows){
   let until=segment.from+segment.durationInFrames-1;
   for(const next of segments.slice(index+1)){
    if(workflowPlans[next.id]||!routeActors[flow.route].every(actor=>visibleActorsForScene(QF3_SCENES[next.id]).has(actor)))break;
    until=next.from+next.durationInFrames-1;
    if(next.id==='CH05.S05'){until=next.from+23;break;}
   }
   pending.push({...flow,transactionId:QF3_SCENES[segment.id].transactionId??timing.chapterId,until});
  }
 }
 if(segments.length)flush(segments.at(-1)!.from+segments.at(-1)!.durationInFrames-1);
 // Validate every scene against its actual compiled motion, including intentional static/partial shots.
 for(const segment of segments){
  const contract=sceneMotionContracts[segment.id],ids=contract?.scenes??[segment.id];
  const teaching=ids.map(id=>{const item=segments.find(s=>s.id===id);if(!item)throw Error(`Invalid teaching continuation ${segment.id}/${id}`);return item;});
  assertWorkflowCoverage({contract,flows,routes:routeActors,from:teaching[0].from,to:teaching.at(-1)!.from+teaching.at(-1)!.durationInFrames,
   participants:new Set(teaching.flatMap(item=>[...visibleActorsForScene(QF3_SCENES[item.id])]))});
 }
 const result={events,flows,receipts};chapterPlanCache.set(timing.chapterId,result);return result;
};
/** A chapter reset, independent of prior playback/seek history. */
export const chapterPlaybackAt=(frame:number,timing:Qf3Segment)=>{
 const {events,flows}=chapterFlowPlan(timing);
 return chapterActivityAt(frame,events,flows,routeActors);
};
export const packetReceiptsAt=(frame:number,timing:Qf3Segment)=>(chapterFlowPlan(timing).receipts??[]).filter(receipt=>receipt.frame<=frame);
export const recapReceiptsAt=packetReceiptsAt;
/** Preserve actor identity and attached geometry through related scene changes. */
export const diagramForMoment=(timing:Qf3Segment,local:number)=>{
 const target=diagramForScene(timing.id),index=timeline.segments.findIndex(s=>s.id===timing.id),prior=timeline.segments[index-1];
 if(!prior||prior.chapterId!==timing.chapterId||!QF3_SCENES[prior.id])return {diagram:target,target,previous:null,previousSpec:null,progress:1};
 const previous=diagramForScene(prior.id),progress=reveal(local,0,48);
 if(progress>=1)return {diagram:target,target,previous,previousSpec:QF3_SCENES[prior.id],progress};
 const actors=Object.fromEntries(Object.entries(target.nodes).map(([key,node])=>{
  const actor=key as ActorKey,old=previous.nodes[actor];
  return [key,anchorNode(actor,{...node,x:old.x+(node.x-old.x)*progress,y:old.y+(node.y-old.y)*progress})];
 })) as DiagramNodes;
 return {diagram:{...target,nodes:actors,routes:routeSet(actors)},target,previous,previousSpec:QF3_SCENES[prior.id],progress};
};

/** Geometry/camera samples are shared across flows and cached only for real transition poses. */
const framing=new Map<string,ReturnType<typeof framingFor>>();
const frameGeometry=new Map<string,{routes:ReturnType<typeof diagramForScene>['routes'];cameraScale:number}>();
const framingAt=(id:string)=>{
 let value=framing.get(id);
 if(!value){value=framingFor(QF3_SCENES[id],diagramForScene(id));framing.set(id,value);}
 return value;
};
export const diagramProjectionAt=(frame:number)=>{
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
