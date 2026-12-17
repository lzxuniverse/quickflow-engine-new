import {EngineTypography} from './typography';
import React,{useId} from 'react';
import {CueAudio} from '../audio/CueAudio';
import type {SoundCue,SpeechGap} from '../audio/cue-plan';
import {AbsoluteFill,staticFile} from 'remotion';
import {palette as C,typography,sceneDesign} from './tokens';
import {Style2Appearance,type PreviewOptions} from './appearance';
import {StageTimingProvider,MotionGroup} from './staging';
import {wrapPrompt} from './presentation';
import {Style2Defs} from '../diagram';
import {sceneRegions,type Bounds} from './layout';

export type SceneKind='opening'|'architecture'|'evidence'|'results';
const SceneChrome=React.memo(({kind,scene,heading,message,headingAt}:{kind:SceneKind;scene:string;heading:string;message?:string;headingAt?:number})=>{
 const key=useId().replace(/:/g,''),ambient=`ambient-${key}`,title=`title-${key}`;
 const size=kind==='opening'||kind==='results'?sceneDesign.openingSize:sceneDesign.headlineSize;
 const lines=wrapPrompt(heading,1760,size,true),fontSize=lines.length>1?64:size;
 const titles=wrapPrompt(heading,1760,fontSize,true),firstY=titles.length>1?134:162;
 return <>
  <style>{`
   @font-face{font-family:'Chakra Petch';font-style:normal;font-weight:500;src:url('${staticFile('fonts/chakra-500-latin.woff2')}') format('woff2');unicode-range:U+0000-00FF;}
   @font-face{font-family:'Chakra Petch';font-style:normal;font-weight:500;src:url('${staticFile('fonts/chakra-500-vi.woff2')}') format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+1EA0-1EF9;}
   @font-face{font-family:'Chakra Petch';font-style:normal;font-weight:600;src:url('${staticFile('fonts/chakra-600-latin.woff2')}') format('woff2');unicode-range:U+0000-00FF;}
   @font-face{font-family:'Chakra Petch';font-style:normal;font-weight:600;src:url('${staticFile('fonts/chakra-600-vi.woff2')}') format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+1EA0-1EF9;}
   @font-face{font-family:'Chakra Petch';font-style:normal;font-weight:700;src:url('${staticFile('fonts/chakra-700-latin.woff2')}') format('woff2');unicode-range:U+0000-00FF;}
   @font-face{font-family:'Chakra Petch';font-style:normal;font-weight:700;src:url('${staticFile('fonts/chakra-700-vi.woff2')}') format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+1EA0-1EF9;}
  `}</style>
   <EngineTypography/><Style2Defs/>
   <defs><radialGradient id={ambient}><stop stopColor={sceneDesign.cornerLight} stopOpacity=".38"/><stop offset="1" stopColor={sceneDesign.cornerLight} stopOpacity="0"/></radialGradient><linearGradient id={title} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={sceneDesign.titleFrom}/><stop offset="50%" stopColor={sceneDesign.titleMid}/><stop offset="100%" stopColor={sceneDesign.titleTo}/></linearGradient></defs>
   <ellipse data-scene-ambient="true" cx="100" cy="30" rx="1220" ry="850" fill={`url(#${ambient})`}/>
   <g data-scene-floor="isometric-atmosphere" fill="none" stroke="#1D3B67" strokeWidth="1" opacity=".07">
    {Array.from({length:8},(_,i)=><path key={i} d={`M${-300+i*320} 270 l1400 700 M${500+i*320} 270 l-1400 700`}/>)}
   </g>
   <g data-region="brand"><text x="64" y="55" fill={C.cyan} fontSize="27" fontWeight="700" letterSpacing="2">LZX — QUICKFLOW</text></g>
   <MotionGroup at={headingAt}>
    <g data-region="heading">
     <text data-chapter-label="true" x="1848" y="65" textAnchor="end" fill="#DCEBFF" fontSize="24" fontWeight="600">{scene}</text>
     {titles.map((line,i)=><text key={i} data-heading-line="true" x="72" y={firstY+i*(fontSize+8)} fill={`url(#${title})`} stroke={`url(#${title})`} strokeWidth="2.8" strokeLinejoin="round" paintOrder="stroke fill" fontSize={fontSize} fontWeight="700" letterSpacing={sceneDesign.headingTracking} style={{textTransform:'uppercase'}}>{line}</text>)}
     {message&&<text x="72" y={firstY+(titles.length-1)*(fontSize+8)+52} fill={C.muted} fontSize="28" fontWeight="500">{message}</text>}
    </g>
   </MotionGroup>
 </>;
});

export const SceneCanvas:React.FC<PreviewOptions & {id:string;frame:number;soundCues?:readonly SoundCue[];speechGaps?:readonly SpeechGap[];soundEnabled?:boolean;fps?:number;entranceAt?:number;headingAt?:number;kind?:SceneKind;scene:string;heading:string;message?:string;regions?:ReturnType<typeof sceneRegions>;children:React.ReactNode}> = ({id,frame,soundCues=[],speechGaps,soundEnabled=true,fps=30,entranceAt=0,headingAt,kind='architecture',scene,heading,message,regions=sceneRegions(280,960),glow=true,outlines=true,grayscale=false,diagnostics=false,children})=>{
 return <StageTimingProvider value={{frame,fps,origin:entranceAt}}><Style2Appearance glow={glow} outlines={outlines}><AbsoluteFill style={{background:C.bg,fontFamily:typography.family}}>
  <svg data-testid={id} data-dna={sceneDesign.version} data-scene-kind={kind} data-frame={frame} data-scene={scene} viewBox="0 0 1920 1080" width="1920" height="1080" style={{filter:grayscale?'grayscale(1)':undefined,fontFamily:typography.family}}>
   <SceneChrome kind={kind} scene={scene} heading={heading} message={message} headingAt={headingAt}/>
   {children}
   <LayoutBounds visible={diagnostics} items={Object.entries(regions).map(([id,b])=>({...b,id}))}/>
  </svg>
  <CueAudio cues={soundCues} speechGaps={speechGaps} enabled={soundEnabled} fps={fps}/>
 </AbsoluteFill></Style2Appearance></StageTimingProvider>;
};
/** Optional Studio-only bounds overlay. Pure SVG, no capture/export. */
export const LayoutBounds:React.FC<{items:readonly (Bounds&{id:string})[];visible?:boolean}>=({items,visible=false})=>visible?<g data-layout-diagnostic="true">{items.map(b=><g key={b.id}><rect {...b} fill="none" stroke={C.cyan} strokeWidth="2" strokeDasharray="5 7"/><text x={b.x+4} y={b.y+20} fill={C.text} fontSize="18">{b.id}</text></g>)}</g>:null;
