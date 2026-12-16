import React,{useEffect,useId,useState} from 'react';
import {cancelRender,continueRender,delayRender,staticFile} from 'remotion';
import {sceneDesign,typography} from './tokens';

/** Mount once inside each scene SVG. Scoped rules cover every nested SVG label. */
export const EngineTypography:React.FC=()=>{
 const id=`qf-type-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const [handle]=useState(()=>delayRender('Load QuickFlow display typography'));
 useEffect(()=>{
  let active=true;
  document.fonts.load('900 32px "Orbitron"').then(()=>{
   if(active)continueRender(handle);
  }).catch(error=>{if(active)cancelRender(error);});
  return ()=>{active=false;continueRender(handle);};
 },[handle]);
 return <>
  <defs>
   <linearGradient id={`${id}-face`} x1="0" y1="0" x2="1" y2="0">
    <stop stopColor={sceneDesign.titleFrom}/><stop offset=".45" stopColor={sceneDesign.titleMid}/><stop offset=".72" stopColor="#19BFFF"/><stop offset="1" stopColor={sceneDesign.titleTo}/>
   </linearGradient>
   <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="0" y2="1">
    <stop stopColor="#F5DEFF"/><stop offset=".35" stopColor="#BDCBFF"/><stop offset="1" stopColor="#226BB4"/>
   </linearGradient>
   <filter id={`${id}-depth`} x="-20%" y="-50%" width="140%" height="220%" colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur"/>
    <feOffset in="blur" dx="1" dy="4" result="shadow"/>
    <feFlood floodColor="#020611" floodOpacity=".9"/><feComposite in2="shadow" operator="in" result="cast"/>
    <feOffset in="SourceAlpha" dx=".8" dy="2" result="extrusion"/>
    <feFlood floodColor="#15255B"/><feComposite in2="extrusion" operator="in" result="side"/>
    <feMerge><feMergeNode in="cast"/><feMergeNode in="side"/><feMergeNode in="SourceGraphic"/></feMerge>
   </filter>
  </defs>
  <style>{`
   @font-face{font-family:'Orbitron';font-style:normal;font-weight:400 900;src:url('${staticFile('fonts/orbitron-variable.ttf')}') format('truetype');font-display:block;}
   svg:has(> [data-engine-typography="${id}"]) text {
    font-family:${typography.family} !important;
    font-weight:900 !important;
    text-transform:uppercase !important;
   }
   svg:has(> [data-engine-typography="${id}"]) text:not([data-engine-text-depth]) {
    fill:url(#${id}-face) !important;
    fill-opacity:1 !important;
    stroke:url(#${id}-rim) !important;
    stroke-width:.018em !important;
    stroke-opacity:1 !important;
    stroke-linejoin:bevel !important;
    paint-order:stroke fill !important;
    filter:url(#${id}-depth) !important;
   }
  `}</style>
  <g data-engine-typography={id}/>
 </>;
};
