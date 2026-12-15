import React,{useId} from 'react';
import {staticFile} from 'remotion';
import {IsoNode,RaisedCard,RoutePulse,pointOnRoute,type NodeProps} from '../style2';
import {palette as C} from '../style2/tokens';
import {routeLength} from '../style2/motion';

/** qf2-only Proomok-inspired workflow glass. All ports/state/motion still use the shared engine. */
export const WorkflowNode:React.FC<NodeProps>=(props)=>{
 const id=useId().replace(/:/g,''),glass=`qf2-workflow-${id}`,halo=`qf2-halo-${id}`;
 const w=props.width,h=props.height,kind=props.silhouette??(props.role==='client'?'reservation':props.role==='server'?'hotel':'shield');
 const accent=kind==='shield'?C.amber:props.accent;
 const freshness=props.label==='Freshness + dedupe',title=kind==='shield'?(props.label==='HMAC-SHA256'?props.label:'HMAC'):freshness?'Freshness':props.label;
 const subtitle=freshness?'+ dedupe':kind==='shield'?(props.label==='HMAC-SHA256'?undefined:'Signature verifier'):props.subtitle;
 const logos=kind==='reservation'||kind==='hotel',size=kind==='shield'?52:44,iconY=logos?20:(h-size)/2;
 const titleY=logos?(subtitle?46:52):subtitle?h/2-8:h/2+9;
 const lit=Math.max(props.attention??.35,props.state?.focus??0,props.state?.receive.intensity??0)>.6;
 return <g data-qf2-workflow-node={props.id} aria-label={props.label}>
  <IsoNode {...props} label="" subtitle={undefined} artwork={<g transform={`scale(${200/w} ${220/h})`}>
   <defs><linearGradient id={glass} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4F92EA" stopOpacity=".42"/><stop offset=".55" stopColor="#1D4A78" stopOpacity=".36"/><stop offset="1" stopColor="#2A6EA6" stopOpacity=".46"/></linearGradient><filter id={halo} x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="6"/></filter></defs>
   {lit&&<rect x="0" y="0" width={w} height={h} rx="32" fill="none" stroke={accent} strokeWidth="4" opacity=".28" filter={`url(#${halo})`}/>}
   <rect x="7" y="-5" width={w} height={h} rx="32" fill={accent} fillOpacity={lit ? .12 : .07} stroke={accent} strokeOpacity={lit ? .38 : .24} strokeWidth="1"/>
   <rect data-workflow-face="true" width={w} height={h} rx="32" fill={`url(#${glass})`} stroke={lit?accent:'#84B8EA'} strokeOpacity={lit ? .95 : .78} strokeWidth={lit?2.2:1.6}/>
   <path d={`M28 2 H${w-28}`} stroke="#E4FAFF" strokeOpacity={lit ? .65 : .32} strokeWidth="2"/>
   <rect x="20" y={iconY} width={size} height={size} rx="13" fill={accent} fillOpacity=".22" stroke={accent} strokeOpacity=".48"/>
   <g data-workflow-icon={kind} transform={`translate(20 ${iconY}) scale(${size/48})`} fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    {kind==='reservation'?<path d="M9 16 v22 m0 -8 h30 v8 M13 17 h10 v11 H13Z M39 30 V20 H26"/>:kind==='source'?<g><rect x="9" y="18" width="30" height="22" rx="5"/><path d="M24 18 V9 m-7 0 a7 7 0 0 1 14 0"/>{[17,24,31].map(x=><circle key={x} cx={x} cy="30" r="1.5" fill={accent}/>)}</g>:kind==='clock'?<g><circle cx="24" cy="24" r="15"/><path d="M24 14 v11 l8 -4"/></g>:kind==='hotel'?<g><path d="M12 40 V12 H36 V40 M20 40 V31 H28 V40"/>{[18,29].flatMap(x=>[18,25].map(y=><rect key={`${x}-${y}`} x={x} y={y} width="3" height="3" fill={accent}/>))}</g>:<g><circle cx="29" cy="18" r="8"/><path d="M23 25 L12 37 m4 -4 l4 4 m0 -8 l4 4"/></g>}
   </g>
   <text x={kind==='shield'?92:80} y={titleY} fill="white" fontSize={kind==='shield'?(props.label==='HMAC-SHA256'?24:34):27} fontWeight="700">{title}</text>
   {subtitle&&<text x={kind==='shield'?92:80} y={titleY+28} fill="#E4F2FF" fontSize={kind==='hotel'?18:kind==='shield'?20:22} fontWeight="500">{subtitle}</text>}
   {kind==='reservation'&&<g data-platform-logos="agency" aria-label="Illustrative platforms: Booking.com, Airbnb">
    <rect x="20" y={h-55} width="158" height="40" rx="10" fill="#132D4E" stroke="#58A6FF" strokeOpacity=".7"/>
    <image href={staticFile('qf2/logos/booking.svg')} x="29" y={h-48} width="26" height="26"/>
    <text x="63" y={h-29} fill="#F2F8FF" fontSize="16" fontWeight="700">Booking.com</text>
    <rect x="192" y={h-55} width="158" height="40" rx="10" fill="#2F1A2E" stroke="#FF5A7E" strokeOpacity=".65"/>
    <image href={staticFile('qf2/logos/airbnb.png')} x="204" y={h-48} width="26" height="26"/>
    <text x="240" y={h-29} fill="#FFF0F4" fontSize="16" fontWeight="700">Airbnb</text>
   </g>}
   {kind==='hotel'&&<g data-platform-logos="pms" aria-label="Illustrative platforms: Cloudbeds, Mangobeds">
    <rect x="20" y={h-55} width="118" height="40" rx="10" fill="#132D4E" stroke="#6298D1" strokeOpacity=".75"/>
    <image href={staticFile('qf2/logos/cloudbeds.svg')} x="28" y={h-46} width="102" height="22"/>
    <rect x="144" y={h-55} width="121" height="40" rx="10" fill="#F2F7FD" stroke="#B6D2EE"/>
    <image href={staticFile('qf2/logos/mangobeds.webp')} x="151" y={h-46} width="107" height="22"/>
   </g>}
  </g>}>{props.children}</IsoNode>
 </g>;
};

export const WorkflowCard:React.FC<React.ComponentProps<typeof RaisedCard>>=(props)=><g data-qf2-workflow-card="true"><RaisedCard {...props}/></g>;

export const WorkflowPulse:React.FC<React.ComponentProps<typeof RoutePulse>>=(props)=>{
 const length=routeLength(props.points),p=pointOnRoute(props.points,Math.min(1,props.progress+52/Math.max(1,length)));
 return <g><RoutePulse {...props}/>{props.moving&&props.progress<1&&<circle data-workflow-leading-dot={props.id} cx={p.x} cy={p.y} r="4" fill="#B4FFF2"/>}</g>;
};

export const WorkflowAtmosphere:React.FC<{chapter:number}>=({chapter})=>{
 const id=`qf2-atmosphere-${useId().replace(/:/g,'')}`,a=chapter===3?'#5C4AB7':'#2658A2',b=chapter===3?'#67437F':'#167B83';
 return <g pointerEvents="none" data-qf2-template="proomok-workflow">
  <defs><radialGradient id={`${id}-a`}><stop stopColor={a} stopOpacity=".35"/><stop offset="1" stopColor={a} stopOpacity="0"/></radialGradient><radialGradient id={`${id}-b`}><stop stopColor={b} stopOpacity=".32"/><stop offset="1" stopColor={b} stopOpacity="0"/></radialGradient><clipPath id={`${id}-clip`}><rect x="0" y="255" width="1920" height="730"/></clipPath></defs>
  <g clipPath={`url(#${id}-clip)`}><ellipse cx="470" cy="440" rx="700" ry="530" fill={`url(#${id}-a)`}/><ellipse cx="1430" cy="710" rx="760" ry="540" fill={`url(#${id}-b)`}/></g>
  <style>{`[data-testid="qf2-diagram"] [data-qf2-workflow-card] [data-card-face], [data-testid="qf2-diagram"] [data-full-prompt] [data-card-face] {fill:rgba(36,74,118,.42);stroke:#7DB2E8;stroke-width:1.6;rx:26px} [data-testid="qf2-diagram"] [data-card-active="true"] [data-card-face] {stroke:#8DF4FF;stroke-width:2.2} [data-testid="qf2-diagram"] [data-testid="comparison-panel"] > rect {fill:#1C3D63;fill-opacity:.78;stroke:#7EB0E6} [data-testid="qf2-diagram"] [data-label-owner] {display:none}`}</style>
 </g>;
};
