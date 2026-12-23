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

/** Solid 2.5D publishing objects, separate from architecture-diagram blocks. */
export const ThumbnailSymbol:React.FC<{kind:'ai'|'browser'|'document'|'data';color:string}>=({kind,color})=>{
 const id=`thumb-object-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const shape=kind==='ai'?<rect x="-78" y="-78" width="156" height="156" rx="32"/>:kind==='browser'?<rect x="-105" y="-75" width="210" height="150" rx="20"/>:kind==='document'?<path d="M-65 -88H30L72 -46V88H-65Q-78 88 -78 72V-72Q-78 -88 -65 -88Z"/>:<path d="M-85 -55C-85 -95 85 -95 85 -55V55C85 95 -85 95 -85 55Z"/>;
 return <g data-thumbnail-symbol={kind} data-thumbnail-material="solid-2.5d" strokeLinejoin="round">
  <defs>
   <linearGradient id={`${id}-face`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFFFFF"/><stop offset=".16" stopColor={color}/><stop offset="1" stopColor={color} stopOpacity=".65"/></linearGradient>
   <linearGradient id={`${id}-edge`} x2="0" y2="1"><stop stopColor={color}/><stop offset="1" stopColor="#142241"/></linearGradient>
  </defs>
  <ellipse cx="12" cy="110" rx="110" ry="20" fill="#020714" opacity=".55"/>
  <g transform="translate(13 17)" fill={`url(#${id}-edge)`} stroke="#101D39" strokeWidth="5">{shape}</g>
  <g fill={`url(#${id}-face)`} stroke="#E2F7FF" strokeOpacity=".7" strokeWidth="2">{shape}</g>
  <g fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
   {kind==='ai'?<>
    {[-46,0,46].map(n=><path key={n} stroke={color} strokeWidth="10" d={`M${n} -99V-81 M${n} 81V99 M-99 ${n}H-81 M81 ${n}H99`}/>)}
    <rect x="-53" y="-53" width="106" height="106" rx="20" fill="#16254D" stroke="none"/>
    <text x="0" y="20" textAnchor="middle" stroke="none" fill="white" fontFamily="Arial" fontSize="57" fontWeight="800">AI</text>
   </>:kind==='browser'?<>
    <rect x="-91" y="-35" width="182" height="95" rx="9" fill="#10254A" stroke="none"/>
    {[-77,-57,-37].map(x=><circle key={x} cx={x} cy="-54" r="4" fill="white" stroke="none"/>)}
    <circle cx="-8" cy="5" r="24"/><path d="M10 24L33 47"/>
   </>:kind==='document'?<>
    <path d="M30 -86V-46H70" fill="#FFF" opacity=".5" stroke="none"/>
    <path d="M-46 -20H30 M-46 7H30 M-46 34H9" stroke="#3C246C" strokeWidth="8"/>
   </>:<>
    <ellipse cy="-55" rx="85" ry="28" fill="#C8FFE9" stroke={color} strokeWidth="3"/>
    <path d="M-83 -12C-83 25 83 25 83 -12 M-83 25C-83 62 83 62 83 25" stroke="#167E77"/>
   </>}
  </g>
 </g>;
};

/** Layered isometric publishing pedestal; does not impose a video actor or topology. */
export const ThumbnailPlinth:React.FC<{color:string;children:React.ReactNode}>=({color,children})=>{
 const id=`thumb-plinth-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const top='M0 -85 Q12 -91 26 -85 L210 -8 Q229 0 210 12 L26 92 Q12 98 0 92 L-196 12 Q-215 3 -196 -8 Z';
 return <g data-thumbnail-plinth="isometric">
  <defs>
   <linearGradient id={`${id}-top`} x2=".7" y2="1"><stop stopColor="#284467"/><stop offset=".5" stopColor="#11233D"/><stop offset="1" stopColor="#081426"/></linearGradient>
   <linearGradient id={`${id}-side`} x2="0" y2="1"><stop stopColor="#213B61"/><stop offset="1" stopColor="#050D1E"/></linearGradient>
   <filter id={`${id}-bloom`} x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="5"/></filter>
  </defs>
  <ellipse cy="112" rx="228" ry="70" fill="#010714" opacity=".8"/>
  {[42,23,4].map((y,i)=><g key={y} transform={`translate(0 ${y})`}>
   <path d="M-205 0V18Q-205 28 -193 33L0 113Q12 119 26 113L213 33Q225 28 225 18V0Z" fill={`url(#${id}-side)`} stroke="#345278" strokeWidth="1.5"/>
   <path d={top} fill={`url(#${id}-top)`} stroke="#56749A" strokeWidth="1.7"/>
   <path d="M-196 18L0 99Q12 105 26 99L213 18" fill="none" stroke={color} strokeWidth={i===0?4:2} opacity={i===1?.45:.9}/>
  </g>)}
  <path d="M-196 60L0 141Q12 147 26 141L213 60" fill="none" stroke={color} strokeWidth="10" opacity=".35" filter={`url(#${id}-bloom)`}/>
  <path d="M-130 -5L8 -62L155 0 M-152 13L8 78L170 12" fill="none" stroke={color} strokeWidth="1" opacity=".25"/>
  {children}
 </g>;
};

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
