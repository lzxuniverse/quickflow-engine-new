import {reveal,eventPulse} from './motion';

export type ActivityPhase='idle'|'receiving'|'processing'|'resolved'|'rejected';
/** Chapter-local, seek-safe activation: an introduced detail never unlatches. */
export const latchedIdsAt=(frame:number,events:readonly {frame:number;ids:readonly string[]}[])=>
 new Set(events.filter(event=>event.frame<=frame).flatMap(event=>event.ids));
export type ChapterActivityEvent=Readonly<{frame:number;ids:readonly string[]}>;
/** end is exclusive. Bounded flights retain their final route state without emitting more packets. */
export type ChapterFlow<Route extends string=string>=Readonly<{route:Route;id:string;label:string;caption?:string;outcome:'pending'|'verified'|'rejected';start:number;end?:number;transactionId?:string}>;
/** Completed route state and actor activation persist independently of bounded moving flights. */
export const chapterActivityAt=<Route extends string>(frame:number,events:readonly ChapterActivityEvent[],flows:readonly ChapterFlow<Route>[],routeActors:Readonly<Record<Route,readonly [string,string]>>,directionOnlyId='FLOW')=>{
 const active=latchedIdsAt(frame,events),began=new Map<string,number>();
 for(const event of events)if(event.frame<=frame)for(const id of event.ids)began.set(id,Math.min(began.get(id)??Infinity,event.frame));
 const latest=new Map<string,ChapterFlow<Route>>();
 for(const flow of flows.filter(f=>f.start<=frame).sort((a,b)=>a.start-b.start)){
  const key=JSON.stringify([...routeActors[flow.route]].sort()),previous=latest.get(key);
  if(flow.end!==undefined){latest.set(key,flow);continue;}
  if(flow.id===directionOnlyId&&previous&&previous.id!==directionOnlyId)continue;
  if(previous?.route===flow.route){
   if(flow.id!==directionOnlyId)latest.set(key,{...flow,start:previous.start});
  }else latest.set(key,flow.id===directionOnlyId&&previous?{...flow,id:previous.id,label:previous.label,outcome:previous.outcome}:flow);
 }
 const selected=[...latest.values()];
 return {active,began,flows:selected,movingFlows:selected.filter(flow=>flow.end===undefined||frame<flow.end)};
};
/** A latched detail fades into emphasis once, without a one-frame brightness flash. */
export const activationAmountAt=(frame:number,firstAt:number|undefined,duration=12)=>
 firstAt===undefined?0:reveal(frame,firstAt,duration);
/** Explanatory replay only. Does not repeat a state transition, operation or sound. */
export const replayProgressAt=(frame:number,start:number,duration=90,firstPass=duration)=>{
 if(duration<=0||firstPass<=0)throw new Error('Replay durations must be positive');
 if(frame<start)return null;
 const elapsed=frame-start;
 return elapsed<firstPass?elapsed/Math.max(1,firstPass-1):((elapsed-firstPass)%duration)/Math.max(1,duration-1);
};
/** Hide the reposition between passes; steady arc-length travel, no visible teleport. */
export const directionReplayAt=(frame:number,start:number,travelFrames=120,gapFrames=18)=>{
 if(frame<start)return null;
 const phase=(frame-start)%(travelFrames+gapFrames);
 const progress=Math.min(1,phase/Math.max(1,travelFrames-1));
 const fade=phase>=travelFrames?0:Math.max(0,Math.min(1,phase/10,(travelFrames-1-phase)/10));
 return {progress,opacity:fade*fade*(3-2*fade)};
};
export type ReceiveCue={port:number;travel:number;intensity:number;portId?:string};
/** Receipt identity survives packet removal and resolves to the actual route endpoint. */
export type PacketReceipt<Actor extends string=string,Route extends string=string>=Readonly<{frame:number;actor:Actor;route:Route}>;
export const receiveAt=(frame:number,at:number):ReceiveCue=>({
  port:eventPulse(frame,at,16),travel:reveal(frame,at,16),
  intensity:frame<at?0:1-reveal(frame,at+8,8),
});
/** Arrival frame for the current or previous direction-replay pass, for target receive flashes. */
export const replayArrivalAt=(frame:number,start:number,travelFrames=120,gapFrames=18):number|undefined=>{
  if(frame<start)return undefined;
  const arrivalOffset=Math.max(0,travelFrames-6);
  if(frame<start+arrivalOffset)return undefined;
  const cycle=travelFrames+gapFrames;
  const pass=Math.floor((frame-start-arrivalOffset)/cycle);
  return start+pass*cycle+arrivalOffset;
};
export type ActivitySchedule={
  arrivals?:readonly number[];
  process?:{from:number;to:number};
  resolvedAt?:number;
  rejectedAt?:number;
};
export type ActivityVisual={phase:ActivityPhase;focus:number;processing:number;engagement:number;detailTravel:number;receive:ReceiveCue};
/** Episodes supply event frames; the engine supplies bounded, non-looping transitions. */
export const activityAt=(frame:number,schedule:ActivitySchedule):ActivityVisual=>{
  const latest=schedule.arrivals?.filter(at=>at<=frame).at(-1);
  const receive=latest===undefined?{port:0,travel:0,intensity:0}:receiveAt(frame,latest);
  const process=schedule.process;
  const progress=process?reveal(frame,process.from,process.to-process.from):0;
  const engagement=process?reveal(frame,process.from,10)*(1-reveal(frame,process.to,12)):0;
  const phase:ActivityPhase=schedule.rejectedAt!==undefined && frame>=schedule.rejectedAt?'rejected'
    :schedule.resolvedAt!==undefined && frame>=schedule.resolvedAt?'resolved'
    :process && frame>=process.from && frame<process.to+12?'processing'
    :receive.intensity>0?'receiving':'idle';
  const working=phase==='processing'?engagement:0;
  return {phase,focus:working,processing:working*(0.65+0.35*Math.sin(progress*Math.PI)**2),engagement:working,detailTravel:progress,receive};
};

/** One composition clock locks active artwork phase; activation age only eases entry. */
export const activeArtworkAt=(frame:number,fps:number,firstAt:number|undefined,strength:number)=>{
 const age=firstAt===undefined||!Number.isFinite(frame)?0:Math.max(0,frame-firstAt);
 const amount=firstAt===undefined||strength<=0?0:reveal(age,0,24);
 const baseScale=.88;
 if(amount===0)return {y:0,angle:0,scale:baseScale,glow:0};
 // Never restart the oscillator when a different actor activates or a scene changes.
 const phase=frame/Math.max(1,fps)*Math.PI*2/7;
 return {y:-10*amount*Math.sin(phase),angle:0,scale:baseScale+.18*amount*(1-Math.cos(phase))/2,glow:amount*(.55+.45*(1-Math.cos(phase))/2)};
};
