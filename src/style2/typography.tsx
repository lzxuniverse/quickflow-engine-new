import React,{useId,useEffect,useState} from 'react';
import {staticFile,delayRender,continueRender,cancelRender} from 'remotion';
import {typography} from './tokens';

/** Shared readable video text; Studio controls and review captions stay outside. */
const EngineTypographyView:React.FC=()=>{
 const id=`qf-type-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const [handle]=useState(()=>delayRender('Load headline display font'));
 useEffect(()=>{let alive=true;document.fonts.load('900 32px "QuickFlow Block"').then(()=>{if(alive)continueRender(handle);}).catch(e=>{if(alive)cancelRender(e);});return()=>{alive=false;continueRender(handle);};},[handle]);
 const scope=`svg:has(> [data-engine-typography="${id}"])`;
 return <>
  <defs>
   <linearGradient id={`${id}-display-face`} x1="0" y1="0" x2="1" y2="0"><stop stopColor="#FF3BF5"/><stop offset=".34" stopColor="#B84DFF"/><stop offset=".68" stopColor="#4F7DFF"/><stop offset="1" stopColor="#00E8FF"/></linearGradient>
   <filter id={`${id}-display-depth`} x="-10%" y="-30%" width="125%" height="180%" colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation=".6" result="bevel"/>
    <feSpecularLighting in="bevel" surfaceScale="3" specularConstant=".7" specularExponent="35" lightingColor="#FFFFFF" result="light"><feDistantLight azimuth="235" elevation="55"/></feSpecularLighting>
    <feComposite in="light" in2="SourceAlpha" operator="in" result="rim"/>
    <feComposite in="SourceGraphic" in2="rim" operator="arithmetic" k1="0" k2="1" k3=".6" k4="0" result="face"/>
    <feOffset in="SourceAlpha" dx="1.5" dy="3" result="depth"/><feFlood floodColor="#101039"/><feComposite in2="depth" operator="in" result="side"/>
    <feDropShadow in="side" dx="1" dy="3" stdDeviation="2" floodColor="#00030C" floodOpacity=".9" result="shadow"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="side"/><feMergeNode in="face"/></feMerge>
   </filter>
  </defs>
  <style>{`
   @font-face{font-family:'QuickFlow Block';font-style:normal;font-weight:900;src:url('${staticFile('fonts/quickflow-block.ttf')}') format('truetype');font-display:block;}
   ${scope} text {
    font-family:${typography.family} !important;
    fill:#E8EFF9 !important;
    stroke:none !important;
    filter:none !important;
    text-shadow:none !important;
    text-transform:none !important;
    letter-spacing:normal !important;
   }
   ${scope} [data-engine-text-depth] {display:none !important;}
   ${scope} [data-region="brand"] text {fill:#80DFFF !important;}
   ${scope} :is([data-heading-line],[data-layout="outro-thanks"] text:not([data-engine-text-depth]),[data-intro-channel] text:not([data-engine-text-depth]),[data-intro-slogan] text:not([data-engine-text-depth])) {
    font-family:'QuickFlow Block',Arial,sans-serif !important;
    font-weight:900 !important;text-transform:uppercase !important;
    fill:url(#${id}-display-face) !important;stroke:#BFEAFF !important;stroke-width:.012em !important;stroke-linejoin:bevel !important;paint-order:stroke fill;
    filter:url(#${id}-display-depth) !important;
   }
   ${scope} [data-region="heading"] text:not([data-heading-line]) {fill:#B9CBE0 !important;}
   ${scope} [data-card] text {font-weight:500 !important;}
   ${scope} [data-card] text:first-of-type {fill:#FFFFFF !important;font-weight:700 !important;}
  `}</style>
  <g data-engine-typography={id}/>
 </>;
};

export const EngineTypography=React.memo(EngineTypographyView);
