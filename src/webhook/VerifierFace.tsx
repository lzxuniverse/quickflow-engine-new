import React from 'react';
import {outcomeColor,type Outcome} from '../style2/tokens';
/** Fictional webhook content stays outside engine geometry/state code. */
export const VerifierFace:React.FC<{width:number;a:Outcome;b:Outcome;showIds?:boolean}>=({width,a,b,showIds=false})=><g data-artwork-label="true">
  <text x={width/2} y="38" textAnchor="middle" fontSize="28" fontWeight="900" letterSpacing="3" fill="#382711">HMAC</text>
  {[{id:'A',y:60,outcome:a},{id:'B',y:130,outcome:b}].map(p=><g key={p.id}>
    <rect x="17" y={p.y} width={width-44} height="40" rx="8" fill="#392A18" stroke={p.outcome==='pending'?'#A17A3A':outcomeColor(p.outcome)}/>
    <path d={`M0 ${p.y+20} H${p.id==='A'?width:width-20}`} stroke={outcomeColor(p.outcome)} strokeWidth="2" strokeDasharray="3 7"/>
    {showIds&&<text x={width/2} y={p.y+28} textAnchor="middle" fontSize="24" fontWeight="800" fill={outcomeColor(p.outcome)}>{p.id}</text>}
  </g>)}
</g>;
