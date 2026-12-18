import React from 'react';
import {wrapPrompt} from './presentation';
import {typography} from './tokens';

/** Audience-facing headings: plain sans-serif, shared sizing and natural word spacing. */
export const ReadableHeadline:React.FC<{text:string;x?:number;y?:number;fontSize?:number;maxWidth:number;maxHeight:number;maxLines?:number;align?:'left'|'center'|'right';fit?:'fixed'|'shrink';role?:string}>=({text,x=0,y=0,fontSize=54,maxWidth,maxHeight,maxLines=2,align='center',fit='shrink',role='headline'})=>{
 let size=fontSize,lines=wrapPrompt(text,maxWidth,size);
 while(fit!=='fixed'&&(lines.length>maxLines||lines.length*size*1.2>maxHeight)&&size>24){size-=1;lines=wrapPrompt(text,maxWidth,size);}
 if(lines.length>maxLines||lines.length*size*1.2>maxHeight)throw Error(`Headline exceeds reserved bounds: ${text}`);
 const anchor=align==='left'?'start':align==='right'?'end':'middle';
 const left=x+(align==='left'?0:align==='right'?maxWidth:maxWidth/2);
 return <g data-readable-headline={role}>
  {lines.map((line,i)=><text key={i} x={left} y={y+size+i*size*1.2} textAnchor={anchor}
   fontFamily={typography.family} fontSize={size} fontWeight="700" fill="#F3F6FC" stroke="none">{line}</text>)}
 </g>;
};
