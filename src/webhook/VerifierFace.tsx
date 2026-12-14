import React from 'react';
import {outcomeColor,mixColor,type Outcome} from '../style2/tokens';
/** Fictional webhook content stays outside engine geometry/state code. */
export const VerifierFace:React.FC<{width:number;a:Outcome;b:Outcome;showIds?:boolean}>=({width,a,b,showIds=false})=><g data-artwork-label="true">
  <text x={width/2} y="38" textAnchor="middle" fontSize="28" fontWeight="900" letterSpacing="3" fill="#382711">HMAC</text>
  {[{id:'A',y:60,outcome:a},{id:'B',y:130,outcome:b}].map(p=><g key={p.id}>
    <rect x="17" y={p.y} width={width-44} height="40" rx="8" fill="#FFF0D0" stroke={p.outcome==='pending'?'#A17A3A':outcomeColor(p.outcome)}/>
    <path d={`M0 ${p.y+20} H${p.id==='A'?width:width-20}`} stroke={p.outcome==='pending'?'#866433':outcomeColor(p.outcome)} strokeWidth="2" strokeDasharray="3 7"/>
    {showIds&&<text x={width/2} y={p.y+28} textAnchor="middle" fontSize="18" fontWeight="800" fill={p.outcome==='pending'?'#553B1B':mixColor(outcomeColor(p.outcome),'#15354B',0.65)}>{`Webhook ${p.id}`}</text>}
  </g>)}
</g>;
