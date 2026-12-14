import React,{useId} from 'react';
import {palette as C, iso, outcomeColor, typography, light, mixColor, materialAt, diagramRules, baseMaterial, type NodeMaterial, type NodeRole, type Outcome, type Point} from './style2/tokens';
import {pathData,routeLength,routeSegment} from './style2/motion';
import {activityAt,type ActivityVisual,type ReceiveCue} from './style2/activity';
import {useAppearance} from './style2/appearance';
import {edgeLabelPoint,type EdgeLabelSpec,type RoutePort} from './style2/routing';
import {nodeLabelAnchor,nodeArtworkBounds,textBounds,offsetPoint,type Bounds} from './style2/layout';

/** Include once inside each composition's SVG. All resources are editable. */
export const Style2Defs = () => <defs>
  <linearGradient id="style2-title" x1="0" x2="1"><stop stopColor={C.cyan}/><stop offset="1" stopColor={C.violet}/></linearGradient>
  <filter id="style2-shadow" x="-30%" y="-60%" width="170%" height="250%"><feGaussianBlur stdDeviation={light.castBlur}/></filter>
  {(['pending','verified','rejected'] as const).map(state=><marker key={state} id={`style2-arrow-${state}`} markerWidth="18" markerHeight="18" viewBox="0 0 18 18" refX="27" refY="9" orient="auto" markerUnits="userSpaceOnUse"><path d="M1 2 L15 9 L1 16Z" fill={outcomeColor(state)}/></marker>)}
</defs>;

export const IsoBlock:React.FC<{x:number;y:number;width:number;height:number;accent:string;material?:NodeMaterial;depth?:number;cast?:boolean}> = ({x,y,width:w,height:h,accent,material=baseMaterial,depth=1,cast=true}) => {
  const dx=iso.dx*depth,dy=iso.dy*depth;
  const frontId=`face-${useId().replace(/:/g,'')}`;
  const {outlines}=useAppearance();
  return <g>
    <defs><linearGradient id={frontId} x1="0" y1="0" x2="0" y2="1"><stop stopColor={material.front}/><stop offset="1" stopColor={mixColor(material.front,material.side,light.faceGradientMix)}/></linearGradient></defs>
    {cast && <polygon data-depth="cast" points={`${x+8},${y+h+18} ${x+w+18},${y+h+18} ${x+w+dx+25},${y+h+dy+14} ${x+dx+15},${y+h+dy+14}`} fill={light.shadow} opacity={light.castOpacity} filter="url(#style2-shadow)"/>}
    <polygon data-depth="contact" points={`${x},${y+h+2} ${x+w},${y+h+2} ${x+w+dx},${y+h+dy+2} ${x+w+dx+5},${y+h+dy+9} ${x+w+4},${y+h+9} ${x},${y+h+9}`} fill={light.shadow} opacity={light.contactOpacity}/>
    <polygon data-plane="top" points={`${x},${y} ${x+dx},${y+dy} ${x+w+dx},${y+dy} ${x+w},${y}`} fill={material.top} stroke={outlines?material.rim:'none'} strokeWidth="1"/>
    <polygon data-plane="side" points={`${x+w},${y} ${x+w+dx},${y+dy} ${x+w+dx},${y+h+dy} ${x+w},${y+h}`} fill={material.side} stroke={outlines?material.side:'none'} strokeWidth="1"/>
    <rect data-plane="front" x={x} y={y} width={w} height={h} fill={`url(#${frontId})`} stroke={outlines?material.side:'none'} strokeWidth="1"/>
    <polygon data-depth="bevel" points={`${x},${y} ${x+w},${y} ${x+w-light.bevel},${y+light.bevel} ${x+light.bevel},${y+light.bevel}`} fill={material.rim} opacity={light.rimOpacity}/>
    <path d={`M${x+w} ${y} L${x+w+dx} ${y+dy}`} stroke={material.rim} strokeOpacity="0.45" strokeWidth="2"/>
    {outlines && <path d={`M${x} ${y+h} H${x+w} L${x+w+dx} ${y+h+dy}`} fill="none" stroke={accent} strokeOpacity="0.35" strokeWidth="1"/>}
  </g>;
};

export const NodeLabel:React.FC<Point & {title:string;subtitle?:string;accent:string;compact?:boolean;owner?:string;anchor?:Point}> = ({x,y,title,subtitle,accent,compact=false,owner,anchor}) => {
  const size=compact?typography.compactNode:typography.node;
  const width=Math.max(textBounds(title,{x,y},size).width,subtitle?textBounds(subtitle,{x,y},23).width:0)+32;
  const top=y-36,height=subtitle?84:52;
  return <g data-label-owner={owner}>
    {anchor&&<path data-owner-leader="true" d={`M${anchor.x} ${anchor.y} L${x} ${anchor.y<top?top:top+height}`} fill="none" stroke={accent} strokeWidth="2.5"/>}
    <rect x={x-width/2+4} y={top+5} width={width} height={height} rx="10" fill="#070F1F" opacity="0.55"/>
    <rect data-label-plate="true" x={x-width/2} y={top} width={width} height={height} rx="10" fill="#152B43" stroke={accent} strokeWidth="2"/>
    <text x={x} y={y} textAnchor="middle" fill={C.text} fontSize={size} fontWeight="800">{title}</text>
    {subtitle&&<text x={x} y={y+34} textAnchor="middle" fill={C.muted} fontSize="23" fontWeight="700">{subtitle}</text>}
  </g>;
};
export type NodePort = RoutePort & {reaction?:number;receive?:ReceiveCue;outcome?:Outcome;stopSymbol?:boolean};
export const Port:React.FC<Point & {color:string;id?:string;direction?:'in'|'out';reaction?:number;outcome?:Outcome;stopSymbol?:boolean}> = ({x,y,color,id,direction,reaction=0,outcome='pending',stopSymbol=true}) => <g data-port={id} data-direction={direction} data-x={x} data-y={y} data-reaction={reaction}>
  <circle cx={x} cy={y} r="8" fill={C.bg} stroke={color} strokeWidth="2"/><circle cx={x} cy={y} r={3+3*reaction} fill={color}/>
  {reaction>0 && <circle cx={x} cy={y} r={9+12*(1-reaction)} fill={color} fillOpacity={reaction*0.25} stroke={color} strokeWidth="2" opacity={reaction}/>}
  {outcome==='rejected' && <g data-testid={`${id}-stop`}><path d={`M${x-16} ${y-17} V${y+17}`} stroke={C.red} strokeWidth="6" strokeLinecap="round"/>{stopSymbol&&<OutcomeMark x={x-16} y={y+42} outcome="rejected" size={13}/>}</g>}
</g>;
export type NodeActivity = {sendSweep?:number;sendIntensity?:number};
type NodeProps = Point & {
  id:string;role:NodeRole;width:number;height:number;accent:string;
  label:string;subtitle?:string;labelPosition?:Point;labelOffset?:Point;ports:readonly NodePort[];
  silhouette?:'reservation'|'source'|'shield'|'clock'|'hotel';
  treatment?:'hero'|'compact';labelSide?:'above'|'below';attention?:number;
  opacity?:number;assembly?:number;activity?:NodeActivity;state?:ActivityVisual;material?:NodeMaterial;children?:React.ReactNode;
};
/** Role artwork has no episode identities, operations, timing or decisions. */
export const IsoNode:React.FC<NodeProps> = ({id,role,x,y,width:w,height:h,accent,label,subtitle,labelPosition,labelOffset,ports,silhouette,treatment='hero',labelSide='below',attention=1,opacity=1,assembly=1,activity={},state=activityAt(0,{}),material:identityMaterial=baseMaterial,children}) => {
  const {glow}=useAppearance();
  const material=materialAt(identityMaterial,Math.max(attention,state.focus,state.receive.intensity));
  const processing=state.processing;
  const receive=state.receive.travel;
  const titleAnchor=labelPosition ?? nodeLabelAnchor({x,y,width:w,height:h,treatment,labelSide},labelOffset);
  const bounds=nodeArtworkBounds({x,y,width:w,height:h,treatment});
  const labelOwner={x:bounds.x+bounds.width/2,y:titleAnchor.y<bounds.y?bounds.y:bounds.y+bounds.height-12};
  if(treatment==='compact'&&!silhouette) return <g data-testid={id} data-role={role} data-treatment="compact" data-state={state.phase} opacity={opacity}>
    <g transform={`translate(${x} ${y})`}>
      <IsoBlock x={-16} y={h+12} width={w+35} height={13} accent={accent} depth={diagramRules.compactDepth}/>
      <g data-testid={`${id}-artwork`} transform={`translate(0 ${10*(1-assembly)})`} data-processing={processing}>
        <IsoBlock x={0} y={0} width={w} height={h} accent={accent} material={material} depth={diagramRules.compactDepth}/>
        {role==='client'?<rect x="12" y="12" width={w-24} height={h-28} rx="5" fill={material.lit}/>:role==='server'?<path d={`M18 22 H${w-18} M18 45 H${w-18} M18 68 H${w-18}`} stroke={material.inset} strokeWidth="8"/>:<path d={`M${w/2} 16 L${w/2+23} 31 V55 L${w/2} 71 L${w/2-23} 55 V31Z`} fill={material.inset}/>}
        <rect x={14+state.engagement*8} y={h-19} width={(w-28)*(0.2+0.7*state.detailTravel)} height="6" rx="3" fill={material.rim} opacity={0.35+processing*0.65}/>
        {ports.filter(p=>p.receive && p.receive.intensity>0).map(p=><rect key={p.id} data-testid={`${id}-${p.id}-inward`} x={p.x+10+w*0.5*p.receive!.travel} y={p.y-4} width="13" height="8" rx="3" fill={material.rim} opacity={p.receive!.intensity}/>)}
        {children}
      </g>
      {ports.map(port=><Port key={port.id} {...port} reaction={port.receive?.port ?? port.reaction} outcome={port.outcome ?? (state.phase==='rejected' && port.direction==='in'?'rejected':'pending')} color={material.lit}/>)}
    </g>
    <NodeLabel {...titleAnchor} title={label} subtitle={subtitle} accent={accent} owner={id} anchor={labelOwner} compact/>
  </g>;
  return <g data-testid={id} data-role={role} data-treatment="hero" data-state={state.phase} data-attention={attention} opacity={opacity}>
    <g transform={`translate(${x} ${y})`}>
      <IsoBlock x={-10} y={h+12} width={w+20} height={8} accent={accent} material={material} depth={0.35}/>
      <g data-testid={`${id}-artwork`} data-processing={processing} data-receive={receive} transform={`translate(0 ${18*(1-assembly)})`}>
        <path data-depth="occlusion" d={`M10 ${h+22} H${w+30} L${w+60} ${h+7} H40Z`} fill={light.shadow} opacity={light.occlusionOpacity}/>
        <rect x="24" y={h-1} width="24" height="26" fill={material.side}/><rect x={w-42} y={h-1} width="24" height="26" fill={material.side}/>
        {silhouette ? <RoleObject kind={silhouette} width={w} height={h} material={material} accent={accent} /> : role==='server' ? [0,52,104].map((offset,i)=><g key={offset} transform={`translate(0 ${-(2-i)*12*(1-assembly)})`}>
          <path data-depth="occlusion" d={`M4 ${offset+40} H${w+2} L${w+55} ${offset+13} V${offset+20} L${w+2} ${offset+47} H4Z`} fill={light.shadow} opacity={light.occlusionOpacity}/>
          <IsoBlock x={0} y={offset} width={w} height={34} accent={accent} material={material} cast={false}/>
          {i===0 && <rect data-testid={`${id}-input-layer`} x="1" y={offset+1} width={(w-2)*receive} height="32" fill={material.lit} opacity={state.phase==='receiving'?0.65*state.receive.intensity:state.phase==='resolved'?0.18:0}/>}
          <path d={`M20 ${offset+18} H${w-66}`} stroke={material.rim} strokeWidth="4"/>
          <circle cx={w-22} cy={offset+18} r="4" fill={material.lit}/>
        </g>):<IsoBlock x={0} y={0} width={w} height={h} accent={accent} material={material}/>}
        {!silhouette && role==='client' && <g>
          <defs><clipPath id={`${id}-screen-clip`}><rect x="22" y="24" width={w-44} height={h-52} rx="4"/></clipPath><linearGradient id={`${id}-screen-fill`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={material.rim}/><stop offset="1" stopColor={material.lit}/></linearGradient></defs>
          <rect x="16" y="18" width={w-32} height={h-40} rx="7" fill={material.inset}/>
          <path data-depth="occlusion" d={`M20 22 H${w-20} V30 H28 V${h-25} H20Z`} fill={light.shadow} opacity={light.occlusionOpacity}/>
          <rect x="22" y="24" width={w-44} height={h-52} rx="4" fill={`url(#${id}-screen-fill)`}/>
          <path d={`M22 42 H${w-22}`} stroke={material.front} strokeWidth="2"/>
          {[31,43,55].map(cx=><circle key={cx} cx={cx} cy="33" r="2.5" fill={material.front}/>)}
          <rect x="33" y="53" width="41" height="52" rx="5" fill={material.rim}/>
          <rect x="40" y="62" width="27" height="17" rx="2" fill={material.front}/>
          <path d={`M86 61 H${w-36} M86 76 H${w-46} M86 91 H${w-36} M40 91 H65`} stroke={material.inset} strokeWidth="5"/>
          <g data-testid={`${id}-screen-sweep`} opacity={activity.sendIntensity ?? 0} clipPath={`url(#${id}-screen-clip)`}>
            <path d={`M${-25+(w+65)*(activity.sendSweep ?? 0)} 24 L${5+(w+65)*(activity.sendSweep ?? 0)} 24 L${-20+(w+65)*(activity.sendSweep ?? 0)} ${h-28} L${-50+(w+65)*(activity.sendSweep ?? 0)} ${h-28}Z`} fill="#FFFFFF" fillOpacity="0.7"/>
          </g>
          <path d={`M${w/2} ${h+1} V${h+21} M${w/2-27} ${h+22} H${w/2+29}`} stroke={material.side} strokeWidth="10"/>
          <path d={`M${w/2-25} ${h+20} H${w/2+26}`} stroke={material.rim} strokeWidth="3"/>
        </g>}
        {!silhouette && role==='verifier' && <g>
          <path d={`M${w/2-22} -22 L${w/2} -29 L${w/2+22} -22 V-8 Q${w/2} 11 ${w/2-22} -4Z`} fill={material.front} stroke={material.rim} strokeWidth="2"/>
          <rect x="9" y="49" width={w-18} height={h-63} rx="12" fill={material.inset}/>
          <path data-depth="occlusion" d={`M9 49 H${w-9} V56 H16 V${h-14} H9Z`} fill={light.shadow} opacity={light.occlusionOpacity}/>
          <path d={`M15 52 H${w-15}`} stroke={material.rim} strokeOpacity="0.45" strokeWidth="2"/>
          <IsoBlock x={w-6} y={62} width={22} height={36} accent={accent} material={material} depth={0.35} cast={false}/>
          <rect x={w-1} y="70" width="13" height="18" rx="3" fill={material.inset}/>
          <g data-testid={`${id}-processor`} transform={`translate(${w/2+state.detailTravel*6} 115)`}>
            <rect x={-48+state.engagement*12} y="-9" width="34" height="18" rx="3" fill={material.front}/>
            <rect x={14-state.engagement*12} y="-9" width="34" height="18" rx="3" fill={material.front}/>
            <path d="M-31 -6 H-6 M6 6 H31" stroke={material.rim} strokeWidth="2"/>
            {processing>0 && <rect x={-52+104*state.detailTravel} y="-7" width="12" height="14" rx="2" fill={material.lit} opacity={0.4+0.6*processing}/>}
          </g>
          <rect x="35" y="184" width={(w-70)*processing} height="6" rx="3" fill={material.lit}/>
          {glow && <rect data-light="glow" x="12" y="50" width={w-24} height={h-65} rx="10" fill={material.lit} opacity={light.activeOpacity*processing}/>}
          {ports.filter(p=>p.direction==='in').map(port=><rect key={port.id} x="-7" y={port.y-17} width="23" height="34" rx="5" fill={material.inset} stroke={material.front} strokeWidth="3"/>)}
        </g>}
        {ports.filter(port=>port.receive && port.receive.intensity>0).map(port=><rect key={`pulse-${port.id}`} data-testid={`${id}-${port.id}-inward`} x={port.x+12+(w*0.52)*port.receive!.travel} y={port.y-5} width="16" height="10" rx="4" fill={material.lit} opacity={port.receive!.intensity}/>)}
        {children}
      </g>
      {ports.map(port=>{
        const outcome=port.outcome ?? (state.phase==='rejected' && port.direction==='in'?'rejected':'pending');
        return <Port key={port.id} {...port} outcome={outcome} reaction={port.receive?.port ?? port.reaction} color={outcome==='pending'?material.lit:outcomeColor(outcome)}/>;
      })}
    </g>
    <NodeLabel {...titleAnchor} title={label} subtitle={subtitle} accent={accent} owner={id} anchor={labelOwner}/>
  </g>;
};


/** Shared silhouettes: editable layers, stable upper-left light and screen-facing detail. */
const RoleObject:React.FC<{kind:string;width:number;height:number;material:NodeMaterial;accent:string}>=({kind,width:w,height:h,material:m,accent})=>{
  const plate=(offset:number,opacity=1)=><g opacity={opacity}><IsoBlock x={offset} y={-offset/2} width={w} height={h} material={m} accent={accent} depth={0.25} cast={false}/></g>;
  return <g data-silhouette={kind}>
    {kind==='clock'?<g>
      {[26,13,0].map(d=><ellipse key={d} cx={w/2+d} cy={h/2-d/2} rx={w/2} ry={h/2} fill={d?m.side:m.front} stroke={m.rim} strokeWidth="2" fillOpacity={d?0.8:0.95}/>)}
      {Array.from({length:12},(_,i)=><path key={i} d={`M${w/2} 13 v9`} transform={`rotate(${i*30} ${w/2} ${h/2})`} stroke={m.rim} strokeWidth="3"/>)}
      <path d={`M${w/2} ${h*0.24} V${h/2} L${w*0.72} ${h*0.42}`} fill="none" stroke="white" strokeWidth="7" strokeLinecap="round"/>
    </g>:<>
      {(kind==='shield'||kind==='hotel')&&<>{plate(28,0.45)}{plate(14,0.65)}</>}
      {plate(0)}
      {kind==='shield'?<g><path d={`M${w*0.5} 30 L${w*0.8} 55 V${h*0.5} Q${w*0.8} ${h*0.7} ${w*0.5} ${h*0.82} Q${w*0.2} ${h*0.7} ${w*0.2} ${h*0.5} V55Z`} fill={m.inset} stroke={m.rim} strokeWidth="5"/><circle cx={w*0.55} cy={h*0.39} r="14" fill="none" stroke={m.lit} strokeWidth="7"/><path d={`M${w*0.5} ${h*0.44} l-30 32 m12 -13 l10 10`} stroke={m.lit} strokeWidth="7"/><text x={w/2} y={h-12} fill="white" textAnchor="middle" fontSize="29" fontWeight="800">HMAC</text></g>:kind==='hotel'?<g>
        <rect x={w*0.18} y={h*0.2} width={w*0.64} height={h*0.72} fill={m.inset} stroke={m.rim} strokeWidth="2"/>
        <text x={w/2} y={h*0.16} textAnchor="middle" fill="white" fontWeight="800" fontSize="24">HOTEL</text>
        {[0,1,2].flatMap(row=>[0,1,2].map(col=><rect key={`${row}-${col}`} x={w*0.26+col*w*0.19} y={h*0.28+row*h*0.16} width={w*0.09} height={h*0.09} fill="#FFE4A5"/>))}
        <rect x={w*0.42} y={h*0.75} width={w*0.18} height={h*0.17} fill={m.lit}/>
      </g>:kind==='reservation'?<g>
        <rect x="13" y="15" width={w-26} height={h-30} rx="7" fill={m.inset}/>
        <text x={w/2} y="39" textAnchor="middle" fill="white" fontSize="19" fontWeight="700">RESERVATION</text>
        <path d={`M30 63 v35 m0 -18 H${w-30} v18 M36 65 h35 v14 h-35 M${w-30} 80 V66 H80`} fill="none" stroke={m.lit} strokeWidth="5"/>
        <rect x="29" y={h-45} width={w-58} height="21" rx="4" fill={m.front}/><text x={w/2} y={h-29} textAnchor="middle" fontSize="15" fill="white">ROOM · 2 NIGHTS</text>
      </g>:<g><path d={`M20 20 H${w-20} M20 31 H${w-20}`} stroke={m.inset} strokeWidth="5"/>{[0,1,2].map(i=><circle key={i} cx={w-23-i*17} cy={h-23} r="4" fill={m.lit}/>)}<path d={`M${w/2} 0 V-28 m-12 0 a12 12 0 0 1 24 0`} fill="none" stroke={m.rim} strokeWidth="5"/></g>}
    </>}
  </g>;
};

export const EdgeLabel:React.FC<{route:readonly Point[];label:EdgeLabelSpec;id?:string}> = ({route,label,id})=>{
  const point=edgeLabelPoint(route,label);
  return <text data-edge-label={id} x={point.x} y={point.y} textAnchor="middle" fill={C.muted} fontSize={diagramRules.labelSize} fontWeight="600" paintOrder="stroke" stroke={C.bg} strokeWidth="7" strokeLinejoin="round">{label.text}</text>;
};
export const Connector:React.FC<{id:string;points:readonly Point[];reveal?:number;outcome?:Outcome;quiet?:boolean;dashed?:boolean;activeProgress?:number;activeOutcome?:Outcome;label?:EdgeLabelSpec;blocked?:boolean}> = ({id,points,reveal=1,outcome='pending',quiet=false,dashed=false,activeProgress,activeOutcome='pending',label,blocked=false}) => {
  const length=routeLength(points);
  const visible=blocked?routeSegment(points,0,Math.max(0,(length-16)/length)):points;
  return <g data-route={id}>
  <path
  data-testid={id} d={pathData(visible)} fill="none" stroke={outcomeColor(outcome)} opacity={quiet?diagramRules.idleOpacity:1} strokeWidth={diagramRules.routeWidth}
  pathLength={dashed?undefined:1} strokeDasharray={dashed?'5 7':'1'} strokeDashoffset={dashed?0:1-reveal}
  markerEnd={reveal>=1 && !blocked?`url(#style2-arrow-${outcome})`:undefined}
  />
  {activeProgress!==undefined && activeProgress>0 && <path data-testid={`${id}-active`} d={pathData(visible)} fill="none" stroke={outcomeColor(activeOutcome)} strokeWidth={diagramRules.activeWidth} pathLength="1" strokeDasharray="1" strokeDashoffset={1-activeProgress} markerEnd={activeProgress>=1 && !blocked?`url(#style2-arrow-${activeOutcome})`:undefined}/>}
  {blocked && <path data-testid={`${id}-terminal`} d={pathData(routeSegment(points,Math.max(0,(length-50)/length),Math.max(0,(length-16)/length)))} fill="none" stroke={C.red} strokeWidth="4" strokeDasharray="4 5"/>}
  {label && <EdgeLabel route={points} label={label} id={id}/>}
</g>;
};

export const PacketTrail:React.FC<{id:string;points:readonly Point[];outcome:Outcome;opacity:number}> = ({id,points,outcome,opacity}) => <path data-testid={`${id}-trail`} d={pathData(points)} fill="none" stroke={outcomeColor(outcome)} strokeWidth="7" strokeLinecap="round" opacity={opacity*0.35}/>;

/** A bounded leading segment follows the same polyline as its packet. */
export const RoutePulse:React.FC<{id:string;points:readonly Point[];progress:number;moving:boolean;outcome:Outcome}> = ({id,points,progress,moving,outcome}) => {
  const length=routeLength(points);
  const pulse=routeSegment(points,progress+light.routeLead/length,progress+(light.routeLead+light.routePulseLength)/length);
  return moving && progress<1?<path data-testid={`${id}-leading-pulse`} d={pathData(pulse)} fill="none" stroke={outcome==='pending'?C.text:outcomeColor(outcome)} strokeWidth="5" strokeLinecap="round"/>:null;
};

export const OutcomeMark:React.FC<Point & {outcome:Outcome;size?:number}> = ({x,y,outcome,size=11}) => outcome==='pending'?null:<g transform={`translate(${x} ${y}) scale(${size/11})`}>
  {outcome==='rejected'?<path d="M-5 -11 H5 L11 -5 V5 L5 11 H-5 L-11 5 V-5Z" fill={C.bg} stroke={C.red}/>:<circle r="11" fill={C.bg} stroke={C.green}/>}
  <path d={outcome==='verified'?'M-5 0 L-1 4 L6 -4':'M-4 -4 L4 4 M4 -4 L-4 4'} fill="none" stroke={outcomeColor(outcome)} strokeWidth="2.5"/>
</g>;
export const packetSize={width:170,height:44} as const;
export const Packet:React.FC<Point & {id:string;outcome:Outcome;origin?:string;label?:string;showOutcomeMark?:boolean}> = ({id,x,y,outcome,origin,label=`Message ${id}`,showOutcomeMark=true}) => <g data-testid={`packet-${id}`} data-message-label={label} data-origin={origin} data-x={x} data-y={y} transform={`translate(${x} ${y})`}>
  <rect x="-85" y="-22" width="170" height="44" rx="9" fill="#EDF7FF" stroke={outcomeColor(outcome)} strokeWidth="3"/>
  <path d="M-74 -8 H-52 V8 H-74Z M-74 -8 L-63 1 L-52 -8" fill="none" stroke="#264C70" strokeWidth="2"/>
  <text x="14" y="7" textAnchor="middle" fill="#173854" fontSize="21" fontWeight="800">{label}</text>
  {showOutcomeMark&&<OutcomeMark x={79} y={-20} outcome={outcome}/>}
</g>;
export const FocusSweep:React.FC<Point & {opacity:number;angle:number;radius?:number;color?:string;clip?:Bounds}> = ({x,y,opacity,angle,radius=220,color=C.neutral,clip}) => {
  const {glow}=useAppearance();const fillId=`focus-${useId().replace(/:/g,'')}`;
  return <g data-testid="comparison-emphasis" opacity={opacity} clipPath={clip?`url(#${fillId}-clip)`:undefined}>
    <defs><radialGradient id={fillId}><stop stopColor={color} stopOpacity="0.23"/><stop offset="1" stopColor={color} stopOpacity="0"/></radialGradient></defs>
    {clip&&<defs><clipPath id={`${fillId}-clip`}><rect {...clip}/></clipPath></defs>}
    {glow && <ellipse data-light="glow" cx={x} cy={y} rx={radius+75} ry={radius} fill={`url(#${fillId})`}/>}
    <path d={`M${x-radius*0.72} ${y-radius*0.59} A${radius} ${radius*0.82} 0 0 1 ${x+radius*0.86} ${y-radius*0.27}`} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" transform={`rotate(${angle} ${x} ${y})`}/>
  </g>;
};
export const OutcomeBadge:React.FC<{x?:number;y?:number;anchor?:Point;offset?:Point;owner?:string;id:string;outcome:Outcome;label:string;detail?:string}> = ({id,x=0,y=0,anchor,offset,owner,outcome,label,detail}) => {
  const p=anchor?offsetPoint(anchor,offset):{x,y};
  const width=textBounds(label,p,27).width+30,top=p.y-30,height=detail?81:46;
  const end={x:Math.max(p.x-width/2,Math.min(p.x+width/2,anchor?.x??p.x)),y:anchor&&anchor.y<top?top:top+height};
  return <g data-testid={id} data-badge-owner={owner} data-anchor-x={anchor?.x} data-anchor-y={anchor?.y}>
    {anchor&&<path data-owner-leader="true" d={`M${anchor.x} ${anchor.y} L${end.x} ${end.y}`} stroke={outcomeColor(outcome)} strokeWidth="2.5" fill="none"/>}
    <rect x={p.x-width/2+4} y={top+5} width={width} height={height} rx="10" fill="#050D19" opacity="0.5"/>
    <rect data-outcome-plate="true" x={p.x-width/2} y={top} width={width} height={height} rx="10" fill="#F0F7FF" stroke={outcomeColor(outcome)} strokeWidth="2.5"/>
    <text x={p.x} y={p.y} textAnchor="middle" fill={mixColor(outcomeColor(outcome),'#102C48',0.58)} fontSize="27" fontWeight="800">{label}</text>
    {detail&&<text x={p.x} y={p.y+33} textAnchor="middle" fill="#1A3C58" fontSize="23">{detail}</text>}
  </g>;
};
export const SystemBoundary:React.FC<Point & {id?:string;width:number;height:number;label:string;opacity?:number;level?:0|1;children?:React.ReactNode}> = ({id,x,y,width,height,label,opacity=1,level=0,children}) => <g data-boundary={id ?? label} data-level={level} opacity={opacity}>
  <rect data-boundary-body="true" x={x} y={y} width={width} height={height} rx={level?18:24} fill={level?'#27364D':'#202B40'} fillOpacity={level?0.45:0.35} stroke={level?'#62758E':'#7588A1'} strokeWidth={level?2:2.5} strokeDasharray={level?'7 8':undefined}/>
  <path d={`M${x+8} ${y+22} V${y+height-22}`} stroke={C.cyan} strokeOpacity={level?0.25:0.45} strokeWidth="3"/>
  <text data-group-title={id ?? label} x={x+24} y={y+42} fill={C.muted} fontSize={level?24:26} fontWeight="700">{label}</text>
  {children}
</g>;

export type SignatureShape = 'diamond'|'bar'|'circle'|'triangle';
export const SignatureMarks:React.FC<Point & {marks:readonly SignatureShape[];color:string;highlightIndex?:number}> = ({x,y,marks,color,highlightIndex}) => <g transform={`translate(${x} ${y})`}>
  {marks.map((mark,i)=><g key={i} transform={`translate(${i*40} 0)`}>
    {i===highlightIndex&&<rect data-difference-mark="true" x="-17" y="-17" width="34" height="34" rx="6" fill={C.text} fillOpacity="0.08" stroke={C.text} strokeWidth="2.5"/>}
    {mark==='diamond'?<path d="M0 -10 L10 0 L0 10 L-10 0Z" fill={color}/>:mark==='bar'?<rect x="-11" y="-8" width="22" height="16" rx="2" fill={color}/>:mark==='triangle'?<path d="M0 -11 L12 10 H-12Z" fill={color}/>:<circle r="10" fill={color}/>}
  </g>)}
</g>;
export type ComparisonRow = {id:string;received:readonly SignatureShape[];expected:readonly SignatureShape[];outcome:Outcome;decision:string;active?:boolean;differenceIndex?:number};
export const ComparisonPanel:React.FC<Point & {opacity:number;title:string;description:readonly string[];rows:readonly ComparisonRow[];layout?:'wide'|'stacked';width?:number}> = ({x,y,opacity,title,description,rows,layout='wide',width=880}) => layout==='stacked'?<g data-testid="comparison-panel" opacity={opacity} transform={`translate(${x} ${y})`}>
  <rect x="8" y="12" width={width} height={335+description.length*44} rx="22" fill="#476E9C" opacity="0.5"/>
  <rect width={width} height={335+description.length*44} rx="22" fill="#E6F2FF" stroke="#8FB6DF" strokeWidth="2"/>
  <text x="32" y="48" fill="#173A59" fontSize="34" fontWeight="800">{title}</text>
  <text x="55" y="104" textAnchor="middle" fill="#466583" fontSize="18">Webhook</text>
  <text x={width*0.25} y="104" textAnchor="middle" fill="#466583" fontSize="32">Received</text>
  <text x={width*0.55} y="104" textAnchor="middle" fill="#466583" fontSize="32">Expected</text>
  {rows.map((row,i)=>{const cy=160+i*100,color=row.outcome==='pending'?'#3D5C7C':mixColor(outcomeColor(row.outcome),'#133652',0.65);return <g key={row.id} data-testid={`compare-${row.id}`} data-active={row.active} opacity={row.active===false?0.62:1}>
    <rect x="20" y={cy-36} width={width-40} height="80" rx="12" fill={row.active?'#CDE5FF':'#F4F9FF'} stroke={row.active?C.amber:'none'} strokeWidth="2"/>
    {row.active&&<rect x="20" y={cy-34} width="5" height="76" rx="2" fill={C.amber}/>}
    <text x="55" y={cy+12} textAnchor="middle" fill={color} fontSize="38" fontWeight="800">{row.id}</text>
    <SignatureMarks x={width*0.25-60} y={cy} marks={row.received} color={color} highlightIndex={row.differenceIndex}/>
    <SignatureMarks x={width*0.55-60} y={cy} marks={row.expected} color={color} highlightIndex={row.differenceIndex}/>
    {row.decision&&<text x={width*0.82} y={cy+12} textAnchor="middle" fill={color} fontSize="34" fontWeight="800">{row.decision}</text>}
  </g>;})}
  {description.map((text,i)=><text key={i} x="32" y={350+i*44} fill={i===description.length-1?C.cyan:C.muted} fontSize="29">{text}</text>)}
</g>:<g data-testid="comparison-panel" opacity={opacity} transform={`translate(${x} ${y})`}>
  <rect width="1760" height={78+rows.length*76} rx="20" fill={C.panel} stroke="#44516B"/>
  <text x="33" y="47" fill={C.text} fontSize="30" fontWeight="700">{title}</text>
  {description.map((text,i)=><text key={i} x="33" y={90+i*40} fill={i===description.length-1?C.cyan:C.muted} fontSize="24">{text}</text>)}
  <path d={`M580 27 V${48+rows.length*76}`} stroke="#44516B"/>
  <text x="672" y="40" fill={C.muted} fontSize="22">Packet</text>
  <text x="920" y="40" textAnchor="middle" fill={C.muted} fontSize="24">Received</text>
  <text x="1220" y="40" textAnchor="middle" fill={C.muted} fontSize="24">Expected</text>
  <text x="1510" y="40" textAnchor="middle" fill={C.muted} fontSize="24">Decision</text>
  {rows.map((row,i)=>{
    const cy=90+i*76; const color=outcomeColor(row.outcome);
    return <g key={row.id} data-testid={`compare-${row.id}`}>
      <rect x="632" y={cy-30} width="1088" height="60" rx="10" fill="#202D42"/>
      <text x="695" y={cy+9} textAnchor="middle" fill={color} fontWeight="800" fontSize="30">{row.id}</text>
      <SignatureMarks x={853} y={cy} marks={row.received} color={color}/>
      <SignatureMarks x={1153} y={cy} marks={row.expected} color={color}/>
      <text x="1510" y={cy+9} textAnchor="middle" fill={color} fontSize="27" fontWeight="800">{row.decision}</text>
    </g>;
  })}
</g>;
