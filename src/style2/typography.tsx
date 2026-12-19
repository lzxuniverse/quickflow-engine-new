import React,{useId} from 'react';
import {typography} from './tokens';

/** Body/annotation text only. CanonicalHeadline owns vector display typography. */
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
   ${scope} [data-region="heading"] text:not([data-readable-headline] text) {fill:#B9CBE0 !important;}
   ${scope} [data-card] text {font-weight:500 !important;}
   ${scope} [data-card] [data-card-title] {fill:#FFFFFF !important;font-weight:700 !important;}
   ${scope} [data-card-template="icon-row"] [data-card-title] {fill:#22BDF2 !important;}
   ${scope} [data-card] [data-card-body] {fill:#F2F7FF !important;font-weight:500 !important;}
  `}</style>
  <g data-engine-typography={id}/>
 </>;
};
export const EngineTypography=React.memo(EngineTypographyView);
