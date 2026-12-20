import React,{useId} from 'react';
import {mixColor} from './tokens';
import {useAppearance} from './appearance';

/** One camera for every new assembly: ground axes slope +/- 0.5, Z is vertical. */
export const isoPoint=(x:number,y:number,z=0)=>({x:x-y,y:(x+y)*.5-z});
const poly=(v:readonly (readonly number[])[])=>v.map(([x,y,z=0])=>{const p=isoPoint(x,y,z);return `${p.x},${p.y}`;}).join(' ');
export const GlassBox:React.FC<{x:number;y:number;z?:number;width:number;depth:number;height:number;accent?:string;bright?:boolean}>=({x,y,z=0,width:w,depth:d,height:h,accent='#397FFF',bright=false})=>{
 const id=`glass-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const {glow}=useAppearance();
 const a=bright?mixColor(accent,'#FFFFFF',.3):mixColor(accent,'#18243F',.7);
 const topStart=bright?mixColor(accent,'#FFFFFF',.68):mixColor(accent,'#607AA7',.65);
 const topEnd=bright?mixColor(accent,'#102040',.15):mixColor(accent,'#14264A',.72);
 const frontStart=bright?mixColor(accent,'#FFFFFF',.16):mixColor(accent,'#2D4978',.7);
 const frontMid=bright?mixColor(accent,'#0B162D',.45):mixColor(accent,'#172846',.68);
 const sideEnd=bright?mixColor(accent,'#071126',.5):mixColor(accent,'#1D3458',.78);
 const edgeHi=bright?mixColor(accent,'#FFFFFF',.58):mixColor(accent,'#DCEBFF',.55);
 return <g data-iso-solid="glass-box">
  <defs>
   <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={topStart}/><stop offset=".5" stopColor={a}/><stop offset="1" stopColor={topEnd}/></linearGradient>
   <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={frontStart}/><stop offset=".6" stopColor={frontMid}/><stop offset="1" stopColor="#06112A"/></linearGradient>
   <linearGradient id={`${id}-side`}><stop stopColor="#0A1831"/><stop offset="1" stopColor={sideEnd}/></linearGradient>
  </defs>
  <polygon points={poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]])} fill={`url(#${id}-front)`} stroke={accent} strokeOpacity=".65"/>
  <polygon points={poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]])} fill={`url(#${id}-side)`} stroke={accent} strokeOpacity=".55"/>
  <polygon points={poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]])} fill={`url(#${id}-top)`} stroke={edgeHi} strokeWidth={bright?1.8:1.1} style={bright&&glow?{filter:`drop-shadow(0 0 7px ${accent})`}:undefined}/>
  <polyline points={poly([[x,y+d,z+h-3],[x+w,y+d,z+h-3],[x+w,y,z+h-3]])} fill="none" stroke={bright?edgeHi:accent} strokeWidth="2" opacity=".75"/>
  {bright&&[.18,.3,.42,.54].map((t,i)=><polyline key={i} points={poly([[x,y+d,z+h*t],[x+w,y+d,z+h*t],[x+w,y,z+h*t]])} fill="none" stroke={edgeHi} opacity=".22"/>)}
 </g>;
};

/** Upright glass card, projected in the same ground-space as GlassBox. */
export const IsoPanel:React.FC<{x:number;y:number;z?:number;width:number;height:number;accent?:string;children?:React.ReactNode}>=({x,y,z=0,width:w,height:h,accent='#507DCE',children})=>{
 const id=`panel-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const p=isoPoint(x,y,z);
 const rim=mixColor(accent,'#9FB4D6',.45);
 return <g data-iso-solid="panel" transform={`translate(${p.x} ${p.y}) matrix(1 .5 0 1 0 0)`}>
  <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={mixColor(accent,'#4A6599',.55)} stopOpacity=".92"/><stop offset=".35" stopColor={mixColor(accent,'#182C50',.82)}/><stop offset="1" stopColor={mixColor(accent,'#081126',.88)}/></linearGradient></defs>
  {[9,5,0].map((off,i)=><rect key={off} x={off} y={-h-off*.6} width={w} height={h} rx="7" fill={i===2?`url(#${id})`:'#16233F'} stroke={i===2?rim:'#3D547D'} strokeWidth="1.2"/>)}
  <path d={`M5 ${-h+12} V${-h+7} Q5 ${-h+4} 9 ${-h+4} H${w-8}`} stroke={mixColor(accent,'#FFFFFF',.55)} strokeOpacity=".5" fill="none"/>
  <rect x="9" y={-h+15} width="3" height="15" rx="1" fill={accent}/>
  <g>{children}</g>
 </g>;
};
