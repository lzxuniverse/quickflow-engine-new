import React from 'react';
import {AbsoluteFill} from 'remotion';
import {palette as C,typography} from './tokens';
import {Style2Appearance,type PreviewOptions} from './appearance';
import {Style2Defs} from '../diagram';
import {sceneRegions,type Bounds} from './layout';

export const SceneCanvas:React.FC<PreviewOptions & {id:string;frame:number;scene:string;heading:string;message?:string;regions?:ReturnType<typeof sceneRegions>;children:React.ReactNode}> = ({id,frame,scene,heading,message,regions=sceneRegions(),glow=false,outlines=true,grayscale=false,diagnostics=false,children})=><Style2Appearance glow={glow} outlines={outlines}><AbsoluteFill style={{background:C.bg,fontFamily:typography.family}}>
  <svg data-testid={id} data-frame={frame} data-scene={scene} viewBox="0 0 1920 1080" width="1920" height="1080" style={{filter:grayscale?'grayscale(1)':undefined}}>
    <Style2Defs/>
    <g data-region="heading">
      <text x="72" y="67" fill={C.cyan} fontSize="27" fontWeight="800" letterSpacing="2">LZX — QUICKFLOW</text>
      <text x="1848" y="67" fill={C.muted} fontSize="24" textAnchor="end">{scene}</text>
      <text x="72" y="155" fill={C.text} fontSize="62" fontWeight="800">{heading}</text>
      <path d="M72 183 H710" stroke="url(#style2-title)" strokeWidth="4"/>
      {message&&<text x="72" y="229" fill={C.muted} fontSize="31">{message}</text>}
    </g>
    {children}
    <LayoutBounds visible={diagnostics} items={Object.entries(regions).map(([id,b])=>({...b,id}))}/>
  </svg>
</AbsoluteFill></Style2Appearance>;
/** Optional Studio-only bounds overlay. Pure SVG, no capture/export. */
export const LayoutBounds:React.FC<{items:readonly (Bounds&{id:string})[];visible?:boolean}>=({items,visible=false})=>visible?<g data-layout-diagnostic="true">{items.map(b=><g key={b.id}><rect {...b} fill="none" stroke={C.cyan} strokeWidth="2" strokeDasharray="5 7"/><text x={b.x+4} y={b.y+20} fill={C.text} fontSize="18">{b.id}</text></g>)}</g>:null;
