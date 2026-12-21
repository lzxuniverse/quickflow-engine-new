import React,{useId,useMemo} from 'react';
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

/** Fit the complete sequence without paging, scaling text or hiding chapter entries. */
export const roadmapLayout=(chapters:readonly Pick<NavigationChapter,'title'|'outcome'>[])=>{
 if(!chapters.length)throw Error('Roadmap needs at least one chapter');
 const area=design.layout;
 for(const columns of chapters.length<=3?[1,2,3]:[2,3]){
  const rows=Math.ceil(chapters.length/columns),width=columns===1?1500:(area.width-(columns-1)*area.columnGap)/columns;
  const height=Math.min(area.maxCardHeight,(area.height-(rows-1)*area.rowGap)/rows);
  try{
   const cards=chapters.map((chapter,i)=>{
    const row=Math.floor(i/columns),count=Math.min(columns,chapters.length-row*columns);
    const cardWidth=width,rowWidth=count*width+(count-1)*area.columnGap;
    const x=area.x+(area.width-rowWidth)/2+(i%columns)*(width+area.columnGap),y=area.y+row*(height+area.rowGap);
    return {x,y,width:cardWidth,height,fullWidth:false,copy:roadmapCardMetrics(chapter.title,chapter.outcome,cardWidth,height)};
   });
   return {columns,rows,cards};
  }catch{
   // A wider grid may fit the actual copy; typography always keeps its readable scale.
  }
 }
 throw Error('Complete roadmap cannot fit readably in one frame; shorten chapter copy or consolidate the outline, never paginate or shrink the text');
};

/** One persistent overview, sourced from navigation; cues emphasize rather than hide entries. */
export const VideoRoadmap:React.FC<{frame:number;from:number;durationInFrames:number;chapters:readonly NavigationChapter[];revealFrames:readonly number[];heading?:string}>=({frame,from,durationInFrames,chapters,revealFrames,heading='OUR JOURNEY'})=>{
 const gradientId=`roadmap-ordinal-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 if(!chapters.length||chapters.length!==revealFrames.length)throw Error('Roadmap needs chapters and matching reveal cues');
 const local=frame-from,layout=useMemo(()=>roadmapLayout(chapters),[chapters]);
 return <SceneCanvas id="video-roadmap" frame={frame} entranceAt={from} headingAt={from} scene="video-roadmap" heading={heading}>
  <g data-video-roadmap="true" data-roadmap-overview="all-chapters" data-roadmap-columns={layout.columns} style={{'--roadmap-ordinal-fill':`url(#${gradientId})`} as React.CSSProperties}>
   <defs><linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
    {design.ordinalGradient.map((color,index)=><stop key={color} offset={`${index*50}%`} stopColor={color}/>)}
   </linearGradient></defs>
   {chapters.map((chapter,i)=>{
    const {x,y,width,height,fullWidth,copy}=layout.cards[i];
    const focus=reveal(local,revealFrames[i],12)*(1-reveal(local,revealFrames[i+1]??durationInFrames,12));
    return <g key={chapter.id} data-roadmap-chapter={chapter.id} data-roadmap-full-width={fullWidth||undefined} opacity="1" transform={`translate(${x} ${y})`}>
     <rect x="0" y="0" width={width} height={height} rx="14" fill={design.face} stroke={design.border}/>
     <rect data-roadmap-focus="true" x="0" y="0" width={width} height={height} rx="14" fill="none" stroke={design.focus} strokeWidth="1.5" opacity={focus*.55}/>
     <text data-roadmap-ordinal="true" x={copy.ordinalX} y={copy.ordinalY} textAnchor="middle" fill={`url(#${gradientId})`} fontSize={copy.ordinalSize} fontWeight="700">{String(i+1).padStart(2,'0')}</text>
     <line data-roadmap-divider="true" x1={copy.dividerX} x2={copy.dividerX} y1={copy.dividerTop} y2={copy.dividerBottom} stroke={design.divider} strokeWidth="1"/>
     {copy.titleLines.map((line,j)=><text data-roadmap-title="true" key={j} x={copy.textX} y={copy.titleY+j*copy.titleLine} fill={design.title} fontSize={copy.titleSize} fontWeight="700">{line}</text>)}
     {copy.outcomeLines.map((line,j)=><text data-roadmap-outcome="true" key={j} x={copy.textX} y={copy.outcomeY+j*copy.outcomeLine} fill={design.outcome} fontSize={copy.outcomeSize}>{line}</text>)}
    </g>;
   })}
  </g>
  <ChapterProgress frame={frame} duration={chapters.at(-1)!.to} chapters={chapters} navigation={{chapters}}/>
 </SceneCanvas>;
};
