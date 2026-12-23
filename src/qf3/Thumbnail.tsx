import React,{useId} from 'react';
import {ThumbnailCanvas,ThumbnailSymbol,ThumbnailArrow,ThumbnailPlinth} from '../style2';

export type Qf3ThumbnailProps={headline:string};
export const qf3ThumbnailDefaults:Qf3ThumbnailProps={headline:'HOW MCP ACTUALLY WORKS'};

// Editorial tool/data metaphors, not a literal MCP deployment or a narrow hotel case.
export const thumbnailCards=[
 {kind:'browser',x:130,y:465,width:460,height:350,color:'#8C80FF'},
 {kind:'document',x:1310,y:390,width:460,height:340,color:'#B6ED66'},
 {kind:'data',x:1230,y:730,width:360,height:250,color:'#36E2C2'},
] as const;

export const Qf3Thumbnail:React.FC<Qf3ThumbnailProps>=({headline})=>{
 const id=`qf3-thumb-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 return <ThumbnailCanvas headline={headline} focus={{x:940,y:710}}>
  <defs>
   <linearGradient id={`${id}-glass`} x2=".8" y2="1"><stop stopColor="#C2FAFF"/><stop offset=".4" stopColor="#50C9FF"/><stop offset="1" stopColor="#3565EF"/></linearGradient>
  </defs>
  <g data-thumbnail-concept="ai-tool-access">
   <g fill="none" stroke="#42BFFF" opacity=".28">
    <ellipse cx="940" cy="790" rx="355" ry="165" strokeWidth="2"/>
    <ellipse cx="940" cy="790" rx="395" ry="190" strokeDasharray="5 12"/>
   </g>
   {thumbnailCards.map((card,index)=>{
    const x=card.x+card.width/2,y=card.y+card.height/2;
    return <g key={card.kind}>
     <ThumbnailArrow points={[{x:940+(index===0?-225:230),y:760},{x:index===0?620:1240,y:760},{x,y:y+50}]} kind="request"/>
     <g data-thumbnail-card={card.kind} transform={`translate(${x} ${y+10}) scale(${index===2?.76:1})`}>
      <ThumbnailPlinth color={card.color}>
       <g transform={`translate(0 -75) matrix(1 .22 -.45 .72 0 0) scale(${card.kind==='document'?1.1:1.15})`}><ThumbnailSymbol kind={card.kind} color={card.color}/></g>
      </ThumbnailPlinth>
     </g>
    </g>;
   })}
   <g transform="translate(940 720) scale(1.3)">
    <ThumbnailPlinth color="#238DFF">
     <g data-thumbnail-hero="glass-ai">
      <path d="M-125 -102L0 -158L139 -101V-38L8 23L-125 -36Z" fill="#1761D8" stroke="#73DEFF" strokeWidth="2"/>
      <path d="M-125 -102L8 -44V23L-125 -36Z" fill="#2586F3" opacity=".75"/>
      <path d="M8 -44L139 -101V-38L8 23Z" fill="#2448C8"/>
      <path d="M-125 -102L0 -158L139 -101L8 -44Z" fill={`url(#${id}-glass)`} stroke="#C2FAFF" strokeWidth="3"/>
      <path d="M-120 -30L8 28L139 -32" fill="none" stroke="#43DFFF" strokeWidth="5"/>
      <g transform="translate(3 -100) matrix(.65 .28 -.65 .28 0 0)"><ThumbnailSymbol kind="ai" color="#9FF8FF"/></g>
     </g>
    </ThumbnailPlinth>
   </g>
  </g>
 </ThumbnailCanvas>;
};
