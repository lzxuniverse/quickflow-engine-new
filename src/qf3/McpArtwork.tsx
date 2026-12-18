import React,{useId} from 'react';
import {GlassBox,IsoPanel,isoPoint} from '../style2/isometric';

/** Episode-owned MCP assemblies. Shared solids use one camera and blue glass materials. */
const Assembly:React.FC<{w:number;h:number;children:React.ReactNode}>=({w,h,children})=>{
 const s=Math.min(w/360,h/280);
 return <g transform={`scale(${200/w} ${220/h})`}><g transform={`translate(${w/2} ${h*.64}) scale(${s})`}>{children}</g></g>;
};
const Robot:React.FC<{x:number;y:number;scale?:number;accent?:string}>=({x,y,scale=1,accent='#39C9FF'})=>{
 const id=`robot-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 return <g transform={`translate(${x} ${y}) scale(${scale})`}>
  <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#E5EEFF"/><stop offset=".35" stopColor="#92B7E3"/><stop offset=".7" stopColor="#365D94"/><stop offset="1" stopColor="#132E58"/></linearGradient></defs>
  <ellipse cy="28" rx="39" ry="13" fill="#030818" opacity=".8"/>
  <path d="M-34 4 Q-33 -12 0 -12 Q33 -12 34 4 V21 Q28 36 0 36 Q-28 36 -34 21Z" fill={`url(#${id})`} stroke="#668DC6"/>
  <ellipse cy="2" rx="34" ry="13" fill="#779ECB"/>
  <path d="M-29 -6 Q-51 -29 -36 -61 Q-21 -86 12 -81 Q48 -72 47 -40 Q47 -10 20 -2Z" fill={`url(#${id})`} stroke="#A7CBF5" strokeWidth="1.4"/>
  <path d="M-21 -43 Q-14 -62 22 -61 Q38 -58 37 -39 Q31 -17 3 -14 Q-22 -14 -21 -43Z" fill="#03152F" stroke="#2C67A3" strokeWidth="2"/>
  <ellipse cx="0" cy="-35" rx="5" ry="7" fill={accent}/><ellipse cx="22" cy="-40" rx="5" ry="7" fill={accent}/>
  <ellipse cx="-32" cy="-39" rx="8" ry="13" fill="#294A80" stroke="#7EB6F1" strokeWidth="2"/>
  <path d="M-26 -66 Q-11 -78 11 -73" fill="none" stroke="white" strokeOpacity=".4" strokeWidth="2"/>
  <rect x="-15" y="10" width="11" height="12" rx="3" fill={accent}/>
 </g>;
};
const GuestArtworkView:React.FC<{w?:number;h?:number}>=({w=320,h=260})=><Assembly w={w} h={h}>
 <g data-qf3-art="guest">
  <g fill="#5D9CFF" opacity=".5">{Array.from({length:70},(_,i)=>{const a=i%14,b=Math.floor(i/14);return <circle key={i} cx={-130+a*16} cy={-80-b*8-Math.sin(a*.2)*24} r=".9"/>;})}</g>
  <g transform="translate(-6 0)"><Robot x={0} y={-5}/><Robot x={-95} y={29} scale={.48}/><Robot x={84} y={-24} scale={.48} accent="#B7DE65"/></g>
  <path d="M-86 50 L-35 73 L14 48" stroke="#2874DA" strokeWidth="3" fill="none"/>
 </g>
</Assembly>;
const AiModelArtworkView:React.FC<{w?:number;h?:number}>=({w=360,h=280})=><Assembly w={w} h={h}>
 <g data-qf3-art="ai-model">
  <ellipse cy="53" rx="145" ry="73" fill="none" stroke="#2766D4" strokeDasharray="3 5" opacity=".55"/>
  <ellipse cy="53" rx="128" ry="63" fill="none" stroke="#3989FF" opacity=".24"/>
  <GlassBox x={-68} y={-68} z={0} width={136} depth={136} height={15} accent="#2454E7"/>
  <GlassBox x={-62} y={-62} z={20} width={124} depth={124} height={58} accent="#55CAFF" bright/>
  <g transform="translate(0 -78) matrix(1 .5 -1 .5 0 0)" stroke="#C9FFFF" strokeWidth="4" strokeLinecap="round" opacity=".8">
   {Array.from({length:6},(_,i)=><path key={i} d={`M${-43+(i%2)*12} ${-42+i*15} h${i%2?63:79}`}/>)}
  </g>
  {[[-130,52],[124,49],[0,121]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="5" fill="#45D9FF"/><circle cx={x} cy={y} r="12" fill="#159AFF" opacity=".14"/></g>)}
 </g>
</Assembly>;
const McpClientArtworkView:React.FC<{w?:number;h?:number}>=({w=350,h=230})=><Assembly w={w} h={h}>
 <g data-qf3-art="mcp-client">
  {[-80,-25,30,85].map((x,i)=><IsoPanel key={i} x={x} y={15} width={44} height={103+i%2*18} accent={['#3796FF','#A6D85C','#8A68F4','#4DA2FF'][i]}>
   <rect x="9" y="-78" width="26" height="36" rx="4" fill="#0B1933" stroke="#557BAA"/>
   {i===0?<path d="M16 -67 h5 v-6 h5 v6 h6 v6 h-6 v7 h-5 v-7 h-5Z" fill="#3A99FF"/>:i===1?<path d="M16 -65 l8 -5 8 5 v10 l-8 5 -8 -5Z" fill="none" stroke="#B0DA66" strokeWidth="3"/>:i===2?<path d="M15 -54 l9 -18 10 18Z" fill="none" stroke="#9270FF" strokeWidth="3"/>:<rect x="17" y="-67" width="13" height="18" rx="2" fill="#478AFF"/>}
   {[0,1,2].map(j=><path key={j} d={`M10 ${-32+j*6} H34`} stroke="#43618F" strokeWidth="2"/>)}
  </IsoPanel>)}
 </g>
</Assembly>;
const McpServerArtworkView:React.FC<{w?:number;h?:number}>=({w=390,h=260})=><Assembly w={w} h={h}>
 <g data-qf3-art="mcp-server">
  <IsoPanel x={-80} y={-30} width={186} height={136} accent="#68D8F2">
   <path d="M18 -112 l7 6 -7 6 M31 -98 h9" stroke="#68D8F2" strokeWidth="3" fill="none"/>
   {Array.from({length:9},(_,i)=><g key={i} stroke={i%3===0?'#658CC5':'#3A557F'} strokeWidth="2.5"><path d={`M18 ${-81+i*8} h4 M30 ${-81+i*8} h${72+(i%3)*20} M${110+(i%3)*20} ${-81+i*8} h19`}/></g>)}
  </IsoPanel>
  {[[-60,30,39],[-10,65,53],[66,46,43]].map(([x,y,h],i)=><g key={i}>
   <GlassBox x={x} y={y} width={32} depth={32} height={h} accent={i===1?'#68D8F2':'#487DB6'}/>
   {[.25,.55,.8].map(t=>{const p=isoPoint(x+5,y+33,h*t);return <path key={t} d={`M${p.x} ${p.y} l15 7.5`} stroke={i===1?'#68D8F2':'#608EC2'} strokeWidth="2"/>;})}
  </g>)}
 </g>
</Assembly>;
const BookingSystemArtworkView:React.FC<{variant?:'hotel'|'calendar'|'database'|'codebase';w?:number;h?:number}>=({variant='hotel',w=390,h=240})=><Assembly w={w} h={h}>
 <g data-qf3-art={`booking-${variant}`}>
  <GlassBox x={-65} y={-55} width={125} depth={115} height={96} accent="#4DA9FF"/>
  <g opacity=".9">{[[-43,-27],[-3,-27],[-43,13],[-3,13]].map(([x,y],i)=><g key={i}>
   <GlassBox x={x} y={y} z={i%2?18:4} width={27} depth={27} height={28} accent="#54B6FF" bright/>
  </g>)}</g>
  <path d="M-120 65 L-80 85 L-50 69 M60 81 L93 65" stroke="#36AFFF" fill="none" strokeWidth="2"/>
  <g transform="translate(0 -118)"><rect x="-29" y="-12" width="58" height="22" rx="5" fill="#16355C" stroke="#7ACBFF"/><text y="4" textAnchor="middle" fontSize="14" fill="white">{variant==='hotel'?'402':variant==='calendar'?'CAL':variant==='database'?'DB':'REPO'}</text></g>
 </g>
</Assembly>;

// Actor artwork changes only with its content/size, not with packet frames.
export const GuestArtwork=React.memo(GuestArtworkView);
export const AiModelArtwork=React.memo(AiModelArtworkView);
export const McpClientArtwork=React.memo(McpClientArtworkView);
export const McpServerArtwork=React.memo(McpServerArtworkView);
export const BookingSystemArtwork=React.memo(BookingSystemArtworkView);
