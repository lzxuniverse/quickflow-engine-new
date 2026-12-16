import React,{useId} from 'react';
import {AbsoluteFill,Audio,staticFile} from 'remotion';
import {RaisedCard} from './presentation';
import {MotionGroup,useStageTiming} from './staging';
import {palette as C,sceneDesign,outcomeColor,typography,type Outcome} from './tokens';
import {EngineTypography} from './typography';
import {wrapPrompt} from './presentation';
import {Connector} from '../diagram';

/** A calm opening beat: the episode owns its statement, explanation and cue. */
export const OpeningEmphasis:React.FC<{statement:string;detail:string;at?:number;icon?:React.ReactNode}>=({statement,detail,at,icon})=><MotionGroup at={at}>
 <g data-layout="opening-emphasis">
  {icon&&<g transform="translate(905 340)">{icon}</g>}
  <text x="960" y="520" textAnchor="middle" fill="white" fontSize="72" fontWeight="800" letterSpacing="-2">{statement}</text>
  {wrapPrompt(detail,1200,32).map((line,i)=><text key={i} x="960" y={600+i*44} textAnchor="middle" fill={C.muted} fontSize="32">{line}</text>)}
 </g>
</MotionGroup>;

export type EvidenceCard={title:string;lines:readonly string[];accent?:string};
/** Comparison/evidence cards keep reading order; links enter after their panels settle. */
export const EvidenceLayout:React.FC<{cards:readonly EvidenceCard[];activeIndex:number;at?:number}>=({cards,activeIndex,at})=>{
 const {frame,origin,fps}=useStageTiming(),count=Math.max(1,cards.length),gap=56,width=(1776-gap*(count-1))/count;
 return <g data-layout="evidence-grid">
  {cards.map((c,i)=><RaisedCard key={i} x={72+i*(width+gap)} y={350} width={width} title={c.title} lines={c.lines} accent={c.accent??C.cyan} active={i===activeIndex} enterAt={at} order={i}/>)}
  {cards.slice(1).map((_,i)=>frame>=(at??origin)+Math.round((.6+(i+1)*.12)*fps)?<Connector key={i} id={`evidence-link-${i}`} points={[{x:72+i*(width+gap)+width,y:480},{x:72+(i+1)*(width+gap),y:480}]}/>:null)}
 </g>;
};

export type ResultItem={title:string;detail:string;state?:{label:string;outcome:Outcome}};
/** Original technical takeaway cards, not promotional metrics or invented outcomes. */
export const ResultCard:React.FC<ResultItem & {x:number;y:number;width:number;order?:number;at?:number}>=({title,detail,state,x,y,width,order,at})=>{
 const id=`result-${useId().replace(/:/g,'')}`;
 const titles=wrapPrompt(title,width-64,48),details=wrapPrompt(detail,width-64,27);
 const detailY=Math.max(205,117+(titles.length-1)*54+64),stateY=detailY+details.length*34+22;
 const height=Math.max(330,stateY+(state?60:0));
 return <MotionGroup at={at} order={order}><g data-card-material="dark-glass" data-result-card="true">
  <defs><linearGradient id={id}><stop stopColor={sceneDesign.titleFrom}/><stop offset="1" stopColor={sceneDesign.titleTo}/></linearGradient></defs>
  <rect x={x} y={y} width={width} height={height} rx="22" fill="#0B1321" stroke={sceneDesign.edge} strokeWidth="1.5"/>
  <text x={x+32} y={y+47} fill={C.cyan} fontSize="24">{String((order??0)+1).padStart(2,'0')}</text>
  {titles.map((line,i)=><text key={i} x={x+32} y={y+117+i*54} fill={`url(#${id})`} fontSize="48" fontWeight="800">{line}</text>)}
  {details.map((line,i)=><text key={i} x={x+32} y={y+detailY+i*34} fill={C.muted} fontSize="27">{line}</text>)}
  {state&&<g data-result-state={state.outcome}><rect x={x+32} y={y+stateY} width={width-64} height="38" rx="19" fill="none" stroke={outcomeColor(state.outcome)} strokeOpacity=".65"/><text x={x+width/2} y={y+stateY+26} textAnchor="middle" fill={outcomeColor(state.outcome)} fontSize="23">{state.label}</text></g>}
 </g></MotionGroup>;
};
export const TakeawayLayout:React.FC<{items:readonly ResultItem[];at?:number}>=({items,at})=>{
 const gap=56,width=(1776-gap*(Math.max(1,items.length)-1))/Math.max(1,items.length);
 return <g data-layout="takeaways">{items.map((item,i)=><ResultCard key={i} {...item} x={72+i*(width+gap)} y={370} width={width} order={i} at={at}/>)}</g>;
};

/** Standard ~10s closing outro scene: Thanks for Watching + Like/Subscribe/Share CTA. */
export const OutroThanks:React.FC<{headline?:string;cta?:string;closingLine?:string;at?:number}>=({
 headline='THANKS FOR WATCHING',
 cta='LIKE • SUBSCRIBE • SHARE',
 closingLine='SEE YOU IN THE NEXT QUICKFLOW',
 at,
})=>{
 const key=useId().replace(/:/g,''),grad=`outro-grad-${key}`,glow=`outro-glow-${key}`;
 return <MotionGroup at={at}>
  <g data-layout="outro-thanks">
   <defs>
    <linearGradient id={grad} x1="0" y1="0" x2="1" y2="0">
     <stop offset="0%" stopColor={sceneDesign.titleFrom}/>
     <stop offset="50%" stopColor={sceneDesign.titleMid}/>
     <stop offset="100%" stopColor={sceneDesign.titleTo}/>
    </linearGradient>
    <filter id={glow} x="-20%" y="-40%" width="140%" height="180%">
     <feGaussianBlur stdDeviation="7" result="blur"/>
     <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
   </defs>
   <text x="960" y="395" textAnchor="middle" fill={`url(#${grad})`} stroke={`url(#${grad})`} strokeWidth="2.8" strokeLinejoin="round" paintOrder="stroke fill" fontSize="92" fontWeight="700" letterSpacing="2" style={{textTransform:'uppercase'}}>{headline}</text>
   <g filter={`url(#${glow})`}>
    <rect x="400" y="450" width="1120" height="114" rx="57" fill="#0B182E" fillOpacity="0.65" stroke={sceneDesign.titleTo} strokeWidth="4"/>
   </g>
   <text x="960" y="530" textAnchor="middle" fill={`url(#${grad})`} stroke={`url(#${grad})`} strokeWidth="2.2" strokeLinejoin="round" paintOrder="stroke fill" fontSize="66" fontWeight="700" letterSpacing="3" style={{textTransform:'uppercase'}}>{cta}</text>
   <text x="960" y="645" textAnchor="middle" fill={`url(#${grad})`} stroke={`url(#${grad})`} strokeWidth="1.6" strokeLinejoin="round" paintOrder="stroke fill" fontSize="48" fontWeight="700" letterSpacing="2" style={{textTransform:'uppercase'}}>{closingLine}</text>
  </g>
 </MotionGroup>;
};

/** Standalone previewable ~10s OutroThanks composition with voiceover. */
export const OutroThanksComposition:React.FC=()=><AbsoluteFill style={{background:C.bg,fontFamily:typography.family}}>
 <svg data-testid="outro-thanks-scene" viewBox="0 0 1920 1080" width="1920" height="1080" style={{fontFamily:typography.family}}>
  <EngineTypography/>
  <OutroThanks/>
 </svg>
 <Audio src={staticFile('audio/engine/outro-thanks.mp3')} volume={1}/>
</AbsoluteFill>;
