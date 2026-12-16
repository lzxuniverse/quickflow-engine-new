import React,{useId} from 'react';
import {mixColor,type NodeMaterial} from './tokens';
export type ObjectKind='terminal'|'reservation'|'source'|'module'|'shield'|'clock'|'stack'|'hotel';
/** Recognizable shallow objects. Geometry/materials are shared; captions and identity are caller data. */
export const DimensionalObject:React.FC<{kind:ObjectKind;width:number;height:number;accent:string;material:NodeMaterial;hero:boolean;title?:string}>=({kind,width,height,accent,material,hero,title})=>{
 const key=useId().replace(/:/g,''),glass=`object-glass-${key}`,face=`object-face-${key}`;
 const dark=mixColor(accent,'#0C1A30',.55),front=mixColor(accent,'#183258',.4),rim=mixColor(accent,'#FFFFFF',.62);
 return <g data-object-kind={kind} data-object-depth={hero?'layered':'shallow'} transform={`scale(${width/200} ${height/220})`}>
  <defs><linearGradient id={glass} x1="0" y1="0" x2="1" y2="1"><stop stopColor={accent} stopOpacity=".36"/><stop offset=".52" stopColor={accent} stopOpacity=".14"/><stop offset="1" stopColor={accent} stopOpacity=".45"/></linearGradient><linearGradient id={face} x1="0" y1="0" x2=".9" y2="1"><stop stopColor={front} stopOpacity=".86"/><stop offset="1" stopColor={dark} stopOpacity=".82"/></linearGradient></defs>
  {kind==='clock'?<g>
   <ellipse cx="108" cy="105" rx="85" ry="95" fill={dark} stroke={accent} strokeWidth="3"/>
   <path d="M23 105 A85 95 0 0 1 108 10 L94 19 A85 95 0 0 0 9 114Z" fill={front}/>
   <ellipse cx="94" cy="114" rx="85" ry="95" fill={`url(#${face})`} stroke={rim} strokeWidth="3"/>
   <ellipse cx="94" cy="114" rx="77" ry="87" fill={`url(#${glass})`} stroke={accent}/>
   {[0,1,2,3,4,5,6,7,8,9,10,11].map(i=><path key={i} d="M94 39 v10" transform={`rotate(${i*30} 94 114)`} stroke={rim} strokeWidth="3"/>)}
   <path d="M94 65 V114 l37 -16" stroke="white" strokeWidth="7" strokeLinecap="round" fill="none"/>
  </g>:kind==='module'||kind==='shield'?<g>
   <rect data-object-layer="back" x="22" y="0" width="170" height="204" rx="16" fill={`url(#${glass})`} stroke={accent} strokeWidth="2"/>
   <path data-object-layer="side" d="M182 12 l10 -12 v204 l-10 12Z" fill={front} fillOpacity=".7" stroke={accent}/>
   <rect data-object-layer="front" x="8" y="12" width="174" height="204" rx="16" fill={`url(#${glass})`} stroke={rim} strokeWidth="3"/>
   <path d="M19 196 V32 Q19 23 30 23 H164" stroke={accent} strokeWidth="2" fill="none"/>
   <rect x="33" y="65" width="124" height="99" rx="14" fill={dark} fillOpacity=".45" stroke={accent} strokeOpacity=".6"/>
   <circle cx="108" cy="99" r="15" fill="none" stroke={rim} strokeWidth="7"/>
   <path d="M98 111 l-27 28 m7 -8 l9 9 m-1 -18 l9 9" stroke={rim} strokeWidth="7"/>
   {title&&<text x="96" y="195" textAnchor="middle" fill="white" fontSize="25" fontWeight="800">{title}</text>}
  </g>:kind==='terminal'||kind==='reservation'?<g>
   <g transform="rotate(-7 100 105)">
    <rect x="9" y="17" width="166" height="184" rx="15" fill={dark} stroke={accent} strokeWidth="2"/>
    <path d="M175 17 l14 -9 v184 l-14 9Z" fill={front} stroke={accent}/>
    <rect x="23" y="8" width="166" height="184" rx="15" fill={`url(#${face})`} stroke={rim} strokeWidth="3"/>
    <rect x="36" y="26" width="139" height="143" rx="8" fill={material.inset} stroke={accent} strokeWidth="2"/>
    <path d="M44 44 H166" stroke={rim} strokeOpacity=".5"/>
    {kind==='reservation'?<path d="M57 79 v49 m0 -15 h95 v15 M64 84 h29 v26 H64Z M152 113 V87 H101" stroke={rim} strokeWidth="5" fill="none"/>:<path d="M55 75 h91 m-91 23 h70 m-70 23 h91" stroke={rim} strokeWidth="5"/>}
    {title&&<text x="105" y="157" textAnchor="middle" fill={rim} fontSize="17" fontWeight="700">{title}</text>}
   </g>
  </g>:kind==='source'?<g>
   <path d="M7 77 L30 57 H184 L166 77Z" fill={front} stroke={rim} strokeWidth="2"/>
   <path d="M166 77 l18 -20 v123 l-18 19Z" fill={dark} stroke={accent}/>
   <rect x="7" y="77" width="159" height="122" rx="16" fill={`url(#${face})`} stroke={rim} strokeWidth="3"/>
   <rect x="24" y="103" width="126" height="66" rx="9" fill={material.inset} stroke={accent}/>
   {[0,1,2].map(i=><circle key={i} cx={91+i*18} cy="137" r="5" fill={rim}/>)}
   <path d="M95 57 V22" stroke={rim} strokeWidth="7"/><circle cx="95" cy="19" r="8" fill={accent}/>
   <path d="M74 19 a21 21 0 0 1 42 0" fill="none" stroke={accent} strokeWidth="3"/>
  </g>:kind==='hotel'?<g>
   <rect x="16" y="3" width="166" height="204" rx="16" fill={`url(#${glass})`} stroke={accent} strokeWidth="2"/>
   <path d="M176 15 l12 -12 v204 l-12 10Z" fill={front}/>
   <rect x="3" y="15" width="173" height="202" rx="16" fill={`url(#${glass})`} stroke={rim} strokeWidth="2"/>
   <path d="M42 196 V68 L57 55 H135 V196Z" fill={dark} stroke={rim} strokeWidth="2"/>
   <path d="M135 55 l16 -9 v137 l-16 13Z" fill={front}/>
   {[0,1,2].flatMap(r=>[0,1,2].map(c=><rect key={`${r}-${c}`} x={57+c*25} y={81+r*27} width="12" height="15" fill="#FFE4AE"/>))}
   <rect x="79" y="164" width="25" height="32" fill={rim}/><path d="M67 162 l9 -10 h43 l-10 10Z" fill={front}/>
   {title&&<text x="94" y="43" textAnchor="middle" fill="white" fontSize="20" fontWeight="800">{title}</text>}
  </g>:<g>{[0,1,2].map(i=><g key={i} transform={`translate(0 ${i*63})`}><path d="M10 22 L25 12 H181 L167 22Z" fill={front}/><path d="M167 22 l14 -10 v43 l-14 11Z" fill={dark}/><rect x="10" y="22" width="157" height="44" rx="8" fill={`url(#${face})`} stroke={rim} strokeWidth="2"/><path d="M25 44 h85" stroke={accent} strokeWidth="4"/><circle cx="145" cy="44" r="4" fill={rim}/></g>)}</g>}
 </g>;
};
