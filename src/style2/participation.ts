import {createPacketReplay,type PacketRouteSample} from './packetMotion';
import type {ChapterActivityEvent,ChapterFlow,PacketReceipt} from './activity';

/** Story-owned participant scope, independent of illumination and a previous scene's state. */
export type ParticipationGroup<Actor extends string>={owner:Actor;members:readonly Actor[]};
/** The content, not the cue's source/target fields, declares what motion must be visible. */
export type WorkflowCoverage<Route extends string> =
 | {kind:'static';reason:string}
 | {kind:'stage';routes:readonly Route[];reason:string;parallel?:true}
 | {kind:'exchange';routes:readonly Route[];reason:string};
export const assertWorkflowCoverage=<Route extends string>({contract,flows,routes,from,to,participants}:{contract:WorkflowCoverage<Route>|undefined;flows:readonly ChapterFlow<Route>[];routes:Readonly<Record<Route,readonly [string,string]>>;from:number;to:number;participants:ReadonlySet<string>})=>{
 if(!contract||!contract.reason.trim())throw Error('Missing narrated workflow coverage contract or reason');
 const actual=flows.filter(flow=>flow.start<to&&(flow.end??Infinity)>from).sort((a,b)=>a.start-b.start);
 if(contract.kind==='static'){
  if(actual.length)throw Error('Static explanation must not invent packet activity');
  return;
 }
 if(!contract.routes.length)throw Error('Workflow explanation needs an actual motion path');
 if(actual.length!==contract.routes.length)throw Error(`Incomplete workflow coverage: expected ${contract.routes.join(' -> ')}, got ${actual.map(flow=>flow.route).join(' -> ')}`);
 const parallel=contract.kind==='stage'&&contract.parallel;
 const expected=parallel?[...contract.routes].sort():contract.routes,observed=parallel?actual.map(flow=>flow.route).sort():actual.map(flow=>flow.route);
 if(expected.some((route,index)=>route!==observed[index]))throw Error('Workflow motion does not match the narrated path/order');
 for(const [index,flow] of actual.entries()){
  if(flow.end===undefined||flow.end<=flow.start||flow.start<from||flow.end>to)throw Error('Workflow hop does not complete inside its declared teaching window');
  if(routes[flow.route].some(actor=>!participants.has(actor)))throw Error('Workflow hop refers to a hidden participant');
  if(!parallel&&index>0&&flow.start<actual[index-1].end!)throw Error('Sequential workflow hops overlap');
 }
 if(contract.kind==='exchange'){
  const endpoints=contract.routes.map(route=>routes[route]);
  if(endpoints.length<2||endpoints.at(-1)![1]!==endpoints[0][0]||endpoints.some((pair,index)=>index>0&&pair[0]!==endpoints[index-1][1]))throw Error('Request/result explanation must contain a connected return to its origin');
 }
};
export const resolveSceneParticipants=<Actor extends string>(participants:readonly Actor[],{flows=[],groups=[],summary}:{flows?:readonly (readonly [Actor,Actor])[];groups?:readonly ParticipationGroup<Actor>[];summary?:{workflow:readonly Actor[];beats:readonly {actors:readonly Actor[]}[]}}={})=>{
 const visible=new Set(participants);
 if(visible.size!==participants.length)throw Error('Duplicate scene participant');
 // An enclosure may identify ownership; it never pulls unrelated children into the picture.
 for(const group of groups)if(group.members.some(actor=>visible.has(actor)))visible.add(group.owner);
 for(const pair of flows)for(const actor of pair)if(!visible.has(actor))throw Error(`Flow endpoint is not a scene participant: ${actor}`);
 if(summary){
  const engaged=new Set(summary.beats.flatMap(beat=>[...beat.actors]));
  for(const actor of summary.workflow){
   if(!visible.has(actor))throw Error(`Workflow summary omits actor: ${actor}`);
   if(!engaged.has(actor))throw Error(`Workflow summary has no participation beat: ${actor}`);
  }
  for(const actor of visible)if(!summary.workflow.includes(actor))throw Error(`Workflow summary includes an unrelated actor: ${actor}`);
  for(const actor of engaged)if(!visible.has(actor))throw Error(`Summary beat refers to hidden actor: ${actor}`);
 }
 return visible;
};
export type SceneLink<Route extends string>={id:string;forward:Route;back?:Route};
/** Resolves scene connectors for declared flows, structural connections, and continuing packet routes. */
export const resolveSceneLinks=<Actor extends string,Route extends string>({links,routes,visibleActors,explicitRoutes,activeRoutes=[]}:{links:readonly SceneLink<Route>[];routes:Readonly<Record<Route,readonly [Actor,Actor]>>;visibleActors:ReadonlySet<Actor>;explicitRoutes:readonly Route[];activeRoutes?:readonly Route[]}):readonly SceneLink<Route>[]=>{
 const required=new Set<Route>([...explicitRoutes,...activeRoutes]);
 for(const route of required){
  const [a,b]=routes[route];
  if(!visibleActors.has(a)||!visibleActors.has(b))continue;
  if(!links.some(link=>link.forward===route||link.back===route))throw Error(`Missing scene link for route: ${route}`);
 }
 return links.filter(link=>{
  const [a,b]=routes[link.forward];
  if(!visibleActors.has(a)||!visibleActors.has(b))return false;
  return required.has(link.forward)||(link.back?required.has(link.back):false);
 });
};
export type WorkflowRecapBeat<Actor extends string,Route extends string>={key:string;at?:number;after?:string|readonly string[];route:Route;actors:readonly Actor[];id:string;label:string;caption?:string;outcome?:'pending'|'verified'|'rejected'};
/** Recap timing follows narration anchors AND real predecessor arrivals; no new operations occur. */
export const compileWorkflowRecap=<Actor extends string,Route extends string>({beats,routes,start,end,fps,sampleAt}:{beats:readonly WorkflowRecapBeat<Actor,Route>[];routes:Readonly<Record<Route,readonly [Actor,Actor]>>;start:number;end:number;fps:number;sampleAt:(frame:number,route:Route)=>PacketRouteSample})=>{
 const events:ChapterActivityEvent[]=[],flows:ChapterFlow<Route>[]=[],flights:{key:string;route:Route;start:number;arrival:number}[]=[],receipts:PacketReceipt<Actor,Route>[]=[],arrivals=new Map<string,number>();
 for(const beat of beats){
  if(arrivals.has(beat.key))throw Error(`Duplicate recap beat: ${beat.key}`);
  const dependencies=beat.after===undefined?[]:typeof beat.after==='string'?[beat.after]:beat.after;
  const previous=dependencies.map(key=>{const arrival=arrivals.get(key);if(arrival===undefined)throw Error(`Unresolved recap dependency: ${key}`);return arrival;});
  if(beat.at===undefined&&!previous.length)throw Error(`Recap beat needs a narration anchor or predecessor: ${beat.key}`);
  for(const actor of routes[beat.route])if(!beat.actors.includes(actor))throw Error(`Recap beat omits its endpoint: ${actor}`);
  const from=Math.max(start,beat.at??start,...previous.map(frame=>frame+1));
  const motion=createPacketReplay({start:from,end,fps,sampleAt:frame=>sampleAt(frame,beat.route)}),arrival=motion.firstArrival();
  if(arrival===undefined)throw Error(`Recap beat cannot complete within its scene: ${beat.key}`);
  arrivals.set(beat.key,arrival);flights.push({key:beat.key,route:beat.route,start:from,arrival});
  receipts.push({frame:arrival,actor:routes[beat.route][1],route:beat.route});
  events.push({frame:from,ids:[...beat.actors,`route:${beat.route}`]});
  flows.push({route:beat.route,start:from,end:arrival+1,id:beat.id,label:beat.label,...(beat.caption?{caption:beat.caption}:{}),outcome:beat.outcome??'pending'});
 }
 return {events,flows,flights,receipts};
};

/** One narrated sequential exchange; repeated direction hints never become extra operations. */
export const compileSequentialFlows=<Route extends string>({flows,routes,start,end,fps,sampleAt}:{flows:readonly (ChapterFlow<Route>&{until:number})[];routes:Readonly<Record<Route,readonly [string,string]>>;start:number;end:number;fps:number;sampleAt:(frame:number,route:Route)=>PacketRouteSample})=>{
 const latest=new Map<string,ChapterFlow<Route>&{until:number}>(),steps:(ChapterFlow<Route>&{until:number})[]=[];
 for(const flow of [...flows].sort((a,b)=>a.start-b.start)){
  const pair=JSON.stringify([flow.transactionId??'',...routes[flow.route].slice().sort()]),previous=latest.get(pair);
  // FLOW marks explanatory focus. It cannot replace a known message or restart its clock.
  if(flow.id==='FLOW'&&previous&&previous.id!=='FLOW')continue;
  if(previous?.route===flow.route&&(flow.id==='FLOW'||previous.id==='FLOW'||flow.id===previous.id)){
   const index=steps.indexOf(previous);
   const merged={...(previous.id==='FLOW'&&flow.id!=='FLOW'?flow:previous),start:previous.start,until:previous.until};
   steps[index]=merged;latest.set(pair,merged);continue;
  }
  steps.push(flow);latest.set(pair,flow);
 }
 // Causal narration order, across connections as well as changes of direction on one connection.
 let arrival=start-1;
 const bounded:ChapterFlow<Route>[]=[],receipts:PacketReceipt<string,Route>[]=[];
 for(const step of steps.sort((a,b)=>a.start-b.start)){
  const from=Math.max(start,step.start,arrival+1),until=Math.min(end,step.until);
  if(from>until)throw Error(`Sequential flow has no remaining window: ${step.route}@${step.start}`);
  const motion=createPacketReplay({start:from,end:until,fps,sampleAt:frame=>sampleAt(frame,step.route)});
  const received=motion.firstArrival();
  if(received===undefined)throw Error(`Sequential flow cannot complete: ${step.route}@${step.start}`);
  arrival=received;
  const {until:_,...flow}=step;
  bounded.push({...flow,start:from,end:arrival+1});receipts.push({frame:arrival,actor:routes[step.route][1],route:step.route});
 }
 return {flows:bounded,receipts};
};
