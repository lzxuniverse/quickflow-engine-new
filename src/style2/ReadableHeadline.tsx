import React,{useEffect,useState} from 'react';
import {staticFile,delayRender,continueRender,cancelRender} from 'remotion';
import {wrapPrompt} from './presentation';
const headlineFamily='QuickFlow Headline';
let fontReady:Promise<void>|undefined;
const loadHeadlineFont=()=>fontReady??=(async()=>{
 const face=new FontFace(headlineFamily,`url("${staticFile('fonts/inter-tight-variable.ttf')}")`,{weight:'100 900',style:'normal'});
 await face.load();document.fonts.add(face);
})();

/** Audience-facing headings: plain sans-serif, shared sizing and natural word spacing. */
export const ReadableHeadline:React.FC<{text:string;x?:number;y?:number;fontSize?:number;maxWidth:number;maxHeight:number;maxLines?:number;align?:'left'|'center'|'right';fit?:'fixed'|'shrink';role?:string}>=({text,x=0,y=0,fontSize=54,maxWidth,maxHeight,maxLines=2,align='center',fit='shrink',role='headline'})=>{
 const [fontHandle]=useState(()=>delayRender('Load headline font'));
 useEffect(()=>{loadHeadlineFont().then(()=>continueRender(fontHandle)).catch(cancelRender);},[fontHandle]);
 let size=fontSize,lines=wrapPrompt(text,maxWidth,size);
 while(fit!=='fixed'&&(lines.length>maxLines||lines.length*size*1.2>maxHeight)&&size>24){size-=1;lines=wrapPrompt(text,maxWidth,size);}
 if(lines.length>maxLines||lines.length*size*1.2>maxHeight)throw Error(`Headline exceeds reserved bounds: ${text}`);
 const anchor=align==='left'?'start':align==='right'?'end':'middle';
 const left=x+(align==='left'?0:align==='right'?maxWidth:maxWidth/2);
 return <g data-readable-headline={role}>
  {lines.map((line,i)=><text key={i} x={left} y={y+size+i*size*1.2} textAnchor={anchor}
   style={{fontFamily:`"${headlineFamily}", Arial, sans-serif`,fontWeight:800,letterSpacing:"0.01em",fill:"#78DEEE"}} fontSize={size} fontWeight="800" fill="#78DEEE" stroke="none">{line}</text>)}
 </g>;
};
