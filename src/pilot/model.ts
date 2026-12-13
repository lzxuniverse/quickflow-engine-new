import {activityAt,receiveAt} from '../style2/activity';
import {attachedRoute,portPoint,type RoutePort} from '../style2/routing';
import {reveal,pointOnRoute,routeLength,routeSegment} from '../style2/motion';
import type {Bounds} from '../style2/layout';
import type {Outcome,Point} from '../style2/tokens';
import narration from './narration.generated.json';
export const spokenCues=narration.cues;

export const overview={
  ota:{x:140,y:320,width:190,height:145,ports:[{id:'out',x:190,y:50,direction:'out'}]},
  source:{x:140,y:680,width:150,height:90,treatment:'compact',ports:[{id:'out',x:150,y:45,direction:'out'}]},
  gate:{x:1030,y:450,width:240,height:200,ports:[{id:'a-in',x:0,y:80,direction:'in'},{id:'b-in',x:0,y:150,direction:'in'},{id:'out',x:240,y:80,direction:'out'}]},
  pms:{x:1530,y:460,width:170,height:90,treatment:'compact',ports:[{id:'in',x:0,y:20,direction:'in'}]},
} as const;
export const contextNodes={
  ota:{x:180,y:480,width:190,height:145,ports:[{id:'out',x:190,y:50,direction:'out'}]},
  pms:{x:1430,y:480,width:180,height:140,ports:[{id:'in',x:0,y:18,direction:'in'}]},
} as const;
export const contextRoute=attachedRoute({node:contextNodes.ota,port:'out'},{node:contextNodes.pms,port:'in'},[{x:1380,y:530},{x:1380,y:498}]);
export const contextTrack=[contextRoute[0],{x:700,y:530}];
export const contextState=(f:number)=>({point:pointOnRoute(contextTrack,reveal(f,spokenCues.context.send,320-spokenCues.context.send)),progress:reveal(f,spokenCues.context.send,320-spokenCues.context.send),moving:f>=spokenCues.context.send&&f<320});
export const pilotRoutes={
  a:attachedRoute({node:overview.ota,port:'out'},{node:overview.gate,port:'a-in'},[{x:700,y:370},{x:700,y:530}]),
  b:attachedRoute({node:overview.source,port:'out'},{node:overview.gate,port:'b-in'},[{x:740,y:725},{x:740,y:600}]),
  out:attachedRoute({node:overview.gate,port:'out'},{node:overview.pms,port:'in'},[{x:1480,y:530},{x:1480,y:480}]),
};
export const aDock={x:970,y:530},bDock={x:970,y:600};
export const incomingATrack=[{x:700,y:530},aDock];
export const incomingBTrack=routeSegment(pilotRoutes.b,0,(routeLength(pilotRoutes.b)-60)/routeLength(pilotRoutes.b));
export const incomingState=(f:number)=>{
  const {startA,startB,arrivalA,arrivalB}=spokenCues.routes;
  const aProgress=reveal(f,startA,arrivalA-startA),bProgress=reveal(f,startB,arrivalB-startB);
  return {a:pointOnRoute(incomingATrack,aProgress),b:pointOnRoute(incomingBTrack,bProgress),aProgress,bProgress,
    aMoving:f>=startA&&f<arrivalA,bMoving:f>=startB&&f<arrivalB,
    gate:activityAt(f,{arrivals:[arrivalA,arrivalB]}),aReceive:receiveAt(f,arrivalA),bReceive:receiveAt(f,arrivalB)};
};
export type GatePlacement=Bounds & {ports:readonly RoutePort[]};
const closeGate={x:420,y:390,width:300,height:240};
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
export const mechanismGate=(f:number,returning=false):GatePlacement=>{
  const t=reveal(f,0,24),a=returning?closeGate:overview.gate,b=returning?overview.gate:closeGate;
  const width=lerp(a.width,b.width,t);
  return {x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),width,height:lerp(a.height,b.height,t),ports:[
    {id:'a-in',x:0,y:80,direction:'in'},{id:'b-in',x:0,y:150,direction:'in'},{id:'out',x:width,y:80,direction:'out'},
  ]};
};
export const queuedPacket=(gate:GatePlacement,id:'a-in'|'b-in'):Point=>{const p=portPoint(gate,id);return {x:p.x-60,y:p.y};};
export const signatureState=(f:number)=>({
  aOutcome:(f>=spokenCues.signature.match?'verified':'pending') as Outcome,bOutcome:(f>=spokenCues.signature.mismatch?'rejected':'pending') as Outcome,
  gate:activityAt(f,{process:{from:48,to:spokenCues.signature.processEnd},resolvedAt:spokenCues.signature.settled}),
  sweep:reveal(f,48,12)*(1-reveal(f,130,12)),angle:-80+180*reveal(f,48,94),
});
export const outcomeTrack=[aDock,portPoint(overview.gate,'out'),...pilotRoutes.out.slice(1)];
export const outcomeState=(f:number)=>{
  const {move,arrival,reject}=spokenCues.outcomes;
  const gate=mechanismGate(f,true),progress=reveal(f,move,arrival-move);
  return {gate,a:f<24?queuedPacket(gate,'a-in'):pointOnRoute(outcomeTrack,progress),b:queuedPacket(gate,'b-in'),progress,moving:f>=move&&f<arrival,rejected:f>=reject,
    gateState:activityAt(f,{resolvedAt:0}),pmsState:activityAt(f,{arrivals:[arrival],resolvedAt:arrival+16}),receive:receiveAt(f,arrival),
    trace:Math.max(0,Math.min(1,(progress*routeLength(outcomeTrack)-(routeLength(outcomeTrack)-routeLength(pilotRoutes.out)))/routeLength(pilotRoutes.out))),
  };
};
