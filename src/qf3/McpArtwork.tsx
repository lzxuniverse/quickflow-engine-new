import React,{useId} from 'react';
import {GlassBox,IsoPanel,isoPoint} from '../style2/isometric';
import {mixColor} from '../style2/tokens';
import {resolveActorAccent} from '../style2/actors';

/** Episode-owned MCP assemblies. Shared solids use one camera and semantic actor accents. */
const Assembly:React.FC<{w:number;h:number;children:React.ReactNode}>=({w,h,children})=>{
 const s=Math.min(w/360,h/280);
 return <g transform={`scale(${200/w} ${220/h})`}><g transform={`translate(${w/2} ${h*.64}) scale(${s})`}>{children}</g></g>;
};
const Robot:React.FC<{x:number;y:number;scale?:number;accent?:string}>=({x,y,scale=1,accent=resolveActorAccent({actor:'guest'})})=>{
 const id=`robot-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const hi=mixColor(accent,'#FFFFFF',.55),mid=mixColor(accent,'#64748B',.45),dark=mixColor(accent,'#1E293B',.72),deep=mixColor(accent,'#0F172A',.86);
 const visorEdge=mixColor(accent,'#334155',.45),feature=mixColor(accent,'#FFFFFF',.28);
 return <g transform={`translate(${x} ${y}) scale(${scale})`}>
  <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={hi}/><stop offset=".35" stopColor={mid}/><stop offset=".7" stopColor={dark}/><stop offset="1" stopColor={deep}/></linearGradient></defs>
  <ellipse cy="28" rx="39" ry="13" fill="#030818" opacity=".8"/>
  <path d="M-34 4 Q-33 -12 0 -12 Q33 -12 34 4 V21 Q28 36 0 36 Q-28 36 -34 21Z" fill={`url(#${id})`} stroke={mid}/>
  <ellipse cy="2" rx="34" ry="13" fill={mid}/>
  <path d="M-29 -6 Q-51 -29 -36 -61 Q-21 -86 12 -81 Q48 -72 47 -40 Q47 -10 20 -2Z" fill={`url(#${id})`} stroke={hi} strokeWidth="1.4"/>
  <path d="M-21 -43 Q-14 -62 22 -61 Q38 -58 37 -39 Q31 -17 3 -14 Q-22 -14 -21 -43Z" fill="#03152F" stroke={visorEdge} strokeWidth="2"/>
  <ellipse cx="0" cy="-35" rx="5" ry="7" fill={feature}/><ellipse cx="22" cy="-40" rx="5" ry="7" fill={feature}/>
  <ellipse cx="-32" cy="-39" rx="8" ry="13" fill={dark} stroke={hi} strokeWidth="2"/>
  <path d="M-26 -66 Q-11 -78 11 -73" fill="none" stroke="white" strokeOpacity=".45" strokeWidth="2"/>
  <rect x="-15" y="10" width="11" height="12" rx="3" fill={feature}/>
 </g>;
};
const GuestArtworkView:React.FC<{w?:number;h?:number}>=({w=320,h=260})=>{
 const accent=resolveActorAccent({category:'human',actor:'guest'});
 const secondary=mixColor(accent,'#94A3B8',.4);
 return <Assembly w={w} h={h}>
  <g data-qf3-art="guest">
   <g fill={accent} opacity=".45">{Array.from({length:70},(_,i)=>{const a=i%14,b=Math.floor(i/14);return <circle key={i} cx={-130+a*16} cy={-80-b*8-Math.sin(a*.2)*24} r=".9"/>;})}</g>
   <g transform="translate(-6 0)"><Robot x={0} y={-5} accent={accent}/><Robot x={-95} y={29} scale={.48} accent={secondary}/><Robot x={84} y={-24} scale={.48} accent={secondary}/></g>
   <path d="M-86 50 L-35 73 L14 48" stroke={mixColor(accent,'#475569',.5)} strokeWidth="3" fill="none"/>
  </g>
 </Assembly>;
};
const AiModelArtworkView:React.FC<{w?:number;h?:number}>=({w=360,h=280})=>{
 const accent=resolveActorAccent({category:'intelligence',actor:'ai-model'});
 const baseAccent=mixColor(accent,'#1E1B4B',.45);
 const trace=mixColor(accent,'#FFFFFF',.6);
 return <Assembly w={w} h={h}>
  <g data-qf3-art="ai-model">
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
const McpClientArtworkView:React.FC<{w?:number;h?:number}>=({w=350,h=230})=>{
 const accent=resolveActorAccent({category:'communication',actor:'mcp-client'});
 const tints=[accent,mixColor(accent,'#FFFFFF',.35),mixColor(accent,'#0891B2',.25),mixColor(accent,'#FFFFFF',.2)];
 return <Assembly w={w} h={h}>
  <g data-qf3-art="mcp-client">
   {[-80,-25,30,85].map((x,i)=><IsoPanel key={i} x={x} y={15} width={44} height={103+i%2*18} accent={tints[i]}>
    <rect x="9" y="-78" width="26" height="36" rx="4" fill="#0B1933" stroke={mixColor(tints[i],'#557BAA',.5)}/>
    {i===0?<path d="M16 -67 h5 v-6 h5 v6 h6 v6 h-6 v7 h-5 v-7 h-5Z" fill={tints[0]}/>:i===1?<path d="M16 -65 l8 -5 8 5 v10 l-8 5 -8 -5Z" fill="none" stroke={tints[1]} strokeWidth="3"/>:i===2?<path d="M15 -54 l9 -18 10 18Z" fill="none" stroke={tints[2]} strokeWidth="3"/>:<rect x="17" y="-67" width="13" height="18" rx="2" fill={tints[3]}/>}
    {[0,1,2].map(j=><path key={j} d={`M10 ${-32+j*6} H34`} stroke={mixColor(accent,'#43618F',.65)} strokeWidth="2"/>)}
   </IsoPanel>)}
  </g>
 </Assembly>;
};
const McpServerArtworkView:React.FC<{w?:number;h?:number}>=({w=390,h=260})=>{
 const accent=resolveActorAccent({category:'execution',actor:'mcp-server'});
 const secondary=mixColor(accent,'#92400E',.35);
 const hi=mixColor(accent,'#FFFFFF',.45);
 return <Assembly w={w} h={h}>
  <g data-qf3-art="mcp-server">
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
const BookingSystemArtworkView:React.FC<{variant?:'hotel'|'calendar'|'database'|'codebase';w?:number;h?:number}>=({variant='hotel',w=390,h=240})=>{
 const accent=resolveActorAccent({category:'data',actor:'booking-system'});
 const inner=mixColor(accent,'#FFFFFF',.18);
 return <Assembly w={w} h={h}>
  <g data-qf3-art={`booking-${variant}`}>
   <GlassBox x={-65} y={-55} width={125} depth={115} height={96} accent={accent}/>
   <g opacity=".9">{[[-43,-27],[-3,-27],[-43,13],[-3,13]].map(([x,y],i)=><g key={i}>
    <GlassBox x={x} y={y} z={i%2?18:4} width={27} depth={27} height={28} accent={inner} bright/>
   </g>)}</g>
   <g transform="translate(0 -118)"><rect x="-29" y="-12" width="58" height="22" rx="5" fill="#16355C" stroke={mixColor(accent,'#FFFFFF',.35)}/><text y="4" textAnchor="middle" fontSize="14" fill="white">{variant==='hotel'?'402':variant==='calendar'?'CAL':variant==='database'?'DB':'REPO'}</text></g>
  </g>
 </Assembly>;
};

// Actor artwork changes only with its content/size, not with packet frames.
export const GuestArtwork=React.memo(GuestArtworkView);
export const AiModelArtwork=React.memo(AiModelArtworkView);
export const McpClientArtwork=React.memo(McpClientArtworkView);
export const McpServerArtwork=React.memo(McpServerArtworkView);
export const BookingSystemArtwork=React.memo(BookingSystemArtworkView);
