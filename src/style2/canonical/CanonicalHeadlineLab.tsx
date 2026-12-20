import {sceneDesign} from '../tokens';
import React from 'react';
import {AbsoluteFill,staticFile,useCurrentFrame} from 'remotion';
import {CanonicalHeadline} from './CanonicalHeadline';
import {CanonicalTypography} from './CanonicalTypography';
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
   <text x="48" y="52" fill="#C9DAED" fontFamily="Arial" fontSize="24">LZX QUICKFLOW · Canonical Typography v1.0 · {page+1}/5</text>
   {page===0?<>
    <text x="48" y="91" fill="#A5BED4" fontFamily="Arial" fontSize="20">SUPPLIED PACKAGE REFERENCE</text>
    <image href={staticFile('images/typography-v1/headline-reference.png')} x="40" y="108" width="1840" height="310" preserveAspectRatio="xMidYMid meet"/>
    <text x="48" y="486" fill="#A5BED4" fontFamily="Arial" fontSize="20">V1.0 SHARED RENDERER · metallic</text>
    <CanonicalHeadline lines={canonicalHeadlineExamples[0]} x={35} y={530} maxWidth={1850} maxHeight={370} fontSize={130} role="example"/>
   </>:page===1?<>
    <text x="48" y="110" fill="#A5BED4" fontFamily="Arial" fontSize="20">GENERATED WORDMARK SPECIMEN · approved production artwork remains unchanged</text>
    <CanonicalTypography text="LZX - QUICKFLOW" x={80} y={200} width={1760}/>
    <text x="48" y="550" fill="#A5BED4" fontFamily="Arial" fontSize="20">REPRESENTATIVE CHAPTER TITLE · flat</text>
    <CanonicalHeadline text="HOW WEBHOOKS WORK" x={80} y={600} fontSize={sceneDesign.headlineSize} fit="fixed" maxWidth={1760} maxHeight={140} align="left" treatment="flat" role="example"/>
   </>:<CanonicalHeadline lines={canonicalHeadlineExamples[page]} x={80} y={235} maxWidth={1760} maxHeight={570} fontSize={170} treatment={page===3?'mono':page===4?'flat':'metallic'} role="example"/>}
   <text x="48" y="1012" fill="#93ADC6" fontFamily="Arial" fontSize="21">Owner-supplied v1.0 reconstruction · 48 glyphs · no claim of pixel identity · final visual review by owner</text>
  </svg>
 </AbsoluteFill>;
};
