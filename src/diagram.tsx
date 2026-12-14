import React,{useId} from 'react';
import {palette as C, iso, outcomeColor, typography, light, mixColor, materialAt, diagramRules, baseMaterial, visualDefaults, type NodeMaterial, type NodeRole, type Outcome, type Point} from './style2/tokens';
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
/** Plain screen-facing names; enclosures belong to packets and states. */
export const NodeLabel:React.FC<Point & {title:string;subtitle?:string;accent:string;compact?:boolean;owner?:string;anchor?:Point}> = ({x,y,title,subtitle,owner}) => <g data-label-owner={owner} data-label-style="plain">
 <text x={x} y={y} textAnchor="middle" fill="#F2F6FC" fontSize={typography.node} fontWeight="600">{title}</text>
 {subtitle&&<text x={x} y={y+31} textAnchor="middle" fill="#C2D0E1" fontSize="25">{subtitle}</text>}
</g>;
export type NodePort = RoutePort & {reaction?:number;receive?:ReceiveCue;outcome?:Outcome;stopSymbol?:boolean};
export const Port:React.FC<Point & {color:string;id?:string;direction?:'in'|'out';reaction?:number;outcome?:Outcome;stopSymbol?:boolean}> = ({x,y,color,id,direction,reaction=0,outcome='pending',stopSymbol=true}) => <g data-port={id} data-direction={direction} data-x={x} data-y={y} data-reaction={reaction}>
  <circle cx={x} cy={y} r="8" fill={C.bg} stroke={color} strokeWidth="2"/><circle cx={x} cy={y} r={3+3*reaction} fill={color}/>
  {reaction>0 && <circle cx={x} cy={y} r={9+12*(1-reaction)} fill={color} fillOpacity={reaction*0.25} stroke={color} strokeWidth="2" opacity={reaction}/>}
  {outcome==='rejected' && <g data-testid={`${id}-stop`}><path d={`M${x-16} ${y-17} V${y+17}`} stroke={C.red} strokeWidth="6" strokeLinecap="round"/>{stopSymbol&&<OutcomeMark x={x-16} y={y+42} outcome="rejected" size={13}/>}</g>}
</g>;
export type NodeActivity = {sendSweep?:number;sendIntensity?:number};
export type NodeProps = Point & {
 id:string;role:NodeRole;width:number;height:number;accent:string;
 label:string;subtitle?:string;labelPosition?:Point;labelOffset?:Point;ports:readonly NodePort[];
 silhouette?:'reservation'|'source'|'shield'|'clock'|'hotel';
 treatment?:'hero'|'compact';labelSide?:'above'|'below';attention?:number;
 opacity?:number;assembly?:number;activity?:NodeActivity;state?:ActivityVisual;material?:NodeMaterial;
 /** Episode artwork in a normalized 200 x 220 view; the engine owns transform and emphasis. */
 artwork?:React.ReactNode;children?:React.ReactNode;
};
/** New nodes are compact unless the episode explicitly chooses hero depth. */
export const IsoNode:React.FC<NodeProps> = ({id,role,x,y,width:w,height:h,accent,label,subtitle,labelPosition,labelOffset,ports,silhouette,treatment=visualDefaults.nodeTreatment,labelSide='below',attention=treatment==='hero'?1:0.35,opacity=1,assembly=1,activity={},state=activityAt(0,{}),material:identityMaterial=baseMaterial,artwork,children}) => {
 const focus=Math.max(0,Math.min(1,Math.max(attention,state.focus,state.receive.intensity)));
 const material=materialAt(identityMaterial,focus),hero=treatment==='hero';
 const anchor=labelPosition??nodeLabelAnchor({x,y,width:w,height:h,treatment,labelSide},labelOffset);
 const depth=hero?0.65:diagramRules.compactDepth;
 return <g data-testid={id} data-role={role} data-treatment={treatment} data-state={state.phase} data-attention={attention} opacity={opacity}>
  <g transform={`translate(${x} ${y})`}>
   <g data-testid={`${id}-artwork`} data-processing={state.processing} opacity={0.42+0.58*focus} transform={`translate(0 ${(hero?12:5)*(1-assembly)})`}>
    {artwork?<g data-node-artwork="custom" transform={`scale(${w/200} ${h/220})`}>{artwork}</g>:silhouette?<RoleObject kind={silhouette} width={w} height={h} material={material} accent={accent} depth={depth}/>:<g>
     <IsoBlock x={0} y={0} width={w} height={h} material={material} accent={accent} depth={depth}/>
     {role==='client'?<g><rect x="12" y="12" width={w-24} height={h-28} rx="5" fill={material.inset}/><path d={`M24 30 H${w-24} M24 46 H${w-34}`} stroke={material.lit} strokeWidth="4"/></g>:role==='server'?<path d={`M18 22 H${w-18} M18 45 H${w-18} M18 68 H${w-18}`} stroke={material.inset} strokeWidth="7"/>:<path d={`M${w/2} 16 L${w/2+23} 31 V55 L${w/2} 71 L${w/2-23} 55 V31Z`} fill={material.inset} stroke={material.rim} strokeWidth="2"/>}
    </g>}
    {state.processing>0&&<path d={`M14 12 H${w-14}`} stroke={material.rim} strokeWidth="3" opacity={state.processing*.7}/>}
    {(activity.sendIntensity??0)>0&&<path d={`M18 ${18+(h-36)*(activity.sendSweep??0)} H${w-18}`} stroke={material.lit} strokeWidth="3" opacity={activity.sendIntensity}/>}
    {ports.filter(p=>p.receive&&p.receive.intensity>0).map(p=><rect key={p.id} data-testid={`${id}-${p.id}-inward`} x={p.x+10+w*.5*p.receive!.travel} y={p.y-4} width="13" height="8" rx="3" fill={material.rim} opacity={p.receive!.intensity}/>)}
    {children}
   </g>
   {ports.map(p=>{const outcome=p.outcome??(state.phase==='rejected'&&p.direction==='in'?'rejected':'pending');return <Port key={p.id} {...p} reaction={p.receive?.port??p.reaction} outcome={outcome} color={outcome==='pending'?material.lit:outcomeColor(outcome)}/>;})}
  </g>
  <NodeLabel {...anchor} title={label} subtitle={subtitle} accent={accent} owner={id}/>
 </g>;
};
/** Shared silhouettes: editable layers, stable upper-left light and screen-facing detail. */
const RoleObject:React.FC<{kind:string;width:number;height:number;material:NodeMaterial;accent:string;depth:number}>=({kind,width:w,height:h,material:m,accent,depth})=>{
  const plate=(offset:number,opacity=1)=><g opacity={opacity}><IsoBlock x={offset} y={-offset/2} width={w} height={h} material={m} accent={accent} depth={depth} cast={false}/></g>;
  return <g data-silhouette={kind}>
    {kind==='clock'?<g>
      {[26,13,0].map(d=><ellipse key={d} cx={w/2+d} cy={h/2-d/2} rx={w/2} ry={h/2} fill={d?m.side:m.front} stroke={m.rim} strokeWidth="2" fillOpacity={d?0.8:0.95}/>)}
      {Array.from({length:12},(_,i)=><path key={i} d={`M${w/2} 13 v9`} transform={`rotate(${i*30} ${w/2} ${h/2})`} stroke={m.rim} strokeWidth="3"/>)}
      <path d={`M${w/2} ${h*0.24} V${h/2} L${w*0.72} ${h*0.42}`} fill="none" stroke="white" strokeWidth="7" strokeLinecap="round"/>
    </g>:<>
      {depth>0.3&&(kind==='shield'||kind==='hotel')&&<>{plate(28,0.45)}{plate(14,0.65)}</>}
      {plate(0)}
      {kind==='shield'?<g><path d={`M${w*0.5} 30 L${w*0.8} 55 V${h*0.5} Q${w*0.8} ${h*0.7} ${w*0.5} ${h*0.82} Q${w*0.2} ${h*0.7} ${w*0.2} ${h*0.5} V55Z`} fill={m.inset} stroke={m.rim} strokeWidth="5"/><circle cx={w*0.55} cy={h*0.39} r="14" fill="none" stroke={m.lit} strokeWidth="7"/><path d={`M${w*0.5} ${h*0.44} l-30 32 m12 -13 l10 10`} stroke={m.lit} strokeWidth="7"/><text x={w/2} y={h-12} fill="white" textAnchor="middle" fontSize="29" fontWeight="800"> </text></g>:kind==='hotel'?<g>
        <rect x={w*0.18} y={h*0.2} width={w*0.64} height={h*0.72} fill={m.inset} stroke={m.rim} strokeWidth="2"/>
        <text x={w/2} y={h*0.16} textAnchor="middle" fill="white" fontWeight="800" fontSize="24"> </text>
        {[0,1,2].flatMap(row=>[0,1,2].map(col=><rect key={`${row}-${col}`} x={w*0.26+col*w*0.19} y={h*0.28+row*h*0.16} width={w*0.09} height={h*0.09} fill="#FFE4A5"/>))}
        <rect x={w*0.42} y={h*0.75} width={w*0.18} height={h*0.17} fill={m.lit}/>
      </g>:kind==='reservation'?<g>
        <rect x="13" y="15" width={w-26} height={h-30} rx="7" fill={m.inset}/>
        <text x={w/2} y="39" textAnchor="middle" fill="white" fontSize="19" fontWeight="700"> </text>
        <path d={`M30 63 v35 m0 -18 H${w-30} v18 M36 65 h35 v14 h-35 M${w-30} 80 V66 H80`} fill="none" stroke={m.lit} strokeWidth="5"/>
        <rect x="29" y={h-45} width={w-58} height="21" rx="4" fill={m.front}/><text x={w/2} y={h-29} textAnchor="middle" fontSize="15" fill="white"> </text>
      </g>:<g><path d={`M20 20 H${w-20} M20 31 H${w-20}`} stroke={m.inset} strokeWidth="5"/>{[0,1,2].map(i=><circle key={i} cx={w-23-i*17} cy={h-23} r="4" fill={m.lit}/>)}<path d={`M${w/2} 0 V-28 m-12 0 a12 12 0 0 1 24 0`} fill="none" stroke={m.rim} strokeWidth="5"/></g>}
    </>}
  </g>;
};
export const EdgeLabel:React.FC<{route:readonly Point[];label:EdgeLabelSpec;id?:string}> = ({route,label,id})=>{
  const point=edgeLabelPoint(route,label);
  return <text data-edge-label={id} x={point.x} y={point.y} textAnchor="middle" fill={C.muted} fontSize={diagramRules.labelSize} fontWeight="600" paintOrder="stroke" stroke={C.bg} strokeWidth="7" strokeLinejoin="round">{label.text}</text>;
};
export const Connector:React.FC<{id:string;points:readonly Point[];reveal?:number;outcome?:Outcome;quiet?:boolean;dashed?:boolean;activeProgress?:number;activeOutcome?:Outcome;label?:EdgeLabelSpec;blocked?:boolean}> = ({id,points,reveal=1,outcome='pending',quiet=true,dashed=false,activeProgress=0,activeOutcome='pending',label,blocked=false}) => {
 const marker=`route-arrow-${useId().replace(/:/g,'')}`;
 const visible=routeSegment(points,0,Math.max(0,Math.min(1,reveal)));
 const arrow=routeSegment(visible,0,Math.max(0,(routeLength(visible)-13)/Math.max(1,routeLength(visible))));
 const color=outcome==='pending'?visualDefaults.idleRoute:outcomeColor(outcome);
 return <g data-route={id}>
  <defs><marker id={marker} markerWidth="12" markerHeight="12" viewBox="0 0 12 12" refX="11" refY="6" orient="auto" markerUnits="userSpaceOnUse"><path d="M1 2 L10 6 L1 10" fill="none" stroke={outcome==='pending'?visualDefaults.routeArrow:color} strokeWidth="2"/></marker></defs>
  <path data-testid={id} d={pathData(visible)} fill="none" stroke={color} strokeWidth={diagramRules.routeWidth} opacity={quiet?diagramRules.idleOpacity:1} strokeDasharray={dashed?'5 7':undefined}/>
  <path d={pathData(arrow)} fill="none" stroke="transparent" strokeWidth="1" markerEnd={!blocked&&reveal>=1?`url(#${marker})`:undefined}/>
  {activeProgress>0&&<path data-testid={`${id}-active`} d={pathData(visible)} fill="none" stroke={activeOutcome==='rejected'?C.red:visualDefaults.activeRoute} strokeOpacity=".7" strokeWidth={diagramRules.activeWidth} pathLength="1" strokeDasharray="1" strokeDashoffset={1-Math.min(1,activeProgress)}/>}
  {label&&<EdgeLabel route={points} label={label} id={id}/>}
 </g>;
};
export const PacketTrail:React.FC<{id:string;points:readonly Point[];outcome:Outcome;opacity:number}> = ({id,points,outcome,opacity}) => <path data-testid={`${id}-trail`} d={pathData(points)} fill="none" stroke={outcomeColor(outcome)} strokeWidth="7" strokeLinecap="round" opacity={opacity*0.35}/>;
/** A bounded leading segment follows the same polyline as its packet. */
export const RoutePulse:React.FC<{id:string;points:readonly Point[];progress:number;moving:boolean;outcome:Outcome}> = ({id,points,progress,moving}) => {
 const length=routeLength(points);
 if(!moving||progress>=1||length<=0)return null;
 return <path data-testid={`${id}-leading-pulse`} d={pathData(routeSegment(points,Math.min(1,progress+light.routeLead/length),Math.min(1,progress+(light.routeLead+light.routePulseLength)/length)))} fill="none" stroke={visualDefaults.packetLead} strokeWidth="4" strokeLinecap="round"/>;
};
export const OutcomeMark:React.FC<Point & {outcome:Outcome;size?:number}> = ({x,y,outcome,size=11}) => outcome==='pending'?null:<g transform={`translate(${x} ${y}) scale(${size/11})`}>
  {outcome==='rejected'?<path d="M-5 -11 H5 L11 -5 V5 L5 11 H-5 L-11 5 V-5Z" fill={C.bg} stroke={C.red}/>:<circle r="11" fill={C.bg} stroke={C.green}/>}
  <path d={outcome==='verified'?'M-5 0 L-1 4 L6 -4':'M-4 -4 L4 4 M4 -4 L-4 4'} fill="none" stroke={outcomeColor(outcome)} strokeWidth="2.5"/>
</g>;
export const packetSize={width:44,height:64} as const;
export const Packet:React.FC<Point & {id:string;outcome:Outcome;origin?:string;label?:string;showOutcomeMark?:boolean}>=({id,x,y,outcome,origin,label=`Message ${id}`,showOutcomeMark=false})=><g data-testid={`packet-${id}`} data-message-label={label} data-origin={origin} data-x={x} data-y={y} transform={`translate(${x} ${y})`}>
 <title>{label}</title>
 <rect x="-22" y="-16" width="44" height="32" rx="5" fill="#244358" stroke="#B7D9E5" strokeWidth="2"/>
 <path d="M-20 -13 L0 3 L20 -13 M-20 13 L-7 1 M20 13 L7 1" fill="none" stroke="#D2E9F1" strokeWidth="2"/>
 <rect x={-Math.max(44,textBounds(id,{x:0,y:0},20).width+18)/2} y="22" width={Math.max(44,textBounds(id,{x:0,y:0},20).width+18)} height="26" rx="9" fill="#1B3044" stroke="#718CA3" strokeWidth="1"/>
 <text x="0" y="41" textAnchor="middle" fill="white" fontSize="20" fontWeight="700">{id}</text>
 {showOutcomeMark&&<OutcomeMark x={28} y={-18} outcome={outcome}/>}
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

  return <g data-testid={id} data-badge-owner={owner} data-anchor-x={anchor?.x} data-anchor-y={anchor?.y}>
    <rect x={p.x-width/2+4} y={top+5} width={width} height={height} rx="10" fill="#050D19" opacity="0.5"/>
    <rect data-outcome-plate="true" x={p.x-width/2} y={top} width={width} height={height} rx="10" fill={visualDefaults.badge} stroke={outcomeColor(outcome)} strokeWidth="2.5"/>
    <text x={p.x} y={p.y} textAnchor="middle" fill={C.text} fontSize="27" fontWeight="800">{label}</text>
    {detail&&<text x={p.x} y={p.y+33} textAnchor="middle" fill={C.muted} fontSize="23">{detail}</text>}
  </g>;
};
export const SystemBoundary:React.FC<Point & {id?:string;width:number;height:number;label:string;opacity?:number;level?:0|1;children?:React.ReactNode}> = ({id,x,y,width,height,label,opacity=1,level=0,children}) => <g data-boundary={id??label} data-level={level} opacity={opacity}>
 <rect data-boundary-body="true" x={x} y={y} width={width} height={height} rx={level?18:24} fill={visualDefaults.boundaryFill} fillOpacity=".08" stroke={visualDefaults.boundaryStroke} strokeOpacity=".6" strokeWidth={visualDefaults.boundaryWidth} strokeDasharray={level?'7 8':undefined}/>
 <text data-group-title={id??label} x={x+24} y={y+42} fill="#A7B7CA" fontSize="24" fontWeight="500">{label}</text>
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
export const ComparisonPanel:React.FC<Point & {opacity:number;title:string;description:readonly string[];rows:readonly ComparisonRow[];layout?:'wide'|'stacked';width?:number;identityHeading?:string}> = ({x,y,opacity,title,description,rows,layout='stacked',width=860,identityHeading='Message'}) => {
 const colors={diamond:C.cyan,bar:C.violet,circle:C.amber,triangle:C.pink};
 return layout==='stacked'?<g data-testid="comparison-panel" opacity={opacity} transform={`translate(${x} ${y})`}>
  <rect x="12" y="16" width={width} height={140+rows.length*100+description.length*40} rx="22" fill={C.violet} fillOpacity=".13"/>
  <rect width={width} height={140+rows.length*100+description.length*40} rx="22" fill="#23354A" fillOpacity=".8" stroke="#8CA9CE" strokeWidth="2"/>
  <text x="30" y="48" fill="white" fontSize="34" fontWeight="800">{title}</text>
  <text x="56" y="100" textAnchor="middle" fill={C.muted} fontSize="18">{identityHeading}</text>
  <text x={width*.25} y="100" textAnchor="middle" fill={C.muted} fontSize="29">Received</text>
  <text x={width*.55} y="100" textAnchor="middle" fill={C.muted} fontSize="29">Expected</text>
  {rows.map((row,i)=>{const cy=160+i*100;return <g key={row.id} data-testid={`compare-${row.id}`} data-active={row.active}>
   <rect x="20" y={cy-36} width={width-40} height="80" rx="12" fill={row.active?'#44637B':'#30445C'} fillOpacity={row.active ? 0.65 : 0.35} stroke={row.active?C.amber:'#526880'} strokeOpacity=".65"/>
   <text x="56" y={cy+12} textAnchor="middle" fill={outcomeColor(row.outcome)} fontSize="36" fontWeight="800">{row.id}</text>
   {[row.received,row.expected].map((marks,column)=><g key={column}>{marks.map((mark,j)=><SignatureMarks key={j} x={width*(column===0 ? .25 : .55)-60+j*40} y={cy} marks={[mark]} color={colors[mark]} highlightIndex={j===row.differenceIndex?0:undefined}/>)}</g>)}
   <text x={width*.83} y={cy+10} textAnchor="middle" fill={outcomeColor(row.outcome)} fontSize="30" fontWeight="700">{row.decision}</text>
  </g>;})}
{description.map((line,i)=><text key={i} x="30" y={140+rows.length*100+i*40} fill={C.muted} fontSize="26">{line}</text>)}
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
};
