import React,{useId} from 'react';
import {staticFile} from 'remotion';
import {channelArtwork,channelBranding,channelUnderlineDesign as design} from './tokens';
import {useStageTiming} from './staging';
import {reveal} from './motion';

/** Global composition clock, never the mounting time or per-scene entrance origin. */
export const channelUnderlineAt=(frame:number,fps=30)=>{
 if(!Number.isFinite(frame)||fps<=0)return {draw:1,sweep:null};
 const start=(channelBranding.openingHookSeconds+design.sweepDelaySeconds)*fps,duration=design.sweepDurationSeconds*fps;
 return {draw:reveal(frame,(channelBranding.openingHookSeconds+design.revealDelaySeconds)*fps,design.revealDurationSeconds*fps),
  sweep:frame>=start&&frame<start+duration?(frame-start)/duration:null};
};
/** The deprecated nameplate variant aliases underlined; no enclosing surface is rendered. */
export type ChannelNameProps={x:number;y:number;width?:number;opacity?:number;variant?:'plain'|'underlined'|'nameplate'};
/** Exact supplied PNG plus an optional underline, never filters/recolors the image. */
export const ChannelName:React.FC<ChannelNameProps>=({x,y,width=360,opacity=1,variant='plain'})=>{
 const {frame,fps}=useStageTiming(),id=`channel-line-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const scale=width/channelBranding.width,height=width*channelBranding.aspectRatio;
 const {draw,sweep}=channelUnderlineAt(frame,fps),lineY=y+height+design.gap*scale,band=design.sweepWidth*scale;
 const center=x-band+(width+2*band)*(sweep??0),path=`M${x} ${lineY} H${x+width*draw}`;
 const artwork=<svg data-channel-name="owner-artwork" x={x} y={y} width={width} height={height}
  viewBox={`${channelArtwork.viewBox.x} ${channelArtwork.viewBox.y} ${channelArtwork.viewBox.width} ${channelArtwork.viewBox.height}`}
  preserveAspectRatio="xMidYMid meet" opacity={variant==='plain'?opacity:1} role="img" aria-label="LZX - QUICKFLOW">
  <image href={staticFile(channelArtwork.source)} width={channelArtwork.width} height={channelArtwork.height}/>
 </svg>;
 if(variant==='plain')return artwork;
 return <g data-channel-decoration="underline" opacity={opacity} pointerEvents="none">
  <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x} x2={x+width} y1={lineY} y2={lineY}>
   <stop stopColor={design.from}/><stop offset=".5" stopColor={design.mid}/><stop offset="1" stopColor={design.to}/>
  </linearGradient></defs>
  {draw>0&&<path data-channel-underline={draw} d={path} fill="none" stroke={`url(#${id})`} strokeOpacity={design.opacity} strokeWidth={design.strokeWidth*scale} strokeLinecap="round"/>}
  {draw>0&&sweep!==null&&<>
   <defs><linearGradient id={`${id}-sweep`} gradientUnits="userSpaceOnUse" x1={center-band/2} x2={center+band/2} y1={lineY} y2={lineY}>
    <stop stopColor={design.sweepColor} stopOpacity="0"/><stop offset=".5" stopColor={design.sweepColor}/><stop offset="1" stopColor={design.sweepColor} stopOpacity="0"/>
   </linearGradient></defs>
   <path data-channel-underline-sweep={sweep} d={path} fill="none" stroke={`url(#${id}-sweep)`} strokeWidth={design.sweepStroke*scale} strokeOpacity={Math.sin(Math.PI*sweep)*design.sweepOpacity} strokeLinecap="round"/>
  </>}
  {artwork}
 </g>;
};
