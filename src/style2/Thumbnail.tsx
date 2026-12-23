import React,{useId} from 'react';
import {AbsoluteFill} from 'remotion';
import {CanonicalHeadline} from './canonical';
import {EngineTypography} from './typography';
import {Style2Defs} from '../diagram';
import {StageTimingProvider} from './staging';
import {Style2Appearance} from './appearance';
import {pathData} from './motion';
import {palette,thumbnailDesign,type Point} from './tokens';

export const thumbnailSpec={width:3840,height:2160} as const;

/** Still-only brand canvas. Subject, actors and topology belong to the episode. */
export const ThumbnailCanvas:React.FC<{headline:string;focus?:Point;children:React.ReactNode}>=({headline,focus=thumbnailDesign.focus,children})=>{
 const uid=useId().replace(/[^a-zA-Z0-9_-]/g,''),d=thumbnailDesign;
 return <AbsoluteFill style={{background:palette.bg}}>
  <svg data-thumbnail="quickflow" viewBox="0 0 1920 1080" width="100%" height="100%" role="img" aria-label={headline}>
   <EngineTypography/><Style2Defs/>
   <defs>
    <radialGradient id={`${uid}-light`}><stop stopColor={d.light} stopOpacity=".75"/><stop offset=".55" stopColor={d.light} stopOpacity=".22"/><stop offset="1" stopColor={palette.bg} stopOpacity="0"/></radialGradient>
    <radialGradient id={`${uid}-cyan`}><stop stopColor={d.request} stopOpacity=".18"/><stop offset="1" stopColor={d.request} stopOpacity="0"/></radialGradient>
    <radialGradient id={`${uid}-violet`}><stop stopColor={d.result} stopOpacity=".18"/><stop offset="1" stopColor={d.result} stopOpacity="0"/></radialGradient>
   </defs>
   <rect width="1920" height="1080" fill={palette.bg}/>
   <g data-thumbnail-lighting="focal" data-focus-x={focus.x} data-focus-y={focus.y}>
    <ellipse cx={focus.x} cy={focus.y} rx="920" ry="580" fill={`url(#${uid}-light)`}/>
    <ellipse cx={focus.x-330} cy={focus.y+30} rx="620" ry="380" fill={`url(#${uid}-cyan)`}/>
    <ellipse cx={focus.x+330} cy={focus.y-100} rx="580" ry="410" fill={`url(#${uid}-violet)`}/>
    <ellipse cx={focus.x} cy="970" rx="760" ry="54" fill={palette.bg} opacity=".45"/>
   </g>
   <CanonicalHeadline text={headline} x={d.heading.x} y={d.heading.y} maxWidth={d.heading.width} maxHeight={d.heading.height}
    fontSize={d.heading.size} maxLines={2} align="center" treatment="metallic" fallback="error"/>
   <StageTimingProvider value={{frame:0,fps:30,origin:0}}>
    <Style2Appearance glow outlines>{children}</Style2Appearance>
   </StageTimingProvider>
  </svg>
 </AbsoluteFill>;
};

/** Static thumbnail arrows reuse the same route geometry, with a legible filled head. */
export const ThumbnailArrow:React.FC<{points:readonly Point[];kind:'request'|'result'}>=({points,kind})=>{
 const id=`thumb-arrow-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`,color=thumbnailDesign[kind],design=thumbnailDesign.arrow;
 const route=pathData(points);
 return <g data-thumbnail-arrow={kind}>
  <defs><marker id={id} viewBox="0 0 18 18" refX="16" refY="9" markerWidth={design.head} markerHeight={design.head} orient="auto" markerUnits="userSpaceOnUse"><path d="M1 1 L17 9 L1 17 L5 9Z" fill={color}/></marker></defs>
  <path d={route} fill="none" stroke={color} strokeWidth={design.haloWidth} opacity={design.haloOpacity}/>
  <path d={route} fill="none" stroke={color} strokeWidth={design.width} strokeLinejoin="round" markerEnd={`url(#${id})`}/>
 </g>;
};
