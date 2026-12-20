import {DiagramActorColors,type DiagramActor} from './actor-colors';
import {navigationAt,type ChapterNavigation} from './navigation';
import {ChannelName} from './ChannelName';
import {CanonicalHeadline} from './canonical';
import {EngineTypography} from './typography';
import React,{useId} from 'react';
import {CueAudio} from '../audio/CueAudio';
import type {SoundCue,SpeechGap} from '../audio/cue-plan';
import {AbsoluteFill,staticFile} from 'remotion';
import {palette as C,typography,sceneDesign,channelBranding,resolveChannelBranding,chapterNavigationDesign} from './tokens';
import {Style2Appearance,type PreviewOptions} from './appearance';
import {StageTimingProvider,MotionGroup} from './staging';
import {Style2Defs} from '../diagram';
import {sceneRegions,type Bounds} from './layout';

export type SceneKind='opening'|'architecture'|'evidence'|'results';
export const isChannelBrandVisible=({frame,fps=30,showBrand}:{frame:number;fps?:number;showBrand?:boolean}):boolean=>{
 if(showBrand===false)return false;
 if(frame<channelBranding.openingHookSeconds*fps)return false;
 return true;
};
const SceneChrome=React.memo(({kind,chapterLabel,heading,message,headingAt,brandVisible,chapterStatus}:{kind:SceneKind;chapterLabel?:string;heading:string;message?:string;headingAt?:number;brandVisible:boolean;chapterStatus?:ReturnType<typeof navigationAt>})=>{
 const key=useId().replace(/:/g,''),ambient=`ambient-${key}`;
 const size=sceneDesign.headlineSize;
 const headlineOptions={text:heading,fontSize:size,fit:'fixed' as const,maxWidth:1760,maxHeight:140,maxLines:2 as const,align:'left' as const};
 const headlineY=96;
 const branding=resolveChannelBranding();
 const chapterLabelY=Math.round(branding.y+branding.height/2+8.5);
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
   <defs><radialGradient id={ambient}><stop stopColor={sceneDesign.cornerLight} stopOpacity=".38"/><stop offset="1" stopColor={sceneDesign.cornerLight} stopOpacity="0"/></radialGradient></defs>
   <ellipse data-scene-ambient="true" cx="100" cy="30" rx="1220" ry="850" fill={`url(#${ambient})`}/>
   <g data-scene-floor="isometric-atmosphere" fill="none" stroke="#1D3B67" strokeWidth="1" opacity=".07">
    {Array.from({length:8},(_,i)=><path key={i} d={`M${-300+i*320} 270 l1400 700 M${500+i*320} 270 l-1400 700`}/>)}
   </g>
   {brandVisible&&<g data-region="brand"><ChannelName variant="underlined" x={branding.x} y={branding.y} width={branding.width} opacity={branding.opacity}/></g>}
   <MotionGroup at={headingAt!==undefined&&headingAt<=0?undefined:headingAt}>
    <g data-region="heading">
     <>{chapterStatus&&<text data-chapter-counter="true" x="1848" y={chapterLabelY-25} textAnchor="end" fill={chapterNavigationDesign.counterColor} fontSize="16" fontWeight="500">{`CHAPTER ${chapterStatus.index} OF ${chapterStatus.total}`}</text>}{chapterLabel&&<text data-chapter-label="true" x="1848" y={chapterLabelY} textAnchor="end" fill={chapterNavigationDesign.titleColor} fontSize="24" fontWeight="600">{chapterLabel}</text>}</>
     <g data-heading-line="true"><CanonicalHeadline treatment="flat" fallback="error" {...headlineOptions} x={72} y={headlineY}/></g>
     {message&&<text x="72" y="252" fill={C.muted} fontSize="28" fontWeight="500">{message}</text>}
    </g>
   </MotionGroup>
 </>;
});

export const SceneCanvas:React.FC<PreviewOptions & {id:string;frame:number;soundCues?:readonly SoundCue[];speechGaps?:readonly SpeechGap[];soundEnabled?:boolean;fps?:number;entranceAt?:number;headingAt?:number;kind?:SceneKind;scene:string;chapterLabel?:string;heading:string;message?:string;showBrand?:boolean;navigation?:ChapterNavigation;actors?:readonly DiagramActor[];regions?:ReturnType<typeof sceneRegions>;children:React.ReactNode}> = ({id,frame,soundCues=[],speechGaps,soundEnabled=true,fps=30,entranceAt=0,headingAt,kind='architecture',scene,chapterLabel,heading,message,showBrand,navigation,actors,regions=sceneRegions(280,960),glow=true,outlines=true,grayscale=false,diagnostics=false,children})=>{
 const brandVisible=isChannelBrandVisible({frame,fps,showBrand});
 const chapterStatus=navigation?navigationAt(navigation.chapters,frame):undefined;
 const openingVisible=navigation&&frame>=0&&frame<(navigation.chapters[0]?.from??0);
 const navigationLabel=chapterStatus?.chapter.title??(openingVisible?navigation?.openingLabel:undefined);
 return <DiagramActorColors actors={actors}><StageTimingProvider value={{frame,fps,origin:entranceAt}}><Style2Appearance glow={glow} outlines={outlines}><AbsoluteFill style={{background:C.bg,fontFamily:typography.family}}>
  <svg data-testid={id} data-dna={sceneDesign.version} data-scene-kind={kind} data-frame={frame} data-scene={scene} viewBox="0 0 1920 1080" width="1920" height="1080" style={{filter:grayscale?'grayscale(1)':undefined,fontFamily:typography.family}}>
   <SceneChrome kind={kind} chapterLabel={navigation?navigationLabel:chapterLabel} chapterStatus={chapterStatus} heading={heading} message={message} headingAt={headingAt} brandVisible={brandVisible}/>
   {children}
   <LayoutBounds visible={diagnostics} items={Object.entries(regions).map(([id,b])=>({...b,id}))}/>
  </svg>
  <CueAudio cues={soundCues} speechGaps={speechGaps} enabled={soundEnabled} fps={fps}/>
 </AbsoluteFill></Style2Appearance></StageTimingProvider></DiagramActorColors>;
};
/** Optional Studio-only bounds overlay. Pure SVG, no capture/export. */
export const LayoutBounds:React.FC<{items:readonly (Bounds&{id:string})[];visible?:boolean}>=({items,visible=false})=>visible?<g data-layout-diagnostic="true">{items.map(b=><g key={b.id}><rect {...b} fill="none" stroke={C.cyan} strokeWidth="2" strokeDasharray="5 7"/><text x={b.x+4} y={b.y+20} fill={C.text} fontSize="18">{b.id}</text></g>)}</g>:null;
