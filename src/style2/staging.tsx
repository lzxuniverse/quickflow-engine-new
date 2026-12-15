import React,{createContext,useContext} from 'react';
import {entranceAt,viewAt,type ViewPose} from './motion';
import {motionTiming} from './tokens';

export type StageTiming={frame:number;fps:number;origin:number};
const Stage=createContext<StageTiming>({frame:Infinity,fps:30,origin:0});
export const StageTimingProvider=Stage.Provider;
export const useStageTiming=()=>useContext(Stage);
/** Entrance cues inherit the scene clock, with optional episode-owned cue/stagger overrides. */
export const useEntrance=(at?:number,order=0)=>{
 const {frame,fps,origin}=useStageTiming();
 if(at===undefined&&origin<=0)return {opacity:1,y:0,scale:1};
 return entranceAt(frame,(at??origin)+Math.round(order*motionTiming.staggerSeconds*fps),Math.round(motionTiming.enterSeconds*fps));
};
export const MotionGroup:React.FC<{at?:number;order?:number;children:React.ReactNode}>=({at,order=0,children})=>{
 const e=useEntrance(at,order);return <g data-motion="settle" opacity={e.opacity} transform={`translate(0 ${e.y})`}>{children}</g>;
};
/** Move one complete diagram group so node/packet identity and port attachments stay continuous. */
export const ContinuityView:React.FC<{at:number;from:ViewPose;to:ViewPose;duration?:number;children:React.ReactNode}>=({at,from,to,duration,children})=>{
 const {frame,fps}=useStageTiming(),p=viewAt(frame,at,from,to,duration??Math.round(motionTiming.viewSeconds*fps));
 return <g data-view="continuous" transform={`translate(${p.x} ${p.y}) scale(${p.scale})`}>{children}</g>;
};
