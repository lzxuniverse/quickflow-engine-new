import {pointOnRoute,routeHeadingAt,routeLength,routeSegment,ease} from './motion';
import type {Point} from './tokens';

/** Composition pixels, independent of browser zoom or export resolution. */
export const packetMotionDesign={pixelsPerSecond:110,minTravelSeconds:2,gapSeconds:.6,fadeSeconds:1/3,captionClearance:64} as const;
export type PacketRouteSample=Readonly<{points:readonly Point[];cameraScale:number}>;
export type PacketPassWindow=Readonly<{from:number;to:number}>;
export const packetReplayTrack=(points:readonly Point[],clearance:number=packetMotionDesign.captionClearance)=>{
 const length=routeLength(points),inset=Math.min(.2,clearance/Math.max(1,length));
 return routeSegment(points,inset,1-inset);
};
type FlightState=Readonly<{progress:number;passStart:number;gapLeft:number;firstArrivalFrame?:number;arrivalFrame?:number}>;
/** A memoized pure frame schedule: changing geometry never recomputes phase from a new modulo. */
export const createPacketReplay=({start,end,fps,sampleAt,clearance=packetMotionDesign.captionClearance,playback='once'}:{start:number;end:number;fps:number;sampleAt:(frame:number)=>PacketRouteSample;clearance?:number;playback?:'once'|'repeat'})=>{
 if(!Number.isInteger(start)||!Number.isInteger(end)||end<start||!Number.isFinite(fps)||fps<=0)throw Error('Invalid packet replay window');
 const gapFrames=Math.max(1,Math.round(packetMotionDesign.gapSeconds*fps)),fadeFrames=Math.max(1,Math.round(packetMotionDesign.fadeSeconds*fps));
 const states:FlightState[]=[{progress:0,passStart:start,gapLeft:0}];
 const geometry=(frame:number)=>{
  const sample=sampleAt(frame);
  if(!Number.isFinite(sample.cameraScale)||sample.cameraScale<=0)throw Error('Invalid packet camera scale');
  const track=packetReplayTrack(sample.points,clearance),screenLength=routeLength(track)*sample.cameraScale;
  if(!Number.isFinite(screenLength)||screenLength<=0)throw Error('Invalid packet route length');
  const travelSteps=Math.max(1,Math.ceil(packetMotionDesign.minTravelSeconds*fps)-1,screenLength*fps/packetMotionDesign.pixelsPerSecond);
  return {track,screenLength,travelSteps};
 };
 const ensure=(frame:number)=>{
  const until=Math.min(end,Math.floor(frame));
  while(start+states.length<=until){
   const at=start+states.length,previous=states.at(-1)!;
   if(previous.progress===1){
    if(playback==='once')break;
    states.push(previous.gapLeft>1?{...previous,gapLeft:previous.gapLeft-1}:{...previous,progress:0,passStart:at,gapLeft:0});
   }else{
    const next=previous.progress+1/geometry(at).travelSteps,progress=next>=1-1e-10?1:next,arrived=progress===1;
    states.push({...previous,progress,gapLeft:arrived?gapFrames+1:0,
     arrivalFrame:arrived?at:previous.arrivalFrame,firstArrivalFrame:previous.firstArrivalFrame??(arrived?at:undefined)});
   }
  }
 };
 const at=(frame:number)=>{
  if(frame<start||frame>end)return null;
  ensure(frame);
  const state=states[Math.floor(frame)-start];if(!state)return null;
  const g=geometry(Math.floor(frame));
  const fade=Math.min(1,(frame-state.passStart)/fadeFrames,(1-state.progress)*g.travelSteps/fadeFrames);
  return {...state,track:g.track,screenLength:g.screenLength,opacity:ease(fade),pos:pointOnRoute(g.track,state.progress),heading:routeHeadingAt(g.track,state.progress)};
 };
 const firstArrival=()=>{
  while(states.at(-1)!.firstArrivalFrame===undefined&&start+states.length<=end)ensure(start+states.length);
  return states.at(-1)!.firstArrivalFrame;
 };
 let passWindows:readonly PacketPassWindow[]|undefined;
 const passes=()=>{
  if(passWindows)return passWindows;
  ensure(end);
  const windows:PacketPassWindow[]=[];let from:number|undefined;
  for(let i=0;i<states.length;i++){
   const frame=start+i,moving=states[i].progress<1;
   if(moving&&from===undefined)from=frame;
   if(!moving&&from!==undefined){windows.push({from,to:frame});from=undefined;}
  }
  if(from!==undefined)windows.push({from,to:end+1});
  passWindows=windows;return passWindows;
 };
 return {at,firstArrival,passes};
};
