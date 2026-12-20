import {spreadSparseNodes} from '../style2/layout';
import timeline from './timeline.generated.json';
import introductions from './activation.generated.json';
import {attachedElbowRoute, portPoint,type RoutePort} from '../style2/routing';
import type {Point} from '../style2/tokens';
import {platformSideAnchor} from '../style2/IsoPlatform';
import {pointOnRoute, reveal, routeLength, routeSegment,roundedRoute,routeHeadingAt,settle} from '../style2/motion';
import {latchedIdsAt,directionReplayAt} from '../style2/activity';
import {QF3_SCENES, type SceneVisualSpec,type ActorId} from './scenes.data';

export {timeline, QF3_SCENES};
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
 userToHost:attachedElbowRoute({node:nodes.user,port:'out'},{node:nodes.model,port:'in-user'}),
 hostToUser:attachedElbowRoute({node:nodes.model,port:'out-user'},{node:nodes.user,port:'in'}),
 modelToClient:attachedElbowRoute({node:nodes.model,port:'out-client'},{node:nodes.client,port:'in-model'}),
 clientToModel:attachedElbowRoute({node:nodes.client,port:'out-model'},{node:nodes.model,port:'in-client'}),
 clientToServer:attachedElbowRoute({node:nodes.client,port:'out'},{node:nodes.server,port:'in'}),
 serverToClient:attachedElbowRoute({node:nodes.server,port:'out-client'},{node:nodes.client,port:'in'}),
 serverToBooking:attachedElbowRoute({node:nodes.server,port:'out-booking'},{node:nodes.booking,port:'in'}),
 bookingToServer:attachedElbowRoute({node:nodes.booking,port:'out'},{node:nodes.server,port:'in-booking'}),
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

/** One visibility selection drives layout, framing and diagram consumers. */
export const visibleActorsForScene=(spec:SceneVisualSpec)=>{
 const visible=new Set<ActorId>(spec.activeActors);
 if(visible.has('host')){visible.add('model');visible.add('client');}
 if(spec.showMcpLabel){visible.add('client');visible.add('server');}
 if(spec.showBackendLink){visible.add('server');visible.add('booking');}
 for(const packet of [spec.packet,spec.secondaryPacket])if(packet)for(const actor of routeActors[packet.route])visible.add(actor);
 return visible;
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
 if(spec)actors=spreadSparseNodes(actors,[...visibleActorsForScene(spec)].filter(id=>id!=='host'));
 return {nodes:actors,routes:routeSet(actors),hostBoundary,purpose,reading,sequential,verticalModelClient};
};

const sceneGeometryCache=new Map<string,ReturnType<typeof buildDiagramForScene>>();
export const diagramForScene=(sceneId:string)=>{
 let geometry=sceneGeometryCache.get(sceneId);
 if(!geometry){geometry=buildDiagramForScene(sceneId);sceneGeometryCache.set(sceneId,geometry);}
 return geometry;
};

export const routeActors={userToHost:['user','model'],hostToUser:['model','user'],modelToClient:['model','client'],clientToModel:['client','model'],clientToServer:['client','server'],serverToClient:['server','client'],serverToBooking:['server','booking'],bookingToServer:['booking','server']} as const;
const routePair=(key:RouteKey)=>[...routeActors[key]].sort().join(':');
/** A chapter reset, independent of prior playback/seek history. */
export const chapterPlaybackAt=(frame:number,timing:Qf3Segment)=>{
 const events:{frame:number;ids:string[]}[]=introductions.filter(event=>event.chapterId===timing.chapterId);
 const flows:{route:RouteKey;id:string;label:string;outcome:'pending'|'verified'|'rejected';start:number}[]=[];
 const expand=(actor:string|null)=>actor?[actor]:[];
 for(const segment of timeline.segments.filter(s=>s.chapterId===timing.chapterId)){
  const spec=QF3_SCENES[segment.id];if(!spec)continue;
  for(const cue of segment.cues){
   const at=segment.from+cue.startFrame;
   let route=(Object.keys(routeActors) as RouteKey[]).find(key=>routeActors[key][0]===cue.source&&routeActors[key][1]===cue.target);
   if(segment.id==='CH03.S02'&&cue.index>=2)route='userToHost';
   events.push({frame:at,ids:[...expand(cue.source),...expand(cue.target),`detail:${segment.id}:${cue.index}`,...(route?[`route:${route}`]:[])]});
   if(route)flows.push({route,id:'FLOW',label:'Connection direction',outcome:'pending',start:at});
   // Real message identities below override a generic direction marker at the same cue.
  }
  for(const packet of [spec.packet,spec.secondaryPacket])if(packet){
   const start=segment.from+cueFrame(segment,packet.cueIndex??0);
   events.push({frame:start,ids:[...routeActors[packet.route],`route:${packet.route}`]});
   flows.push({route:packet.route,id:packet.id,label:packet.label,outcome:packet.outcome??'pending',start});
  }
 }
 const active=latchedIdsAt(frame,events),began=new Map<string,number>();
 for(const event of events)if(event.frame<=frame)for(const id of event.ids)began.set(id,Math.min(began.get(id)??Infinity,event.frame));
 const latest=new Map<string,(typeof flows)[number]>();
 for(const flow of flows.filter(f=>f.start<=frame).sort((a,b)=>a.start-b.start)){
  const key=routePair(flow.route),previous=latest.get(key);
  if(flow.id==='FLOW'&&previous&&previous.id!=='FLOW')continue;
  if(previous?.route===flow.route){
   // A repeated cue must not rewind the packet already moving on this conduit.
   if(flow.id!=='FLOW')latest.set(key,{...flow,start:previous.start});
  }else latest.set(key,flow.id==='FLOW'&&previous?{...flow,id:previous.id,label:previous.label,outcome:previous.outcome}:flow);
 }
 return {active,began,flows:[...latest.values()]};
};
export const replayPacketAt=(frame:number,start:number,route:RouteKey,sceneRoutes:Record<RouteKey,readonly Point[]>,captionClearance=0)=>{
 const points=sceneRoutes[route],length=routeLength(points),inset=Math.min(.2,captionClearance/Math.max(1,length));
 const track=captionClearance>0?routeSegment(points,inset,1-inset):dockTrack(points);
 const replay=directionReplayAt(frame,start,120,18);
 return replay===null?null:{track,...replay,pos:pointOnRoute(track,replay.progress),heading:routeHeadingAt(track,replay.progress)};
};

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
