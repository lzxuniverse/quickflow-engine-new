import React,{useId} from 'react';
import {GlassBox,IsoPanel,isoPoint} from './isometric';
import {mixColor} from './tokens';
import {resolveActorAccent} from './actors';

/** Shared semantic assemblies. Shared solids use one camera and semantic actor accents. */
const Assembly:React.FC<{w:number;h:number;children:React.ReactNode}>=({w,h,children})=>{
 const s=Math.min(w/410,h/310);
 return <g transform={`scale(${200/w} ${220/h})`}><g transform={`translate(${w/2} ${h*.64}) scale(${s})`}>{children}</g></g>;
};
const AiModelArtworkView:React.FC<{w?:number;h?:number;accent?:string}>=({w=360,h=280,accent:assignedAccent})=>{
 const accent=assignedAccent??resolveActorAccent({category:'intelligence',actor:'ai-model'});
 const baseAccent=mixColor(accent,'#0B1220',.45);
 const trace=mixColor(accent,'#FFFFFF',.6);
 return <Assembly w={w} h={h}>
  <g data-semantic-asset="ai-model">
   <ellipse cy="53" rx="145" ry="73" fill="none" stroke={accent} strokeDasharray="3 5" opacity=".5"/>
   <ellipse cy="53" rx="128" ry="63" fill="none" stroke={accent} opacity=".24"/>
   <GlassBox x={-68} y={-68} z={0} width={136} depth={136} height={15} accent={baseAccent}/>
   <GlassBox x={-62} y={-62} z={20} width={124} depth={124} height={58} accent={accent} bright/>
   <g transform="translate(0 -78) matrix(1 .5 -1 .5 0 0)" stroke={trace} strokeWidth="4" strokeLinecap="round" opacity=".85">
    {Array.from({length:6},(_,i)=><path key={i} d={`M${-43+(i%2)*12} ${-42+i*15} h${i%2?63:79}`}/>)}
   </g>
   {[[-130,52],[124,49],[0,121]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="5" fill={accent}/><circle cx={x} cy={y} r="12" fill={accent} opacity=".16"/></g>)}
  </g>
 </Assembly>;
};
const McpClientArtworkView:React.FC<{w?:number;h?:number;accent?:string}>=({w=350,h=230,accent:assignedAccent})=>{
 const accent=assignedAccent??resolveActorAccent({category:'communication',actor:'mcp-client'});
 const tints=[accent,mixColor(accent,'#FFFFFF',.35),mixColor(accent,'#0B1220',.25),mixColor(accent,'#FFFFFF',.2)];
 return <Assembly w={w} h={h}>
  <g data-semantic-asset="mcp-client">
   {[-80,-25,30,85].map((x,i)=><IsoPanel key={i} x={x} y={15} width={44} height={103+i%2*18} accent={tints[i]}>
    <rect x="9" y="-78" width="26" height="36" rx="4" fill="#0B1933" stroke={mixColor(tints[i],'#557BAA',.5)}/>
    {i===0?<path d="M16 -67 h5 v-6 h5 v6 h6 v6 h-6 v7 h-5 v-7 h-5Z" fill={tints[0]}/>:i===1?<path d="M16 -65 l8 -5 8 5 v10 l-8 5 -8 -5Z" fill="none" stroke={tints[1]} strokeWidth="3"/>:i===2?<path d="M15 -54 l9 -18 10 18Z" fill="none" stroke={tints[2]} strokeWidth="3"/>:<rect x="17" y="-67" width="13" height="18" rx="2" fill={tints[3]}/>}
    {[0,1,2].map(j=><path key={j} d={`M10 ${-32+j*6} H34`} stroke={mixColor(accent,'#43618F',.65)} strokeWidth="2"/>)}
   </IsoPanel>)}
  </g>
 </Assembly>;
};
const McpServerArtworkView:React.FC<{w?:number;h?:number;accent?:string}>=({w=390,h=260,accent:assignedAccent})=>{
 const accent=assignedAccent??resolveActorAccent({category:'execution',actor:'mcp-server'});
 const secondary=mixColor(accent,'#0B1220',.35);
 const hi=mixColor(accent,'#FFFFFF',.45);
 return <Assembly w={w} h={h}>
  <g data-semantic-asset="mcp-server">
   <IsoPanel x={-80} y={-30} width={186} height={136} accent={accent}>
    <path d="M18 -112 l7 6 -7 6 M31 -98 h9" stroke={accent} strokeWidth="3" fill="none"/>
    {Array.from({length:9},(_,i)=><g key={i} stroke={i%3===0?hi:mixColor(accent,'#3A557F',.72)} strokeWidth="2.5"><path d={`M18 ${-81+i*8} h4 M30 ${-81+i*8} h${72+(i%3)*20} M${110+(i%3)*20} ${-81+i*8} h19`}/></g>)}
   </IsoPanel>
   {[[-60,30,39],[-10,65,53],[66,46,43]].map(([x,y,h],i)=><g key={i}>
    <GlassBox x={x} y={y} width={32} depth={32} height={h} accent={i===1?accent:secondary} bright={i===1}/>
    {[.25,.55,.8].map(t=>{const p=isoPoint(x+5,y+33,h*t);return <path key={t} d={`M${p.x} ${p.y} l15 7.5`} stroke={i===1?hi:accent} strokeWidth="2"/>;})}
   </g>)}
  </g>
 </Assembly>;
};
export const AiModelArtwork=React.memo(AiModelArtworkView);
export const McpClientArtwork=React.memo(McpClientArtworkView);
export const McpServerArtwork=React.memo(McpServerArtworkView);
