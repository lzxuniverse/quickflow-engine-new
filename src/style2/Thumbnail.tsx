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
export const ThumbnailCanvas:React.FC<{headline:string;children:React.ReactNode}>=({headline,children})=>{
 const uid=useId().replace(/[^a-zA-Z0-9_-]/g,''),d=thumbnailDesign;
 return <AbsoluteFill style={{background:palette.bg}}>
  <svg data-thumbnail="quickflow" viewBox="0 0 1920 1080" width="100%" height="100%" role="img" aria-label={headline}>
   <EngineTypography/><Style2Defs/>
   <defs>
    <radialGradient id={`${uid}-light`}><stop stopColor={d.light} stopOpacity=".28"/><stop offset="1" stopColor={palette.bg} stopOpacity="0"/></radialGradient>
   </defs>
   <rect width="1920" height="1080" fill={palette.bg}/>
   <ellipse cx="1000" cy="700" rx="1080" ry="680" fill={`url(#${uid}-light)`}/>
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
 const id=`thumb-arrow-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`,color=thumbnailDesign[kind];
 const route=pathData(points);
 return <g data-thumbnail-arrow={kind}>
  <defs><marker id={id} viewBox="0 0 18 18" refX="16" refY="9" markerWidth="24" markerHeight="24" orient="auto" markerUnits="userSpaceOnUse"><path d="M1 1 L17 9 L1 17 L5 9Z" fill={color}/></marker></defs>
  <path d={route} fill="none" stroke={color} strokeWidth="18" opacity=".1"/>
  <path d={route} fill="none" stroke={color} strokeWidth="5" strokeLinejoin="round" markerEnd={`url(#${id})`}/>
 </g>;
};
