import React from 'react';
import {resolveSemanticActor} from './actors';
import {GlassBox,IsoPanel,isoPoint} from './isometric';
import {AiModelArtwork,McpClientArtwork,McpServerArtwork} from './actorAssemblies';

/** Normalized 200×220 assemblies; pose, platform and runtime effects remain IsoNode's. */
const SemanticActorArtworkView:React.FC<{actor?:string;w?:number;h?:number;accent?:string}>=({actor,w=390,h=240,accent})=>{
 const resolved=resolveSemanticActor({actor}),a=accent??resolved.accent;
 const box=(x:number,y:number,width=38,depth=32,height=35,z=0)=><GlassBox x={x} y={y} width={width} depth={depth} height={height} z={z} accent={a}/>;
 const panel=(children:React.ReactNode,width=136,height=118)=><IsoPanel x={-width/2} y={0} width={width} height={height} accent={a}>{children}</IsoPanel>;
 const line=(d:string,width=5)=><path d={d} fill="none" stroke={a} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"/>;
 let content:React.ReactNode;
 switch(resolved.functionalActor){
 case 'ai-model': return <AiModelArtwork w={w} h={h} accent={a}/>;
 case 'mcp-client': return <McpClientArtwork w={w} h={h} accent={a}/>;
 case 'mcp-server': return <McpServerArtwork w={w} h={h} accent={a}/>;
 case 'human': content=<g><ellipse cy="31" rx="60" ry="22" fill="#061126"/><path d="M-52 25 V-3 Q-47 -45 0 -45 Q47 -45 52 -3 V25 Q0 50 -52 25Z" fill="#34465F" stroke={a} strokeWidth="3"/><ellipse cx="5" cy="-81" rx="28" ry="34" fill="#172D46" stroke={a} strokeWidth="4"/><path d="M-15 -99 Q-1 -113 16 -100" fill="none" stroke={a} strokeWidth="5"/></g>;break;
 case 'ai-agent': content=<>{box(-34,-34,68,68,16)}{box(-28,-28,56,56,46,22)}<g transform="translate(0 -35)">{line('M-85 15 L0 -75 L85 15 M0 -75 V55')}{[-85,0,85].map((x,i)=><circle key={x} cx={x} cy={i===1?55:15} r="15" fill="#142541" stroke={a} strokeWidth="4"/>)}</g></>;break;
 case 'booking-system': content=<>{box(-62,-32,124,62,106)}<g transform="translate(-92 -106) matrix(1 .5 0 1 0 0)">{[0,1,2].flatMap(row=>[0,1,2].map(col=><rect key={`${row}-${col}`} x={10+col*38} y={row*26} width="25" height="17" rx="2" fill="#16375D" stroke={a} strokeWidth="2"/>))}{line('M53 102 V81 H75 V102',4)}</g></>;break;
 case 'calendar': content=<>{panel(<><rect x="7" y="-103" width="122" height="20" rx="3" fill={a} fillOpacity=".5"/>{[25,103].map(x=><path key={x} d={`M${x} -126 v30`} stroke={a} strokeWidth="9" strokeLinecap="round"/>)}{[0,1,2].flatMap(row=>[0,1,2,3].map(col=><rect key={`${row}-${col}`} x={13+col*29} y={-72+row*24} width="19" height="15" rx="2" fill={a} fillOpacity={row===1&&col===2?.9:.24} stroke={a}/>))}</>)}{box(-55,8,110,24,8)}</>;break;
 case 'database': content=<g transform="matrix(1 .18 -.25 1 0 0)">{[0,1,2].map(i=><g key={i} transform={`translate(0 ${-i*39})`}><path d="M-62 -15 V13 A62 20 0 0 0 62 13 V-15" fill="#152B48" stroke={a} strokeWidth="3"/><ellipse cy="-15" rx="62" ry="20" fill="#294764" stroke={a} strokeWidth="3"/></g>)}</g>;break;
 case 'cache': content=<>{[-50,-15,20].map(x=><g key={x}>{box(x,0,24,62,65)}{[0,1,2,3].map(i=><path key={i} d={`M${x-68} ${36+i*10} h10`} stroke={a} strokeWidth="4"/>)}</g>)}</>;break;
 case 'message-queue': content=<>{line('M-110 15 L70 105',9)}{[-65,-20,25,70].map((x,i)=><g key={x}>{box(x,-10,27,27,32,i*2)}</g>)}</>;break;
 case 'object-storage': content=<>{[-55,0,55].map(x=><g key={x}>{box(x,-35,42,60,42)}{box(x,-35,42,60,42,48)}</g>)}</>;break;
 case 'file-system': content=<>{line('M-5 -90 V-20 M-70 10 V-20 H65 V10')}{[[-24,-76],[-90,30],[40,30]].map(([x,y])=><g key={x}><IsoPanel x={x} y={y} width={55} height={44} accent={a}><path d="M3 -44 v-9 h22 l8 9" fill="#294F78" stroke={a} strokeWidth="3"/>{line('M12 -25 h30',3)}</IsoPanel></g>)}</>;break;
 case 'client': content=<>{panel(<>{line('M15 -97 H120 M18 -70 H72 M18 -47 H106',4)}<rect x="88" y="-76" width="31" height="35" fill="#1B3650" stroke={a}/></>)}{box(-18,0,36,30,10)}{box(-54,25,108,27,8)}</>;break;
 case 'backend-service': content=<>{box(-54,-46,108,92,108)}{[26,54,82].map(z=>{const p=isoPoint(-40,46,z);return <g key={z}>{line(`M${p.x} ${p.y} l80 40`,3)}</g>;})}</>;break;
 case 'worker': content=<>{box(-50,-34,100,68,28)}{line('M-60 -12 V-75 L-15 -108 L35 -75 L60 -105',16)}<circle cx="-15" cy="-108" r="12" fill="#183751" stroke={a} strokeWidth="4"/>{box(48,-18,28,28,25)}</>;break;
 case 'api-gateway': content=<>{box(-60,-20,22,40,104)}{box(38,-20,22,40,104)}{box(-60,-20,120,40,18,104)}</>;break;
 case 'authorization-service': content=<>{box(-70,-22,22,44,100)}{box(48,-22,22,44,100)}<g transform="translate(-78 -82) matrix(1 .5 0 1 0 0)">{line('M0 0 H124 M0 30 H124 M0 60 H124',10)}</g></>;break;
 case 'load-balancer': content=<>{line('M-110 0 H-40 M-40 0 L35 -65 M-40 0 L35 0 M-40 0 L35 65',9)}{[-65,0,65].map(y=><g key={y}>{box(50,y,28,28,30)}</g>)}</>;break;
 case 'event-bus': content=<>{line('M-110 0 H110',12)}{[-75,0,75].map((x,i)=><g key={x}>{line(`M${x} 0 V${i===1?65:-65}`,5)}{box(x,i===1?65:-65,24,24,25)}</g>)}</>;break;
 case 'payment-system': content=<>{panel(<><rect x="15" y="-100" width="95" height="35" rx="4" fill="#091B31" stroke={a}/>{[0,1,2].flatMap(row=>[0,1,2].map(col=><rect key={`${row}-${col}`} x={22+col*30} y={-52+row*14} width="15" height="7" fill={a}/>))}</>,128,115)}<g transform="translate(53 40)">{panel(<>{line('M8 -38 H78',9)}<rect x="12" y="-26" width="18" height="13" fill={a}/></>,90,53)}</g></>;break;
 case 'authentication-service': content=<>{box(-45,-25,90,50,62)}<path d="M-40 -62 V-95 Q-40 -147 8 -123 Q34 -110 34 -78" fill="none" stroke={a} strokeWidth="13"/>{line('M-17 -45 v20',7)}</>;break;
 case 'webhook': content=<>{line('M-80 -25 C-80 -115 70 -115 70 -30 C70 45 -20 70 -60 30 M-60 30 V67 M-60 30 H-23',9)}{box(-18,-20,36,36,44)}</>;break;
 case 'external-api': content=<>{panel(<>{line('M36 -84 L17 -62 L36 -40 M94 -84 L113 -62 L94 -40 M75 -94 L54 -28',6)}</>)}<g transform="translate(83 -93)"><circle r="29" fill="#112744" stroke={a} strokeWidth="3"/><ellipse rx="13" ry="29" fill="none" stroke={a} strokeWidth="2"/>{line('M-28 0 H28',2)}</g></>;break;
 case 'search-engine': content=<>{[-18,0,18].map(y=><g key={y}>{box(-65,y,105,12,10,35-y)}</g>)}<g transform="translate(45 -80) matrix(1 .3 0 1 0 0)"><circle r="34" fill="#102841" stroke={a} strokeWidth="8"/>{line('M24 24 L62 62',12)}</g></>;break;
 case 'email-service': content=<>{panel(<>{line('M4 -82 L66 -37 L132 -82 M4 -8 L48 -43 M132 -8 L86 -43',5)}</>,136,85)}{box(-55,25,110,36,10)}</>;break;
 case 'monitoring-service': content=<>{panel(<>{line('M14 -25 V-96 M14 -25 H120',3)}{line('M20 -46 L40 -62 L59 -45 L75 -89 L92 -55 L116 -73',5)}</>)}{box(-35,10,70,26,12)}</>;break;
 case 'notification-service': content=<g transform="matrix(1 .2 -.2 1 0 0)"><path d="M-62 5 Q-40 -13 -40 -57 Q-40 -107 0 -107 Q40 -107 40 -57 Q40 -13 62 5 Q0 36 -62 5Z" fill="#203D5A" stroke={a} strokeWidth="4"/><ellipse cy="8" rx="61" ry="18" fill="#0B2038" stroke={a} strokeWidth="4"/><circle cy="17" r="13" fill={a}/><path d="M-48 -91 Q-75 -66 -70 -39 M48 -91 Q75 -66 70 -39" fill="none" stroke={a} strokeWidth="5"/></g>;break;
 default: content=box(-35,-35,70,70,70);
 }
 return <g data-semantic-shape={resolved.shape} data-semantic-actor={resolved.functionalActor} data-actor-diagnostic={resolved.diagnostic} transform="translate(100 137) scale(.63)">{content}</g>;
};

export const SemanticActorArtwork=React.memo(SemanticActorArtworkView);
