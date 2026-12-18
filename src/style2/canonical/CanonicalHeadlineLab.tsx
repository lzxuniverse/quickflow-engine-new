import React from 'react';
import {AbsoluteFill,staticFile,useCurrentFrame} from 'remotion';
import {CanonicalHeadline} from './CanonicalHeadline';
export const canonicalHeadlineExamples=[
 ['CONNECT CURSOR','TO CLOUD MCP'],
 ['HOW AI AGENTS','REALLY WORK'],
 ['API GATEWAY','ARCHITECTURE'],
 ['ZERO TRUST','SECURITY'],
 ['DATABASE','REPLICATION'],
] as const;
/** Owner-facing, non-exporting Studio inspection composition. No production topic/assets. */
export const CanonicalHeadlineLab:React.FC=()=>{
 const frame=useCurrentFrame(),page=Math.min(4,Math.floor(frame/90));
 return <AbsoluteFill style={{background:'#091425'}}>
  <svg data-testid="canonical-headline-lab" data-example={page} width="1920" height="1080" viewBox="0 0 1920 1080">
   <text x="48" y="52" fill="#C9DAED" fontFamily="Arial" fontSize="24">LZX QUICKFLOW · CanonicalHeadline · {page+1}/5</text>
   {page===0?<>
    <text x="48" y="91" fill="#A5BED4" fontFamily="Arial" fontSize="20">SUPPLIED RASTER REFERENCE · headline-only viewport</text>
    <svg x="0" y="108" width="1920" height="310" viewBox="0 110 1672 270" overflow="hidden"><image href={staticFile('images/canonical-thumbnail.jpg')} width="1672" height="941"/></svg>
    <text x="48" y="486" fill="#A5BED4" fontFamily="Arial" fontSize="20">CUSTOM VECTOR RECONSTRUCTION · shared glyphs / material / layout</text>
    <CanonicalHeadline lines={canonicalHeadlineExamples[0]} x={35} y={530} maxWidth={1850} maxHeight={370} fontSize={130} role="example"/>
   </>:<CanonicalHeadline lines={canonicalHeadlineExamples[page]} x={80} y={235} maxWidth={1760} maxHeight={570} fontSize={170} role="example"/>}
   <text x="48" y="1012" fill="#93ADC6" fontFamily="Arial" fontSize="21">Reconstruction, not verified source-font identification or pixel-perfect matching. Unseen glyphs are extrapolated.</text>
  </svg>
 </AbsoluteFill>;
};
