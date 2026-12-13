import {reveal,eventPulse} from './motion';

export type ActivityPhase='idle'|'receiving'|'processing'|'resolved'|'rejected';
export type ReceiveCue={port:number;travel:number;intensity:number};
export const receiveAt=(frame:number,at:number):ReceiveCue=>({
  port:eventPulse(frame,at,16),travel:reveal(frame,at,16),
  intensity:frame<at?0:1-reveal(frame,at+8,8),
});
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
