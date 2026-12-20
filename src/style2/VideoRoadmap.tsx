import React from 'react';
import {SceneCanvas} from './scene';
import {ChapterProgress} from './presentation';
import {reveal} from './motion';
import {wrapPrompt} from './presentation';
import type {NavigationChapter} from './navigation';

/** Titles come from the navigation sequence, never from an independent content list. */
export const VideoRoadmap:React.FC<{frame:number;from:number;durationInFrames:number;chapters:readonly NavigationChapter[];revealFrames:readonly number[];heading?:string}>=({frame,from,durationInFrames,chapters,revealFrames,heading='Your learning journey'})=>{
 if(!chapters.length||chapters.length!==revealFrames.length)throw Error('Roadmap needs chapters and matching reveal cues');
 const local=frame-from,pages=Math.ceil(chapters.length/6),page=Math.min(pages-1,Math.floor(Math.max(0,local)/Math.ceil(durationInFrames/pages)));
 const items=chapters.slice(page*6,page*6+6),columns=items.length<=3?1:2,rows=Math.ceil(items.length/columns);
 const cellWidth=columns===1?1500:850,cellHeight=Math.min(200,600/rows),left=columns===1?210:80;
 return <SceneCanvas id="video-roadmap" frame={frame} entranceAt={from} headingAt={from} scene="video-roadmap" heading={heading}>
  <g data-video-roadmap="true" data-page={page+1}>
   {items.map((chapter,i)=>{
    const x=left+(i%columns)*910,y=290+Math.floor(i/columns)*cellHeight;
    const title=wrapPrompt(chapter.title,cellWidth-96,32),outcome=wrapPrompt(chapter.outcome,cellWidth-96,26);
    if(title.length>2||outcome.length>2)throw Error(`Shorten roadmap copy for readable layout: ${chapter.id}`);
    return <g key={chapter.id} data-roadmap-chapter={chapter.id} opacity={reveal(local,revealFrames[page*6+i],12)} transform={`translate(${x} ${y})`}>
     <rect x="0" y="0" width={cellWidth} height={cellHeight-22} rx="14" fill="#101E32" stroke="#29465E"/>
     <text x="24" y="42" fill="#78DEEE" fontSize="24" fontWeight="700">{String(page*6+i+1).padStart(2,'0')}</text>
     {title.map((line,j)=><text key={j} x="78" y={42+j*38} fill="#F2F7FF" fontSize="32" fontWeight="700">{line}</text>)}
     {outcome.map((line,j)=><text key={j} x="78" y={58+title.length*38+j*32} fill="#B4C7D9" fontSize="26">{line}</text>)}
    </g>;
   })}
  </g>
  <ChapterProgress frame={frame} duration={chapters.at(-1)!.to} chapters={chapters} navigation={{chapters}}/>
 </SceneCanvas>;
};
