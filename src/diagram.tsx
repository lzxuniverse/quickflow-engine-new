import {useDiagramActorAccent} from './style2/actor-colors';
import {VisualAnchorRow,type VisualAnchorPlacement} from './style2/VisualAnchorRow';
import type {VisualAnchorContext} from './style2/visualAnchors';
import {BadgeFrame,type BadgeTemplate} from './style2/templates';
import React,{useId} from 'react';
import {palette as C, iso, outcomeColor, typography, light, mixColor, materialAt, diagramRules, baseMaterial, visualDefaults, semanticActorPalette, type ActorCategory, type NodeMaterial, type NodeRole, type Outcome, type Point} from './style2/tokens';
import {resolveSemanticActor,resolveActorCategory} from './style2/actors';
import {pathData,routeLength,routeSegment} from './style2/motion';
import {activityAt,type ActivityVisual,type ReceiveCue} from './style2/activity';
import {SemanticActorArtwork} from './style2/ActorArtwork';
import {useEntrance,useStageTiming} from './style2/staging';
import {artworkPoseAt,packetCaptionAt} from './style2/attachments';
import {useAppearance} from './style2/appearance';
import {IsoPlatform} from './style2/IsoPlatform';
import {edgeLabelPoint,type EdgeLabelSpec,type RoutePort} from './style2/routing';
import {nodeLabelAnchor,nodeArtworkBounds,textBounds,offsetPoint,fitBoundary,type Bounds} from './style2/layout';
/** Include once inside each composition's SVG. All resources are editable. */
const Style2DefsView = () => <defs>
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
const NodeLabelView:React.FC<Point & {title:string;subtitle?:string;accent:string;compact?:boolean;owner?:string;anchor?:Point}> = ({x,y,title,subtitle,owner,anchor}) => {x=anchor?.x??x;y=anchor?.y??y;return <g data-attachment-owner={owner} data-attachment-space="platform" data-label-owner={owner} data-label-style="plain">
 <text x={x} y={y} textAnchor="middle" fill="#F2F6FC" fontSize={typography.node} fontWeight="600">{title}</text>
 {subtitle&&<text x={x} y={y+31} textAnchor="middle" fill="#C2D0E1" fontSize="25">{subtitle}</text>}
</g>;};
export type NodePort = RoutePort & {reaction?:number;receive?:ReceiveCue;outcome?:Outcome;stopSymbol?:boolean};
export const Port:React.FC<Point & {color:string;id?:string;direction?:'in'|'out';reaction?:number;outcome?:Outcome;stopSymbol?:boolean;housing?:boolean}> = ({x,y,color,id,direction,reaction=0,outcome='pending',stopSymbol=true,housing=false}) => <g data-port={id} data-direction={direction} data-x={x} data-y={y} data-reaction={reaction}>
  {housing&&<g data-port-housing="physical"><ellipse cx={x+7} cy={y-3} rx="13" ry="15" fill="#225573" stroke={color} strokeWidth="2"/><ellipse cx={x} cy={y} rx="12" ry="15" fill="#123248" stroke={color} strokeWidth="3"/><ellipse cx={x-2} cy={y-2} rx="8" ry="10" fill={color} fillOpacity=".35"/></g>}
  <circle cx={x} cy={y} r="11" fill={color} opacity=".08"/><circle cx={x} cy={y} r={3+3*reaction} fill={color}/>
  {reaction>0 && <circle cx={x} cy={y} r={9+12*(1-reaction)} fill={color} fillOpacity={reaction*0.25} stroke={color} strokeWidth="2" opacity={reaction}/>}
  {outcome==='rejected' && <g data-testid={`${id}-stop`}><path d={`M${x-16} ${y-17} V${y+17}`} stroke={C.red} strokeWidth="6" strokeLinecap="round"/>{stopSymbol&&<OutcomeMark x={x-16} y={y+42} outcome="rejected" size={13}/>}</g>}
</g>;
export type NodeActivity = {sendSweep?:number;sendIntensity?:number};
export type NodeProps = Point & {
 visualAnchorContext?:VisualAnchorContext;visualAnchorPlacement?:VisualAnchorPlacement;
 id:string;role:NodeRole;actorCategory?:ActorCategory;actorKey?:string;width:number;height:number;accent?:string;
 label:string;subtitle?:string;labelPosition?:Point;labelOffset?:Point;ports:readonly NodePort[];
 silhouette?:'reservation'|'source'|'shield'|'clock'|'hotel';objectTitle?:string;
 treatment?:'hero'|'compact';labelSide?:'above'|'below';attention?:number;
 activeSince?:number;opacity?:number;assembly?:number;activity?:NodeActivity;state?:ActivityVisual;material?:NodeMaterial;
 /** Legacy/context artwork in normalized 200 x 220 view; actorKey selects registered geometry. */
 artwork?:React.ReactNode|((accent:string)=>React.ReactNode);showPorts?:boolean;enterAt?:number;order?:number;children?:React.ReactNode;
};
/** New nodes are compact unless the episode explicitly chooses hero depth. */
export const IsoNode:React.FC<NodeProps> = ({visualAnchorContext,visualAnchorPlacement,id,role,actorCategory,actorKey,x,y,width:w,height:h,accent,label,subtitle,labelPosition,labelOffset,ports,silhouette,objectTitle,treatment=visualDefaults.nodeTreatment,labelSide='below',attention=0,activeSince,opacity=1,assembly=1,activity={},state=activityAt(0,{}),material:identityMaterial=baseMaterial,artwork,showPorts=true,enterAt,order=0,children}) => {
 const entrance=useEntrance(enterAt,order);
 const stage=useStageTiming(),appearance=useAppearance();
 const semantic=resolveSemanticActor({actor:actorKey??silhouette??id});
 const useSemantic=Boolean(actorKey)||!artwork;
 const category=useSemantic&&semantic.functionalActor?semantic.category:resolveActorCategory({category:actorCategory,actor:actorKey??silhouette??id,role});
 const rosterAccent=useDiagramActorAccent(id);
 if(rosterAccent&&!useSemantic&&artwork&&typeof artwork!=='function')throw Error('Color-managed custom artwork must use an accent render function or a semantic actorKey');
 const actorAccent=rosterAccent??(category!=='unknown'?semanticActorPalette[category]:(accent||semanticActorPalette.fallback));
 const focus=Math.max(0,Math.min(1,Math.max(attention,state.focus,state.receive.intensity)));
 const inputReceives=ports.filter(p=>p.direction==='in'&&p.receive&&p.receive.intensity>0&&(!p.receive.portId||p.receive.portId===p.id));
 const unbound=inputReceives.filter(p=>!p.receive!.portId);
 // Legacy ambiguous cues keep a platform flash; never guess or broadcast a localized streak.
 const localized=inputReceives.filter(p=>p.receive!.portId||unbound.length===1);
 const receiveFlash=Math.max(state.receive.intensity,...inputReceives.map(p=>p.receive!.intensity));
 const live=artworkPoseAt(w,h,stage.frame,stage.fps,activeSince??(attention>0?stage.origin:undefined),focus,-h*.03+(treatment==='hero'?12:5)*(1-assembly)+entrance.y*.2);
 const material=materialAt(identityMaterial,focus),hero=treatment==='hero';
 const anchor=labelPosition??nodeLabelAnchor({x,y,width:w,height:h,treatment,labelSide},labelOffset);
 const depth=hero?0.65:diagramRules.compactDepth;
 return <g data-testid={id} data-role={role} data-semantic-shape={useSemantic?semantic.shape:undefined} data-actor-diagnostic={useSemantic?semantic.diagnostic:"Legacy custom artwork: supply functional actorKey for centralized resolution"} data-actor-category={category} data-actor-accent={actorAccent} data-treatment={treatment} data-state={state.phase} data-attention={attention} data-active={focus>=.65} opacity={opacity*entrance.opacity*(.38+.62*focus)}>
  <g transform={`translate(${x} ${y})`} style={{filter:focus>0?`drop-shadow(0 0 ${7*focus}px color-mix(in srgb, ${visualDefaults.activeArtworkGlow} ${33*focus}%, transparent))`:undefined}}>
   <IsoPlatform width={w} height={h} accent={visualDefaults.platformAccent} hero={hero} focus={focus} processing={state.processing} receive={receiveFlash} incoming={localized.map(p=>({id:`${id}-${p.id}-inward`,port:p,receive:p.receive!}))}/>
   <g data-testid={`${id}-artwork`} data-processing={state.processing} data-active-artwork={focus>0} data-artwork-glow={live.glow} data-artwork-scale={live.scale} opacity={0.88+0.12*focus} style={appearance.glow&&live.glow>0?{filter:`drop-shadow(0 0 ${5+9*live.glow}px ${visualDefaults.activeArtworkGlow})`}:undefined} transform={live.transform}>
    <g data-node-artwork={useSemantic?"semantic":"custom"} data-actor-artwork-accent={actorAccent} transform={`scale(${w/200} ${h/220})`}>{useSemantic?<SemanticActorArtwork actor={actorKey??silhouette??id} w={w} h={h} accent={actorAccent}/>:typeof artwork==='function'?artwork(actorAccent):artwork}</g>
    {state.processing>0&&<path d={`M14 12 H${w-14}`} stroke={material.rim} strokeWidth="3" opacity={state.processing*.7}/>}
    {(activity.sendIntensity??0)>0&&<path d={`M18 ${18+(h-36)*(activity.sendSweep??0)} H${w-18}`} stroke={material.lit} strokeWidth="3" opacity={activity.sendIntensity}/>}
    {children}
   </g>
   {showPorts&&ports.map(p=>{const outcome=p.outcome??(state.phase==='rejected'&&p.direction==='in'?'rejected':'pending'),receive=localized.find(input=>input.id===p.id)?.receive;return <Port key={p.id} {...p} housing={hero&&p.direction==='in'} reaction={receive?.port??p.reaction} outcome={outcome} color={outcome==='pending'?material.lit:outcomeColor(outcome)}/>;})}
  </g>
  <NodeLabel {...anchor} title={label} subtitle={subtitle} accent={actorAccent} owner={id}/>
  <VisualAnchorRow owner={id} actor={actorKey} anchor={anchor} context={visualAnchorContext} placement={visualAnchorPlacement} frame={stage.frame} active={opacity>0} subtitle={Boolean(subtitle)}/>
 </g>;
};
export const EdgeLabel:React.FC<{route:readonly Point[];label:EdgeLabelSpec;id?:string}> = ({route,label,id})=>{
  const point=edgeLabelPoint(route,label);
  return <text data-edge-label={id} x={point.x} y={point.y} textAnchor="middle" fill={C.muted} fontSize={diagramRules.labelSize} fontWeight="600" paintOrder="stroke" stroke={C.bg} strokeWidth="7" strokeLinejoin="round">{label.text}</text>;
};
export const Connector:React.FC<{id:string;points:readonly Point[];reveal?:number;outcome?:Outcome;quiet?:boolean;dashed?:boolean;activeProgress?:number;activeOutcome?:Outcome;label?:EdgeLabelSpec;blocked?:boolean;showArrow?:boolean;opacity?:number;emphasis?:number}> = ({id,points,reveal=1,outcome='pending',quiet=true,dashed=false,activeProgress=0,activeOutcome='pending',label,blocked=false,showArrow=false,opacity=1,emphasis=quiet?0:1}) => {
 const {glow}=useAppearance();
 const marker=`route-arrow-${useId().replace(/:/g,'')}`;
 const visible=routeSegment(points,0,Math.max(0,Math.min(1,reveal)));
 const arrow=routeSegment(visible,0,Math.max(0,(routeLength(visible)-13)/Math.max(1,routeLength(visible))));
 const color=outcome==='pending'?visualDefaults.idleRoute:outcomeColor(outcome);
 return <g data-route={id} opacity={opacity}>
  <defs><marker id={marker} markerWidth="12" markerHeight="12" viewBox="0 0 12 12" refX="11" refY="6" orient="auto" markerUnits="userSpaceOnUse"><path d="M1 2 L10 6 L1 10" fill="none" stroke={outcome==='pending'?visualDefaults.routeArrow:color} strokeWidth="2"/></marker></defs>
  {glow&&<path data-route-light="conduit" d={pathData(visible)} fill="none" stroke={color} strokeWidth="9" opacity=".09"/>}
  <path data-testid={id} d={pathData(visible)} fill="none" stroke={outcome==='rejected'?C.red:mixColor(color,visualDefaults.activeRoute,emphasis)} strokeWidth={diagramRules.routeWidth+emphasis} opacity={.48+.52*emphasis} strokeDasharray={dashed?'5 7':undefined}/>
  <path d={pathData(arrow)} fill="none" stroke="transparent" strokeWidth="1" markerEnd={showArrow&&!blocked&&reveal>=1?`url(#${marker})`:undefined}/>
  {activeProgress>0&&<path data-testid={`${id}-active`} d={pathData(visible)} fill="none" stroke={activeOutcome==='rejected'?C.red:visualDefaults.activeRoute} strokeOpacity=".7" strokeWidth={diagramRules.activeWidth} pathLength="1" strokeDasharray="1" strokeDashoffset={1-Math.min(1,activeProgress)}/>}
  {visible.length>2&&visible.slice(1,-1).map((p,i)=><circle key={i} data-route-junction="true" cx={p.x} cy={p.y} r="3.5" fill={visualDefaults.activeRoute} opacity=".8"/>)}
  {label&&<EdgeLabel route={points} label={label} id={id}/>}
 </g>;
};
export const PacketTrail:React.FC<{id:string;points:readonly Point[];outcome:Outcome;opacity:number}> = ({id,points,outcome,opacity}) => <path data-testid={`${id}-trail`} d={pathData(points)} fill="none" stroke={outcomeColor(outcome)} strokeWidth="7" strokeLinecap="round" opacity={opacity*0.35}/>;
/** A bounded leading segment follows the same polyline as its packet. */
export const RoutePulse:React.FC<{id:string;points:readonly Point[];progress:number;moving:boolean;outcome:Outcome}> = ({id,points,progress,moving}) => {
 const {glow}=useAppearance();
 const length=routeLength(points);
 if(!moving||progress>=1||length<=0)return null;
 return <path data-testid={`${id}-leading-pulse`} d={pathData(routeSegment(points,Math.min(1,progress+light.routeLead/length),Math.min(1,progress+(light.routeLead+light.routePulseLength)/length)))} fill="none" stroke={visualDefaults.packetLead} strokeWidth="4" strokeLinecap="round" style={glow?{filter:`drop-shadow(0 0 4px ${visualDefaults.packetLead})`}:undefined}/>;
};
export const OutcomeMark:React.FC<Point & {outcome:Outcome;size?:number}> = ({x,y,outcome,size=11}) => outcome==='pending'?null:<g transform={`translate(${x} ${y}) scale(${size/11})`}>
  {outcome==='rejected'?<path d="M-5 -11 H5 L11 -5 V5 L5 11 H-5 L-11 5 V-5Z" fill={C.bg} stroke={C.red}/>:<circle r="11" fill={C.bg} stroke={C.green}/>}
  <path d={outcome==='verified'?'M-5 0 L-1 4 L6 -4':'M-4 -4 L4 4 M4 -4 L-4 4'} fill="none" stroke={outcomeColor(outcome)} strokeWidth="2.5"/>
</g>;
export const packetSize={width:44,height:72} as const;
export const Packet:React.FC<Point & {id:string;outcome:Outcome;origin?:string;label?:string;caption?:string;captionRoutes?:readonly (readonly Point[])[];badgeTemplate?:BadgeTemplate;showOutcomeMark?:boolean;heading?:number;showLabel?:boolean}>=({id,x,y,outcome,origin,heading,caption,captionRoutes,badgeTemplate='bracket',showLabel=true,label=`Message ${id}`,showOutcomeMark=false})=>{
 const captionPose=caption?packetCaptionAt({x,y},caption,heading,captionRoutes):undefined;
 return <g data-testid={`packet-${id}`} data-attachment-owner={`packet-${id}`} data-attachment-space="packet" data-message-label={label} data-origin={origin} data-x={x} data-y={y} transform={`translate(${x} ${y})`}>
 <title>{label}</title>
 {caption&&captionPose&&<text data-packet-caption="true" x={captionPose.x} y={captionPose.y} textAnchor="middle" fontSize="26" fontWeight="700">{caption}</text>}

 <g data-packet-material="glass-data" data-heading={heading} strokeLinejoin="round">
  <path d="M0 -19 L21 -8 L0 4 L-21 -8Z" fill="#A6F1FF" stroke="#D8FAFF" strokeWidth="1.4"/>
  <path d="M-21 -8 L0 4 V21 L-21 9Z" fill="#1682D3" stroke="#72DFFF" strokeWidth="1.4"/>
  <path d="M0 4 L21 -8 V9 L0 21Z" fill="#2451AD" stroke="#72DFFF" strokeWidth="1.4"/>
  <path d="M-10 -8 L0 -13 L10 -8 L0 -2Z" fill="#EEFDFF"/>
  <path d="M-15 1 L-6 6 M-15 6 L-6 11" stroke="#B3F4FF" strokeWidth="1.5" strokeLinecap="round"/>
 </g>
 {showLabel&&<><BadgeFrame x={-Math.max(44,textBounds(id,{x:0,y:0},20).width+(badgeTemplate==='signal'?44:18))/2} y={29} width={Math.max(44,textBounds(id,{x:0,y:0},20).width+(badgeTemplate==='signal'?44:18))} height={26} template={badgeTemplate} accent={outcomeColor(outcome)}/>
 <text x="0" y="42" dominantBaseline="central" textAnchor="middle" fill="white" fontSize="20" fontWeight="700">{id}</text></>}
 {showOutcomeMark&&<OutcomeMark x={28} y={-18} outcome={outcome}/>}
</g>;
};
export const FocusSweep:React.FC<Point & {opacity:number;angle:number;radius?:number;color?:string;clip?:Bounds}> = ({x,y,opacity,angle,radius=220,color=C.neutral,clip}) => {
  const {glow}=useAppearance();const fillId=`focus-${useId().replace(/:/g,'')}`;
  return <g data-testid="comparison-emphasis" opacity={opacity} clipPath={clip?`url(#${fillId}-clip)`:undefined}>
    <defs><radialGradient id={fillId}><stop stopColor={color} stopOpacity="0.23"/><stop offset="1" stopColor={color} stopOpacity="0"/></radialGradient></defs>
    {clip&&<defs><clipPath id={`${fillId}-clip`}><rect {...clip}/></clipPath></defs>}
    {glow && <ellipse data-light="glow" cx={x} cy={y} rx={radius+75} ry={radius} fill={`url(#${fillId})`}/>}
    <path d={`M${x-radius*0.72} ${y-radius*0.59} A${radius} ${radius*0.82} 0 0 1 ${x+radius*0.86} ${y-radius*0.27}`} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" transform={`rotate(${angle} ${x} ${y})`}/>
  </g>;
};
export const OutcomeBadge:React.FC<{x?:number;y?:number;anchor?:Point;offset?:Point;owner?:string;id:string;outcome:Outcome;label:string;detail?:string;template?:BadgeTemplate}> = ({id,x=0,y=0,anchor,offset,owner,outcome,label,detail,template='glass'}) => {
  const p=anchor?offsetPoint(anchor,offset):{x,y};
  const shadowId=`badge-shadow-${useId().replace(/:/g,'')}`;
  const labelW=textBounds(label,p,24).width;
  const detailW=detail?textBounds(detail,p,20).width:0;
  const width=Math.max(labelW,detailW)+48,top=p.y-31,height=detail?84:50,rx=detail?18:25;
  const accent=outcomeColor(outcome);

  return <g data-testid={id} data-attachment-owner={owner} data-attachment-space="anchor" data-badge-owner={owner} data-anchor-x={anchor?.x} data-anchor-y={anchor?.y}>
    <defs><filter id={shadowId} x="-25%" y="-40%" width="150%" height="200%"><feGaussianBlur stdDeviation="5"/></filter></defs>
    <rect x={p.x-width/2} y={top+4} width={width} height={height} rx={rx} fill="#040A14" opacity="0.48" filter={`url(#${shadowId})`}/>
    <BadgeFrame x={p.x-width/2} y={top} width={width} height={height} template={template} accent={accent}/>
    <text x={p.x} y={detail?top+32:top+33} textAnchor="middle" fill={C.text} fontSize="24" fontWeight="600" letterSpacing="0.2">{label}</text>
    {detail&&<text x={p.x} y={top+63} textAnchor="middle" fill={C.muted} fontSize="20" fontWeight="500">{detail}</text>}
  </g>;
};
export const SystemBoundary:React.FC<Point & {id?:string;width:number;height:number;contentBounds?:readonly Bounds[];padding?:number;titleBand?:number;label:string;opacity?:number;level?:0|1;titleTemplate?:BadgeTemplate|'plain';actorKey?:string;visualAnchorContext?:VisualAnchorContext;visualAnchorPlacement?:VisualAnchorPlacement;children?:React.ReactNode}> = ({id,x,y,width,height,contentBounds,padding=32,titleBand=56,label,opacity=1,level=0,titleTemplate='plain',actorKey,visualAnchorContext,visualAnchorPlacement,children}) => {
 const stage=useStageTiming();
 // Fit current owner poses directly; interpolating an already moving fit lags behind its actors.
 if(contentBounds?.length)({x,y,width,height}=fitBoundary(contentBounds,padding,titleBand));
 return <g data-boundary={id??label} data-level={level} opacity={opacity}>
 <rect data-boundary-body="true" x={x} y={y} width={width} height={height} rx={level?18:24} fill={visualDefaults.boundaryFill} fillOpacity=".14" stroke={visualDefaults.boundaryStroke} strokeOpacity=".75" strokeWidth={visualDefaults.boundaryWidth} strokeDasharray={level?'7 8':undefined}/>
 {titleTemplate!=='plain'&&<BadgeFrame x={x+width/2-Math.min(width-24,textBounds(label,{x:0,y:0},24).width+36)/2} y={y+14} width={Math.min(width-24,textBounds(label,{x:0,y:0},24).width+36)} height={40} template={titleTemplate} accent="#70CADA"/>}
 <text data-group-title={id??label} data-attachment-owner={id??label} data-attachment-space="boundary" x={x+width/2} y={y+42} textAnchor="middle" fill="#CBE0FA" fontSize="24" fontWeight="600">{label}</text>
 <VisualAnchorRow owner={id??label} actor={actorKey} anchor={{x:x+width/2,y:y+42}} context={visualAnchorContext} placement={visualAnchorPlacement} frame={stage.frame} active={opacity>0} attachmentSpace="boundary"/>
 {children}
</g>;
};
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

export const Style2Defs=React.memo(Style2DefsView);
export const NodeLabel=React.memo(NodeLabelView);
