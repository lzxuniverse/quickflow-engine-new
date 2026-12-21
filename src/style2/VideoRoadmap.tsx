import React,{useId} from 'react';
import {SceneCanvas} from './scene';
import {ChapterProgress} from './presentation';
import {reveal} from './motion';
import {cardLineWidth,wrapPrompt} from './presentation';
import type {NavigationChapter} from './navigation';
import {roadmapCardDesign as design} from './tokens';

/** Readable copy keeps its established scale; the ordinal has its own display column. */
const roadmapType={titleSize:32,titleLine:38,titleAscent:29,titleDescent:7,outcomeSize:26,outcomeLine:32,outcomeAscent:24,outcomeDescent:6,ordinalSize:48,ordinalAscent:44,ordinalDescent:10} as const;
/** Center the complete copy stack; leave a stable reading gutter and separate ordinal column. */
export const roadmapCardMetrics=(title:string,outcome:string,width:number,height:number)=>{
 const textX=120,ordinalX=54,dividerX=100,textWidth=width-textX-28,gap=14;
 const titleLines=wrapPrompt(title,textWidth,roadmapType.titleSize),outcomeLines=wrapPrompt(outcome,textWidth,roadmapType.outcomeSize);
 if(!titleLines.length||!outcomeLines.length||titleLines.length>2||outcomeLines.length>2||titleLines.some(line=>cardLineWidth(line,roadmapType.titleSize,true)>textWidth)||outcomeLines.some(line=>cardLineWidth(line,roadmapType.outcomeSize)>textWidth))throw Error(`Shorten roadmap copy for readable layout: ${title}`);
 const titleHeight=roadmapType.titleAscent+roadmapType.titleDescent+(titleLines.length-1)*roadmapType.titleLine;
 const outcomeHeight=roadmapType.outcomeAscent+roadmapType.outcomeDescent+(outcomeLines.length-1)*roadmapType.outcomeLine;
 const contentHeight=titleHeight+gap+outcomeHeight,contentTop=(height-contentHeight)/2;
 if(contentTop<14)throw Error(`Roadmap copy exceeds card height: ${title}`);
 const dividerTop=Math.max(24,contentTop-8);
 return {...roadmapType,titleLines,outcomeLines,textX,ordinalX,dividerX,dividerTop,dividerBottom:height-dividerTop,textWidth,contentTop,contentHeight,
  titleY:contentTop+roadmapType.titleAscent,
  outcomeY:contentTop+titleHeight+gap+roadmapType.outcomeAscent,
  ordinalY:height/2+(roadmapType.ordinalAscent-roadmapType.ordinalDescent)/2};
};

/** Titles come from the navigation sequence, never from an independent content list. */
export const VideoRoadmap:React.FC<{frame:number;from:number;durationInFrames:number;chapters:readonly NavigationChapter[];revealFrames:readonly number[];heading?:string}>=({frame,from,durationInFrames,chapters,revealFrames,heading='OUR JOURNEY'})=>{
 const gradientId=`roadmap-ordinal-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 if(!chapters.length||chapters.length!==revealFrames.length)throw Error('Roadmap needs chapters and matching reveal cues');
 const local=frame-from,pages=Math.ceil(chapters.length/6);
 // Page ownership follows its first reveal, so the fixed post-audio hold never advances a page.
 let page=0;
 for(let next=1;next<pages;next++)if(local>=revealFrames[next*6])page=next;
 const items=chapters.slice(page*6,page*6+6),columns=items.length<=3?1:2,rows=Math.ceil(items.length/columns);
 const cellWidth=columns===1?1500:850,cellHeight=Math.min(200,600/rows),left=columns===1?210:80;
 return <SceneCanvas id="video-roadmap" frame={frame} entranceAt={from} headingAt={from} scene="video-roadmap" heading={heading}>
  <g data-video-roadmap="true" data-page={page+1} style={{'--roadmap-ordinal-fill':`url(#${gradientId})`} as React.CSSProperties}>
   <defs><linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
    {design.ordinalGradient.map((color,index)=><stop key={color} offset={`${index*50}%`} stopColor={color}/>)}
   </linearGradient></defs>
   {items.map((chapter,i)=>{
    const x=left+(i%columns)*910,y=290+Math.floor(i/columns)*cellHeight;
    const copy=roadmapCardMetrics(chapter.title,chapter.outcome,cellWidth,cellHeight-22);
    return <g key={chapter.id} data-roadmap-chapter={chapter.id} opacity={reveal(local,revealFrames[page*6+i],12)} transform={`translate(${x} ${y})`}>
     <rect x="0" y="0" width={cellWidth} height={cellHeight-22} rx="14" fill={design.face} stroke={design.border}/>
     <text data-roadmap-ordinal="true" x={copy.ordinalX} y={copy.ordinalY} textAnchor="middle" fill={`url(#${gradientId})`} fontSize={copy.ordinalSize} fontWeight="700">{String(page*6+i+1).padStart(2,'0')}</text>
     <line data-roadmap-divider="true" x1={copy.dividerX} x2={copy.dividerX} y1={copy.dividerTop} y2={copy.dividerBottom} stroke={design.divider} strokeWidth="1"/>
     {copy.titleLines.map((line,j)=><text data-roadmap-title="true" key={j} x={copy.textX} y={copy.titleY+j*copy.titleLine} fill={design.title} fontSize={copy.titleSize} fontWeight="700">{line}</text>)}
     {copy.outcomeLines.map((line,j)=><text data-roadmap-outcome="true" key={j} x={copy.textX} y={copy.outcomeY+j*copy.outcomeLine} fill={design.outcome} fontSize={copy.outcomeSize}>{line}</text>)}
    </g>;
   })}
  </g>
  <ChapterProgress frame={frame} duration={chapters.at(-1)!.to} chapters={chapters} navigation={{chapters}}/>
 </SceneCanvas>;
};
