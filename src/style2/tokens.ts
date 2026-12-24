/** Canonical QuickFlow Style 2 tokens. See docs/VISUAL_DNA.md. */
import {TOKENS as brandTypography} from './canonical/typography.mjs';
export const palette = {
  bg:'#030916', text:'#FFFFFF', muted:'#DCEBFF',
  pink:'#FF6BFF', violet:'#C0AEFF', cyan:'#62F2FF',
  amber:'#FFD97D',
  green:'#62F5B0', red:'#FF8CA6', neutral:'#E4F0FF',
  front:'#5B86BA', side:'#345582', edge:'#A8C8EE', panel:'#2B4A6E',
} as const;
/** Object materials are independent of green/red verification outcomes. */
export type NodeRole = 'client'|'verifier'|'server';
export type NodeMaterial = Readonly<{top:string;front:string;side:string;rim:string;inset:string;lit:string}>;
export const baseMaterial:NodeMaterial = {top:'#273550',front:'#111C30',side:'#0B1321',rim:'#6B80A2',inset:'#090F1C',lit:'#B7D6FF'};
/** Upper-left illumination; shadows fall down/right. Identity hues belong to episodes. */
export const light = {
  direction:'upper-left', bevel:3, shadow:'#080F1B', castOpacity:0.5,
  castBlur:9, contactOpacity:0.72, occlusionOpacity:0.58,
  rimOpacity:0.7, activeOpacity:0.22, faceGradientMix:0.22, routeLead:16, routePulseLength:36,
} as const;
export const mixColor=(a:string,b:string,t:number)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
/** Quiet materials retain their shape and saturation; activity never controls visibility. */
export const materialAt=(material:NodeMaterial,attention:number):NodeMaterial=>{
  const quiet=(1-Math.max(0,Math.min(1,attention)))*0.23;
  return {...material,top:mixColor(material.top,palette.bg,quiet),front:mixColor(material.front,palette.bg,quiet),side:mixColor(material.side,palette.bg,quiet*0.5),rim:mixColor(material.rim,palette.bg,quiet)};
};
export const diagramRules={idleOpacity:0.95,routeWidth:3,activeWidth:3,labelSize:25,branchGap:96,compactDepth:0.1} as const;
export const diagramViewportDefaults={viewport:{x:40,y:205,width:1840,height:590},maxScale:0.72,takeawayY:845} as const;
export const typography = {family:"Arial, Helvetica, sans-serif", headline:60, node:30, compactNode:30, label:27, detail:23} as const;
/** Journey cards separate chapter order from readable topic/outcome copy. */
export const roadmapCardDesign={
 face:'#101E32',border:'#29465E',divider:'#36516B',
 title:'#F2F7FF',outcome:'#A2B3C7',ordinalGradient:brandTypography.gradient,
 focus:'#78DEEE',layout:{x:80,y:290,width:1760,height:650,columnGap:60,rowGap:22,maxCardHeight:178},
} as const;
export const iso = {dx:60,dy:-30} as const;
export type Outcome = 'pending' | 'verified' | 'rejected';
export const outcomeColor = (outcome:Outcome) => outcome==='verified'?palette.green:outcome==='rejected'?palette.red:palette.neutral;
export type Point = Readonly<{x:number;y:number}>;

/** Default hierarchy shared by normal new-video scenes; identity colors remain episode data. */
export const visualDefaults={
 activeArtworkGlow:'#56CFFF',
 platformAccent:'#56CFFF',
 nodeTreatment:'compact' as const, labelGap:50, labelCenterOffset:0,
 idleRoute:'#356598', routeArrow:'#8ACBFF', activeRoute:'#5CF4FF', packetLead:'#68FAFF',
 cardTop:'#162844',cardBottom:'#0E1B31',cardText:'#F2F7FF',badge:'#18314A',
 boundaryFill:'#243C60',boundaryStroke:'#7FA2CC',boundaryWidth:1.5,
} as const;

/** Reference-inspired polish expressed in QuickFlow brand colors, never semantic success green. */
export const sceneDesign={
 version:'quickflow-isometric-glass-2026-12', headlineSize:40, openingSize:40,
 headingTracking:1.0, edge:'#4B6F99', cornerLight:'#0A1A38',
 titleFrom:'#FF3DF2',titleMid:'#A86BFF',titleTo:'#00EEFF',panelRadius:22,
} as const;
/** Original owner artwork, framed around the lettering without rewriting image pixels. */
export const channelArtwork={
 source:'images/LZX - Quickflow metallic techno lettering.png',
 width:2169,height:725,
 viewBox:{x:75,y:250,width:2020,height:240},
} as const;
export const channelBranding={
 referenceWidth:1920,
 referenceHeight:1080,
 x:72,
 y:32,
 width:250,
 aspectRatio:channelArtwork.viewBox.height/channelArtwork.viewBox.width,
 opacity:1,
 openingHookSeconds:1.5,
} as const;
/** Open underline separates corner branding without enclosing the wordmark. */
export const channelUnderlineDesign={
 gap:3,strokeWidth:1.75,opacity:.85,
 from:sceneDesign.titleFrom,mid:sceneDesign.titleMid,to:sceneDesign.titleTo,
 revealDelaySeconds:.05,revealDurationSeconds:.6,
 sweepColor:'#EDF7FF',sweepOpacity:.8,sweepWidth:48,sweepStroke:2.5,
 sweepDelaySeconds:.55,sweepDurationSeconds:1.05,
} as const;
export const resolveChannelBranding=(width:number=channelBranding.referenceWidth,height:number=channelBranding.referenceHeight)=>{
 const scale=Math.min(width/channelBranding.referenceWidth,height/channelBranding.referenceHeight);
 const scaledWidth=channelBranding.width*scale;
 return {
  x:channelBranding.x*scale,
  y:channelBranding.y*scale,
  width:scaledWidth,
  height:scaledWidth*channelBranding.aspectRatio,
  opacity:channelBranding.opacity,
 };
};
/** Semantic actor object accents (applied to objects above the platform, never to IsoPlatform itself). */
export type ActorCategory = 'human' | 'intelligence' | 'communication' | 'execution' | 'data';
export const semanticActorPalette: Readonly<Record<ActorCategory, string> & {fallback: string}> = {
 human: '#E2E8F0',
 intelligence: '#A78BFA',
 communication: '#22D3EE',
 execution: '#FBBF24',
 data: '#60A5FA',
 fallback: '#94A3B8',
} as const;
/** Identity accents for distinct actors, independent of platform and runtime state. */
export const actorIdentityPalette={
 silver:'#E2E8F0',violet:'#A78BFA',cyan:'#22D3EE',amber:'#FBBF24',blue:'#60A5FA',
 green:'#34D399',orange:'#FB923C',neonGreen:'#A3E635',pink:'#F472B6',indigo:'#818CF8',
} as const;
export const motionTiming={enterSeconds:0.6,staggerSeconds:0.12,focusSeconds:0.4,viewSeconds:0.8} as const;

/** Chapter navigation states are separate from actor colors and workflow status. */
export const chapterProgressDesign={
 activeGradient:brandTypography.gradient,
 // Compatible solid-color aliases; ChapterProgress uses one shared gradient paint instead.
 completed:brandTypography.gradient[0],current:brandTypography.gradient[2],currentTrack:'#15566A',currentBorder:'#E7FEFF',
 upcoming:'#263B51',completedHeight:8,currentHeight:12,upcomingHeight:6,centerY:1031,
} as const;
export const statusPanelDesign={faceTop:'#15263D',faceBottom:'#0B1728',header:'#172B43',cell:'#1B2C43',border:'#57738E',label:'#AABDD4',value:'#F2F7FF'} as const;
export const chapterNavigationDesign={titleColor:'#22D3EE',counterColor:'#22D3EE'} as const;
/** Full implementation copy stays readable at reduced preview sizes; never shrink to fit. */
export const completePromptDesign={
 textSize:32,lineHeight:44,paragraphGap:12,padding:32,
 width:1800,x:60,bottom:970,preferredY:264,minY:208,headerHeight:68,footerHeight:76,shellPadding:24,
 tabHeight:40,tabGap:14,tabPanelGap:12,
 shell:'#101B2D',input:'#0B1423',toolbar:'#15253B',border:'#39526E',text:'#CAD5E3',muted:'#9BAEC5',accent:'#22D3EE',
 instruction:'#C4B5FD',identifier:'#67E8F9',literal:'#FCD78D',reference:'#93C5FD',
} as const;

/** End-screen backgrounds must not imply exact YouTube overlay borders. */
export const endScreenDefaults={slotFill:'#0B172B',slotStroke:'none'} as const;

/** Thumbnail-only framing; video headers, timing and branding remain independent. */
export const thumbnailDesign={
 heading:{x:60,y:50,width:1800,height:290,size:170},
 content:{x:80,y:360,width:1760,height:640},
 durationSafeArea:{x:1640,y:940,width:280,height:140},
 focus:{x:960,y:700},light:'#214E85',request:'#22D3EE',result:'#A78BFA',
 arrow:{width:8,haloWidth:26,haloOpacity:.16,head:32},
} as const;
