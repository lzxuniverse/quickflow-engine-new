import React,{useId} from 'react';
import {typography,chapterNavigationDesign,statusPanelDesign,roadmapCardDesign,completePromptDesign} from './tokens';

/** Body/annotation text only. Canonical Typography v1 owns generated display paths; readable/body text stays here. */
const EngineTypographyView:React.FC=()=>{
 const id=`qf-type-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const scope=`svg:has(> [data-engine-typography="${id}"])`;
 return <>
  <style>{`
   ${scope} text {
    font-family:${typography.family} !important;
    fill:#E8EFF9 !important;
    stroke:none !important;filter:none !important;text-shadow:none !important;
    text-transform:none !important;letter-spacing:normal !important;
   }
   ${scope} [data-readable-headline] text {
    font-family:'QuickFlow Headline', Arial, sans-serif !important;
    font-weight:800 !important;letter-spacing:0.01em !important;fill:#78DEEE !important;
   }
   ${scope} [data-mechanism-strip] [data-strip-title] {fill:#78DEEE !important;font-weight:700 !important;}
   ${scope} [data-mechanism-strip] [data-strip-label] {fill:#AABDD4 !important;font-weight:400 !important;}
   ${scope} [data-mechanism-strip] [data-strip-value] {fill:#F2F7FF !important;font-weight:600 !important;}
   ${scope} [data-engine-text-depth] {display:none !important;}
   ${scope} [data-region="heading"] text:not([data-readable-headline] text):not([data-chapter-label]):not([data-chapter-counter]) {fill:#B9CBE0 !important;}
   ${scope} text[data-chapter-label] {fill:${chapterNavigationDesign.titleColor} !important;}
   ${scope} text[data-chapter-counter] {fill:${chapterNavigationDesign.counterColor} !important;}
   ${scope} [data-status-panel] [data-status-title] {fill:var(--status-accent) !important;}
   ${scope} [data-status-panel] [data-status-label] {fill:${statusPanelDesign.label} !important;}
   ${scope} [data-status-panel] [data-status-value] {fill:${statusPanelDesign.value} !important;}
   ${scope} [data-video-roadmap] [data-roadmap-ordinal] {fill:var(--roadmap-ordinal-fill) !important;font-weight:700 !important;}
   ${scope} [data-video-roadmap] [data-roadmap-title] {fill:${roadmapCardDesign.title} !important;font-weight:700 !important;}
   ${scope} [data-video-roadmap] [data-roadmap-outcome] {fill:${roadmapCardDesign.outcome} !important;font-weight:400 !important;}
   ${scope} [data-card] text {font-weight:500 !important;}
   ${scope} [data-card] [data-card-title] {fill:#FFFFFF !important;font-weight:700 !important;}
   ${scope} [data-card-template="icon-row"] [data-card-title] {fill:#22BDF2 !important;}
   ${scope} [data-card] [data-card-body] {fill:#F2F7FF !important;font-weight:500 !important;}
   ${scope} [data-prompt-composer] [data-card-body] {fill:${completePromptDesign.text} !important;font-weight:400 !important;}
   ${scope} [data-prompt-composer] [data-prompt-token="instruction"] {fill:${completePromptDesign.instruction} !important;font-weight:600 !important;}
   ${scope} [data-prompt-composer] [data-prompt-token="identifier"] {fill:${completePromptDesign.identifier} !important;}
   ${scope} [data-prompt-composer] [data-prompt-token="literal"] {fill:${completePromptDesign.literal} !important;}
   ${scope} [data-prompt-composer] [data-prompt-token="reference"] {fill:${completePromptDesign.reference} !important;}
  `}</style>
  <g data-engine-typography={id}/>
 </>;
};
export const EngineTypography=React.memo(EngineTypographyView);
