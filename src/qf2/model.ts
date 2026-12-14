import script from './script.json';
import timeline from './timeline.generated.json';
import {attachedRoute,portPoint} from '../style2/routing';
import {pointOnRoute,reveal,routeLength,routeSegment} from '../style2/motion';
import type {Outcome} from '../style2/tokens';

export {script,timeline};
export type Beat=typeof script.segments[number];
export type Timing=typeof timeline.segments[number];
export const qf2Spec={id:'qf2',width:1920,height:1080,fps:30,durationInFrames:timeline.durationInFrames} as const;
export const beatAt=(frame:number)=>{
  const timing=timeline.segments.find(s=>frame>=s.from&&frame<s.from+s.durationInFrames)??timeline.segments.at(-1)!;
  return {timing,beat:script.segments.find(s=>s.id===timing.id)!,local:frame-timing.from};
};
export const cue=(timing:Timing,name:string)=> (timing.cues as Record<string,number|undefined>)[name]??Number.POSITIVE_INFINITY;
export const nodes={
  ota:{x:170,y:355,width:135,height:112,ports:[{id:'out',x:135,y:55,direction:'out'}]},
  source:{x:170,y:710,width:125,height:82,treatment:'compact',ports:[{id:'out',x:125,y:40,direction:'out'}]},
  gate:{x:820,y:440,width:235,height:255,ports:[{id:'a-in',x:0,y:70,direction:'in'},{id:'b-in',x:0,y:165,direction:'in'},{id:'out',x:235,y:118,direction:'out'}]},
  checks:{x:1260,y:510,width:100,height:105,treatment:'compact',ports:[{id:'in',x:0,y:48,direction:'in'},{id:'out',x:100,y:48,direction:'out'}]},
  pms:{x:1600,y:495,width:120,height:125,treatment:'compact',ports:[{id:'in',x:0,y:63,direction:'in'}]},
} as const;
export const routes={
  a:attachedRoute({node:nodes.ota,port:'out'},{node:nodes.gate,port:'a-in'},[{x:600,y:410},{x:600,y:510}]),
  b:attachedRoute({node:nodes.source,port:'out'},{node:nodes.gate,port:'b-in'},[{x:600,y:750},{x:600,y:605}]),
  toChecks:attachedRoute({node:nodes.gate,port:'out'},{node:nodes.checks,port:'in'}),
  toBooking:attachedRoute({node:nodes.checks,port:'out'},{node:nodes.pms,port:'in'}),
};
// The envelope nose reaches its port; its center stays on the actual route.
const dockTrack=(points:readonly {x:number;y:number}[])=>routeSegment(points,0,(routeLength(points)-22)/routeLength(points));
export const incomingA=dockTrack(routes.a),incomingB=dockTrack(routes.b);
export const dockA=pointOnRoute(incomingA,1),dockB=pointOnRoute(incomingB,1);
export const bookingTrack=dockTrack(routes.toBooking),bookingDock=pointOnRoute(bookingTrack,1);
export const outgoing=[dockA,portPoint(nodes.gate,'a-in'),{x:nodes.gate.x+nodes.gate.width/2,y:nodes.gate.y+70},{x:nodes.gate.x+nodes.gate.width/2,y:nodes.gate.y+118},...routes.toChecks,portPoint(nodes.checks,'out'),...bookingTrack.slice(1)];
export const overviewState=(beat:Beat,timing:Timing,f:number)=>{
  const incoming=['two-messages','follow-a','separate-b'].includes(beat.id);
  const both=beat.id==='two-messages';
  const send=cue(timing,'send'),arrival=cue(timing,'arrival');
  const startB=both?send+20:send;
  const aProgress=incoming&&beat.id!=='separate-b'?reveal(f,send,arrival-send):1;
  const bProgress=incoming&&(both||beat.id==='separate-b')?reveal(f,startB,arrival-startB):1;
  const resolved=['verified-next','closing'].includes(beat.id);
  const aOutcome:Outcome=resolved||f>=cue(timing,'match')?'verified':'pending';
  const bOutcome:Outcome=resolved||f>=cue(timing,'mismatch')?'rejected':'pending';
  const move=cue(timing,'move');
  const arrive=Number.isFinite(cue(timing,'arrival'))?cue(timing,'arrival'):move+80;
  const progress=Number.isFinite(move)?reveal(f,move,Math.max(40,arrive-move)):0;
  return {aOutcome,bOutcome,a:aOutcome==='verified'&&f>=move?pointOnRoute(outgoing,progress):pointOnRoute(incomingA,aProgress),
    b:pointOnRoute(incomingB,bProgress),aProgress,bProgress,progress,
    aMoving:incoming&&beat.id!=='separate-b'&&f>=send&&f<arrival,bMoving:incoming&&(both||beat.id==='separate-b')&&f>=startB&&f<arrival,
    moving:aOutcome==='verified'&&f>=move&&progress<1,arrival:arrive,incomingArrival:arrival};
};
export const comparisonState=(beat:Beat,timing:Timing,f:number)=>{
  const a:Outcome=['compare-b','safe-compare'].includes(beat.id)||f>=cue(timing,'match')?'verified':'pending';
  const b:Outcome=beat.id==='safe-compare'||f>=cue(timing,'mismatch')?'rejected':'pending';
  return {a,b,active:beat.id==='compare-a'?'A':'B',process:cue(timing,'process'),decision:beat.id==='safe-compare'?0:Math.min(cue(timing,'match'),cue(timing,'mismatch'))};
};
