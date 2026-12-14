import React,{useId} from 'react';
import {IsoNode,OutcomeMark,NodeLabel} from '../diagram';
import {staticFile} from 'remotion';
import {nodeLabelAnchor} from '../style2/layout';
import {outcomeColor,type Outcome,type Point} from '../style2/tokens';

/** qf2-only reference artwork. Ports, state and timing stay with the shared node. */
export const ReferenceNode:React.FC<React.ComponentProps<typeof IsoNode>>=(props)=>{
 const key=useId().replace(/:/g,''),kind=props.silhouette??(props.role==='client'?'reservation':props.role==='server'?'hotel':'shield');
 const hue=kind==='shield'?'#FFB624':kind==='hotel'?'#A766FF':'#19D8F5';
 const face=`qf2-face-${key}`,glass=`qf2-glass-${key}`,metal=`qf2-metal-${key}`;
 const labelAnchor=props.labelPosition??{...nodeLabelAnchor(props,props.labelOffset),x:props.x+props.width/2+10};
 const compactLabel=props.label==='Freshness + dedupe';
 return <g data-qf2-art={props.id}>
  <style>{`[data-qf2-art="${props.id}"] [data-testid="${props.id}-artwork"] > :not([data-qf2-object]) {display:none} [data-qf2-art="${props.id}"] [data-label-owner="${props.id}"] {display:none}`}</style>
  <IsoNode {...props}>
   <g data-qf2-object="true" transform={`scale(${props.width/200} ${props.height/220})`}>
    <defs>
     <linearGradient id={face} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#EDFCFF" stopOpacity=".8"/><stop offset=".16" stopColor={hue} stopOpacity=".9"/><stop offset=".5" stopColor="#10253F"/><stop offset="1" stopColor={hue} stopOpacity=".7"/></linearGradient>
     <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1"><stop stopColor={hue} stopOpacity=".48"/><stop offset=".48" stopColor={hue} stopOpacity=".09"/><stop offset="1" stopColor={hue} stopOpacity=".36"/></linearGradient>
     <linearGradient id={metal} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFF6CB"/><stop offset=".32" stopColor={hue}/><stop offset=".68" stopColor="#715016"/><stop offset="1" stopColor="#FFE8A6"/></linearGradient>
    </defs>
    <ellipse cx="112" cy="224" rx="110" ry="14" fill="#020B17" opacity=".65"/>
    {kind==='clock'?<g>
     {[30,15,0].map(d=><g key={d} transform={`translate(${d} ${-d/2})`}><ellipse cx="96" cy="110" rx="94" ry="106" fill={d?`url(#${face})`:'#074753'} stroke={hue} strokeWidth="3"/><ellipse cx="93" cy="107" rx="84" ry="97" fill={`url(#${glass})`} stroke="#9DFAFF" strokeOpacity=".7"/></g>)}
     {Array.from({length:12},(_,i)=><path key={i} d="M96 23 v12" transform={`rotate(${i*30} 96 110)`} stroke="#D5FDFF" strokeWidth="4" strokeLinecap="round"/>)}
     <path d="M96 58 V110 L136 94" stroke="white" strokeWidth="8" strokeLinecap="round" fill="none"/><circle cx="96" cy="110" r="6" fill="white"/>
    </g>:kind==='shield'||kind==='hotel'?<g>
     {[30,15,0].map(d=><g key={d} transform={`translate(${d} ${-d/2})`}><rect x="0" y="0" width="190" height="216" rx="19" fill={`url(#${glass})`} stroke={hue} strokeWidth="4"/><path d="M8 200 V20 Q8 7 23 7 H173" stroke="#FFF8E5" strokeOpacity=".75" strokeWidth="3" fill="none"/><path d="M190 18 l9 -5 v181 l-9 18" fill={`url(#${face})`}/></g>)}
     {kind==='shield'?<g>
      {[22,168].flatMap(x=>[24,174].map(y=><circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={`url(#${metal})`}/>))}
      <path d="M98 42 L149 61 V112 Q146 145 98 173 Q50 145 47 112 V61Z" fill="#805110" stroke={`url(#${metal})`} strokeWidth="9"/>
      <circle cx="111" cy="91" r="15" fill="none" stroke="#FFE296" strokeWidth="8"/><path d="M101 104 l-35 34 m12 -12 l9 9 m-1 -20 l9 9" stroke="#FFE296" strokeWidth="8"/>
      <text x="96" y="204" fill="white" textAnchor="middle" fontSize="28" fontWeight="900">HMAC</text>
     </g>:<g>
      <path d="M39 79 L60 63 H153 V195 H39Z" fill="#644AA7" stroke="#DCC3FF" strokeWidth="2"/><path d="M153 63 l18 -11 v130 l-18 13" fill="#382868"/><path d="M39 79 L60 63 H153 l18 -11 H80Z" fill="#D2BBFF"/>
      <rect x="65" y="38" width="85" height="29" rx="3" fill="#4C347D" stroke="#DCC3FF" strokeWidth="3"/><text x="107" y="60" fill="white" textAnchor="middle" fontSize="22" fontWeight="800">HOTEL</text>
      {[0,1,2].flatMap(r=>[0,1,2].map(c=><g key={`${r}-${c}`}><rect x={55+c*31} y={91+r*26} width="13" height="17" fill="#FFE5A3"/><path d={`M${55+c*31} ${91+r*26} v17 h13`} stroke="#AF6FD8" strokeWidth="2" fill="none"/></g>))}
      <rect x="83" y="166" width="29" height="32" fill="#FFD59A"/><path d="M64 162 l17 -12 h49 l-17 12Z" fill="#E8BAFC"/><path d="M64 162 h49 v7 H64Z" fill="#A56BBC"/>
      <path d="M33 206 H165 l20 -10 H53Z" fill="#BA83EA"/>{[35,151].map(x=><g key={x}><rect x={x} y="185" width="14" height="15" fill="#3B4D4D"/><circle cx={x+7} cy="182" r="12" fill="#396D66"/></g>)}
     </g>}
    </g>:kind==='source'?<g>
     {[26,16,6].map(d=><rect key={d} x={-d} y={68+d/3} width="190" height="125" rx="16" fill={`url(#${face})`} stroke={hue} strokeWidth="2"/>)}
     <path d="M0 69 L30 48 H205 L182 69Z" fill={`url(#${face})`} stroke="#A5EDFF" strokeWidth="2"/><rect x="7" y="82" width="174" height="103" rx="12" fill="#12354E" stroke="#67DDFF" strokeWidth="3"/>
     <rect x="24" y="100" width="141" height="66" rx="8" fill="#08273D"/>{[0,1,2].map(i=><circle key={i} cx={115+i*18} cy="133" r="5" fill="#27E9FF"/>)}
     <path d="M99 49 V9" stroke="#B4F7FF" strokeWidth="8"/><circle cx="99" cy="3" r="11" fill={hue} stroke="#C6FDFF" strokeWidth="3"/>{[22,36].map(r=><path key={r} d={`M${99-r} 3 a${r} ${r} 0 0 1 ${r*2} 0`} stroke={hue} strokeWidth="4" fill="none" opacity=".7"/>)}
    </g>:<g>
     <path d="M18 200 L42 133 H129 l27 65Z" fill={`url(#${face})`} stroke={hue} strokeWidth="3"/>
     <path d="M-8 206 H173 l21 -12 H14Z" fill="#68CFE7"/><path d="M-8 206 H173 v12 H-8Z" fill="#207592"/>
     <g transform="rotate(-9 90 92)"><rect x="5" y="1" width="166" height="178" rx="16" fill={`url(#${face})`} stroke="#91ECFF" strokeWidth="4"/><rect x="18" y="15" width="140" height="148" rx="8" fill="#07394D" stroke="#22DFF3" strokeWidth="3"/>
      <text x="88" y="40" fill="#C9FDFF" fontSize="15" textAnchor="middle" fontWeight="700">HOTEL BOOKING</text>
      <path d="M39 65 v50 m0 -29 h96 v29 M46 68 h32 v17 H46 M135 86 V68 H86" stroke="#C9FDFF" strokeWidth="6" fill="none"/>
      <rect x="36" y="127" width="105" height="24" rx="4" fill="#087B94" stroke="#32EDFF"/><text x="88" y="144" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">RESERVE ROOM</text>
     </g>
    </g>}
    {kind==='reservation'&&<g data-platform-logos="agency" aria-label="Illustrative platforms: Booking.com, Airbnb, Coliving.com">
     <rect x="26" y="123" width="125" height="30" rx="4" fill="#102C40"/>
     <image href={staticFile('qf2/logos/booking.svg')} x="31" y="126" width="24" height="24"/>
     <image href={staticFile('qf2/logos/airbnb.png')} x="65" y="126" width="24" height="24"/>
     <image href={staticFile('qf2/logos/coliving.svg')} x="99" y="126" width="48" height="24"/>
    </g>}
    {kind==='hotel'&&<g data-platform-logos="pms" aria-label="Illustrative platforms: Cloudbeds, Mangobeds">
     <rect x="18" y="8" width="154" height="25" rx="4" fill="#251C45" fillOpacity=".85"/>
     <image href={staticFile('qf2/logos/cloudbeds.svg')} x="24" y="12" width="72" height="17"/>
     <image href={staticFile('qf2/logos/mangobeds.webp')} x="102" y="12" width="65" height="17"/>
    </g>}
    {(props.state?.processing??0)>0&&<path d="M22 14 H172" stroke="#FFFFFF" strokeWidth="4" opacity={props.state!.processing*0.75}/>}
   </g>
   {props.children}
  </IsoNode>
  <g data-qf2-label={props.id}>
   <NodeLabel {...labelAnchor} title={compactLabel?'Freshness':props.label} subtitle={compactLabel?'+ dedupe':props.subtitle} accent={props.accent} owner={`${props.id}-reference`} anchor={{x:labelAnchor.x,y:props.y+props.height+34}} compact={props.treatment==='compact'}/>
  </g>
 </g>;
};

/** Envelope and identity plate remain a single moving packet, within existing bounds. */
export const ReferencePacket:React.FC<Point & {id:string;outcome:Outcome;origin?:string;label?:string;showOutcomeMark?:boolean}>=({id,x,y,outcome,origin,label=`Webhook ${id}`,showOutcomeMark=true})=><g data-testid={`packet-${id}`} data-message-label={label} data-origin={origin} data-x={x} data-y={y} transform={`translate(${x} ${y})`}>
 <path d="M-84 -19 H-34 l5 5 v32 h-55Z" fill="#157C9D" stroke="#A9F6FF" strokeWidth="2"/>
 <path d="M-83 -17 l25 22 l26 -22 M-83 16 l17 -16 M-31 16 l-18 -16" fill="none" stroke="#B9F9FF" strokeWidth="2"/>
 <path d="M-83 -19 H-34" stroke="white" strokeWidth="3"/>
 <rect x="-25" y="-17" width="109" height="35" rx="16" fill="#15384F" stroke={outcome==='pending'?'#6BCFEF':outcomeColor(outcome)} strokeWidth="2"/>
 <text x="29" y="6" textAnchor="middle" fill="white" fontSize="19" fontWeight="700">{label}</text>
 {showOutcomeMark&&<OutcomeMark x={79} y={-20} outcome={outcome}/>}
</g>;
