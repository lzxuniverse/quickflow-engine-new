import React,{useId} from 'react';
import {useAppearance} from './appearance';
import {mixColor,type Point} from './tokens';
import type {ReceiveCue} from './activity';

const platformPose=(width:number,height:number)=>({scale:width*1.14/240,origin:{x:-width*.07,y:height-width*.49}});

/** Midpoints of the visible platform sidewalls, shared with actual connector ports. */
export const platformSideAnchor=(width:number,height:number,side:'left'|'right'|'top'|'bottom')=>{
 const {scale,origin}=platformPose(width,height);
 const p=side==='left'?{x:8,y:52}:side==='right'?{x:232,y:52}:side==='top'?{x:120,y:0}:{x:120,y:112};
 return {x:origin.x+p.x*scale,y:origin.y+p.y*scale};
};

/** Node-local pulse point heads from its physical input toward the fixed platform center. */
export const platformReceivePoint=(width:number,height:number,port:Point,travel:number):Point=>{
 const {scale,origin}=platformPose(width,height),center={x:origin.x+120*scale,y:origin.y+40*scale};
 const t=.2+.5*Math.max(0,Math.min(1,travel));
 return {x:port.x+(center.x-port.x)*t,y:port.y+(center.y-port.y)*t};
};
type PlatformInput={id:string;port:Point;receive:ReceiveCue};

/** Shared reference-directed layered foundation; fits inside node artwork bounds.
 * Accent and activity belong to the caller; no episode symbols or timing here.
 */
const IsoPlatformView:React.FC<{width:number;height:number;accent:string;hero?:boolean;focus?:number;processing?:number;receive?:number;incoming?:readonly PlatformInput[]}>=({width,height,accent,hero=false,focus=0,processing=0,receive=0,incoming=[]})=>{
 const id=`platform-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const {glow,outlines}=useAppearance();
 const deck='M16 28 L105 1 Q120 -4 135 1 L224 28 Q240 34 224 42 L135 77 Q120 83 105 77 L16 42 Q0 35 16 28Z';
 const rim=mixColor(accent,'#FFFFFF',.35);
 const flash=Math.max(0,Math.min(1,receive));
 const {scale,origin}=platformPose(width,height);
 return <g data-engine-platform="layered-isometric" data-platform-emphasis={hero?'hero':'compact'} transform={`translate(${origin.x} ${origin.y}) scale(${scale})`}>
  <defs>
   <clipPath id={`${id}-receive-clip`}><path d={deck}/></clipPath>
   <linearGradient id={`${id}-face`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#1C2C4D"/><stop offset="1" stopColor="#050C1C"/></linearGradient>
   <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#627CB5" stopOpacity=".5"/><stop offset=".45" stopColor="#182D50" stopOpacity=".85"/><stop offset="1" stopColor="#030A17"/></linearGradient>
   <filter id={`${id}-bloom`} x="-40%" y="-70%" width="180%" height="240%"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>
  <ellipse cx="120" cy="88" rx="113" ry="16" fill="#01040C" opacity=".8"/>
  {hero&&<g data-platform-orbit="focus" fill="none" stroke={accent} strokeOpacity=".3">
   <ellipse cx="120" cy="45" rx="119" ry="54" strokeDasharray="3 5"/>
   <ellipse cx="120" cy="45" rx="110" ry="48" strokeOpacity=".16"/>
  </g>}
  {[22,12,0].map((dy,i)=><g key={dy} transform={`translate(0 ${dy})`}>
   <path d="M8 35 V47 Q9 53 18 57 L105 92 Q120 98 135 92 L222 57 Q232 52 232 47 V35 L135 72 Q120 79 105 72Z" fill={`url(#${id}-face)`} stroke={outlines?'#28436E':'none'} strokeWidth="1"/>
   <path d={deck} fill={i===2?`url(#${id}-glass)`:'#0A1429'} stroke={outlines?(i===2?'#607DA8':'#304C77'):'none'} strokeWidth="1.3"/>
   <path d="M9 46 Q10 51 19 55 L105 89 Q120 95 135 89 L221 55 Q231 50 231 46" fill="none" stroke={flash>0?mixColor(accent,'#FFFFFF',flash*.45):accent} strokeOpacity={Math.min(1,.28+focus*.45+flash*.65)} strokeWidth={(i===0?2:1)+flash*1.4}/>
  </g>)}
  <path d="M25 34 L108 7 Q120 3 132 7 L215 34 L132 68 Q120 73 108 68Z" fill="none" stroke={rim} strokeOpacity={Math.min(1,.24+flash*.65)} strokeWidth={1+flash*1.2}/>
  {glow&&<path data-platform-light="bloom" d="M12 49 L107 87 Q120 92 133 87 L228 49" fill="none" stroke={accent} strokeWidth={5+flash*3} opacity={Math.min(1,.14+focus*.3+flash*.55)} filter={`url(#${id}-bloom)`}/>}
  {flash>0&&<g data-platform-receive="true">
   {glow&&<path d={deck} fill="none" stroke={accent} strokeWidth="6" strokeOpacity={flash*.6} filter={`url(#${id}-bloom)`}/>}
   <path d={deck} fill="none" stroke={rim} strokeWidth="2.5" strokeOpacity={flash*.95}/>
  </g>}
  {incoming.length>0&&<g data-platform-input-pulses="true" clipPath={`url(#${id}-receive-clip)`}>
   {incoming.map(input=>{
    const point=platformReceivePoint(width,height,input.port,input.receive.travel);
    return <rect key={input.id} data-testid={input.id} data-receive-port={input.receive.portId} x={(point.x-origin.x)/scale-6.5/scale} y={(point.y-origin.y)/scale-4/scale} width={13/scale} height={8/scale} rx={3/scale} fill={rim} opacity={input.receive.intensity}/>;
   })}
  </g>}
  <path d="M39 42 L74 55 M170 55 L202 42" stroke={accent} strokeOpacity=".5" strokeWidth="1.2" fill="none"/>
  <path d="M86 65 L104 72" stroke={rim} strokeWidth="3" strokeLinecap="round"/>
  {processing>0&&<path data-platform-processing="true" d="M20 35 L108 2 Q120 -2 132 2 L220 35 L132 71 Q120 76 108 71Z" fill="none" stroke={accent} strokeWidth="2" pathLength="1" strokeDasharray=".18 .82" strokeDashoffset={-processing} opacity={processing}/>}
 </g>;
};

export const IsoPlatform=React.memo(IsoPlatformView);
