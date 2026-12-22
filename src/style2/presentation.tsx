import {chapterProgressDesign as progressDesign} from './tokens';
import {navigationAt,type ChapterNavigation} from './navigation';
import cardTextWidths from './card-text-widths.json';
import {TemplateIcon,type CardTemplate,type TemplateIconKind} from './templates';
import React,{useId} from 'react';
import {palette as C,mixColor,visualDefaults,sceneDesign,completePromptDesign,type Point} from './tokens';
import {reveal} from './motion';
import {useEntrance} from './staging';
import {cardTextOpacityAt,singleIdeaTiming,type CardTextTiming} from './textTiming';
import {textBounds} from './layout';

/** Arial advance metrics for the actual card weights; wrapping remains conservative. */
export const cardLineWidth=(line:string,size:number,bold=false)=>{
 const widths:Record<string,number>=bold?cardTextWidths.bold:cardTextWidths.regular;
 return [...line].reduce((sum,char)=>sum+(widths[char]??.85),0)*size;
};

export const raisedCardMetrics=(title:string,lines:readonly string[],width:number,textSize=27,lineHeight=47,bodyTop=100,template:CardTemplate='glass')=>{
 const displayTitle=template==='step'?title.replace(/^\d+\s*[�.:-]\s*/, ''):title;
 const reservedLeft=template==='icon-row'?108:template==='step'?78:28;
 const titleSize=template==='icon-row'?28:32;
 const textWidth=width-reservedLeft-28;
 const titles=wrapPrompt(displayTitle,textWidth,titleSize),body=lines.flatMap(line=>line.trim()?wrapPrompt(line,textWidth,textSize):['']);
 const measuredTextWidth=Math.min(textWidth,Math.max(0,...titles.map(line=>cardLineWidth(line,titleSize,true)),...body.map(line=>cardLineWidth(line,textSize))));
 const groupWidth=80+measuredTextWidth;
 const iconLeft=(width-groupWidth)/2;
 const textLeft=template==='icon-row'?iconLeft+80:reservedLeft;
 const first=bodyTop+(titles.length-1)*34;
 return {titles,body,first,textLeft,iconLeft,groupWidth,titleSize,height:Math.max(template==='icon-row'?132:80+lines.length*lineHeight,first+(body.length-1)*lineHeight+28)};
};

/** Default front-facing dark glass information card. */
export const RaisedCard:React.FC<{x:number;y:number;width:number;title:string;lines:readonly string[];accent?:string;active?:boolean;emphasis?:number;height?:number;textSize?:number;lineHeight?:number;bodyTop?:number;enterAt?:number;order?:number;template?:CardTemplate;icon?:TemplateIconKind;textTiming?:CardTextTiming}>=({x,y,width,title,lines,template='glass',icon='data',accent=C.cyan,active=false,emphasis=active?1:0,height,textSize=27,lineHeight=47,bodyTop=100,enterAt,order=0,textTiming})=>{
 const entrance=useEntrance(enterAt,order);
 const together=lines.length===1&&textTiming!==undefined;
 const textOpacity=cardTextOpacityAt(together?singleIdeaTiming(textTiming):textTiming);
 const id=`card-${useId().replace(/:/g,'')}`;
 const {titles,body,first,textLeft,iconLeft,groupWidth,titleSize,height:measuredHeight}=raisedCardMetrics(title,lines,width,textSize,lineHeight,bodyTop,template);
 const h=height??measuredHeight;
 // Center the complete measured text stack against the icon, including wrapped lines.
 const textTop=43-titleSize*.8;
 const textBottom=first+(body.length-1)*lineHeight+textSize*.22;
 const textOffset=template==='icon-row'?(h-textBottom-textTop)/2:0;
 return <g data-card={title} data-card-material="dark-glass" data-card-template={template} data-card-content-x={template==='icon-row'?x+iconLeft:undefined} data-card-content-width={template==='icon-row'?groupWidth:undefined} data-card-active={active} data-card-reveal={together?'together':'staged'} opacity={(together?textOpacity.body:entrance.opacity)*(.42+.58*emphasis)} transform={`translate(0 ${together?0:entrance.y})`}>
  <defs>
   <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1C263F" stopOpacity=".96"/><stop offset=".55" stopColor="#151E34" stopOpacity=".96"/><stop offset="1" stopColor="#111A2D" stopOpacity=".96"/></linearGradient>
  </defs>
  <rect data-card-face="true" x={x} y={y} width={width} height={h} rx="20" fill={`url(#${id})`} stroke="#52617C" strokeOpacity={.3+.1*emphasis} strokeWidth="1.2"/>
  {template==='status'&&<path d={`M${x+4} ${y+18} V${y+h-18}`} stroke={accent} strokeWidth="5" strokeLinecap="round"/>}
  {template==='icon-row'&&<TemplateIcon kind={icon} x={x+iconLeft} y={y+(h-52)/2} size={52} accent="#22BDF2"/>}
  {template==='step'&&<g><rect x={x+20} y={y+19} width="42" height="42" rx="8" fill="#075A9D" stroke={accent}/><text x={x+41} y={y+48} textAnchor="middle" fontSize="25" fontWeight="700">{String(order+1).padStart(2,'0')}</text></g>}
  {titles.map((line,i)=><text data-card-title="true" key={i} x={x+textLeft} y={y+textOffset+(template==='icon-row'?43:48)+i*34} fill={template==='icon-row'?'#22BDF2':'white'} fontSize={template==='icon-row'?titleSize:31} fontWeight="700" opacity={textTiming&&!together?textOpacity.title:undefined}>{line}</text>)}
  {body.map((line,i)=><text data-card-body="true" key={i} x={x+textLeft} y={y+textOffset+first+i*lineHeight} fill={visualDefaults.cardText} fontSize={textSize} fontWeight="500" opacity={textTiming&&!together?textOpacity.body:undefined}>{line}</text>)}
 </g>;
};

/** One bounded takeaway, using the shared card material and spacing. */
export const TakeawayCard:React.FC<{x:number;y:number;width:number;title:string;summary:string;accent?:string;template?:CardTemplate;icon?:TemplateIconKind;textTiming?:CardTextTiming}>=({x,y,width,title,summary,accent=C.cyan,template='icon-row',icon='result',textTiming})=>(
 <RaisedCard x={x} y={y} width={width} title={title} lines={[summary]} accent={accent}
   template={template} icon={icon} textTiming={textTiming} active emphasis={1} textSize={27} lineHeight={34} bodyTop={76}/>
);

export const wrapPrompt=(prompt:string,width:number,size:number,display=false)=>{
  const lines:string[]=[];
  for(const paragraph of prompt.trim().split(/\n\s*\n/)){
    let line='';
    for(const word of paragraph.split(/\s+/)){
      const next=line?`${line} ${word}`:word;
      if(line&&textBounds(next,{x:0,y:0},size,display?'display':'body').width>width){lines.push(line);line=word;}else line=next;
    }
    if(line)lines.push(line);
    lines.push('');
  }
  return lines.slice(0,-1);
};

import {useStageTiming} from './staging';

export type PromptVariant={language:string;prompt:string;title?:string;accent?:string};
export const HOT_PROMPT_LANGUAGES=['TypeScript / Node.js','Python','Go','Java / Spring','Rust'] as const;

/** One stable screenshot-ready card per prompt; cycles cleanly across 3-5 hot languages when variants are supplied. */
export const CompletePrompt:React.FC<{prompt?:string;variants?:readonly PromptVariant[];title?:string;activeIndex?:number;framesPerVariant?:number}>=({prompt='',variants,title='AI Agent Implementation Prompt',activeIndex,framesPerVariant=180})=>{
  const {frame,origin}=useStageTiming();
  const list:readonly PromptVariant[]=variants&&variants.length?variants:[{language:'Universal',prompt,title}];
  const idx=activeIndex!==undefined?Math.max(0,Math.min(list.length-1,activeIndex)):Number.isFinite(frame)?Math.floor(Math.max(0,frame-origin)/framesPerVariant)%list.length:0;
  const active=list[idx];
  const width=1800,x=60,y=list.length>1?325:280,height=list.length>1?645:690;
  // The old prompt-only API preserves legacy productions. Official chapters supply variants.
  const layout=variants?.length
    ? {...completePromptDesign,lines:wrapPrompt(active.prompt,width-64,completePromptDesign.textSize)}
    : [{textSize:22,lineHeight:29},{textSize:21,lineHeight:24},{textSize:20,lineHeight:20}]
      .map(style=>({...style,bodyTop:80,bottomPadding:18,lines:wrapPrompt(active.prompt,width-64,style.textSize)}))
      .find(style=>style.bodyTop+Math.max(0,style.lines.length-1)*style.lineHeight+style.textSize+18<=height);
  if(!layout)throw Error('Full prompt exceeds the readable single-card layout; revise prompt length, do not clip text or shrink type.');
  const {textSize,lineHeight,bodyTop,bottomPadding,lines}=layout;
  const cardTitle=active.title??`${title}${list.length>1?` · ${active.language}`:''}`;
  const metrics=raisedCardMetrics(cardTitle,lines,width,textSize,lineHeight,bodyTop);
  const bottom=metrics.first+Math.max(0,metrics.body.length-1)*lineHeight+textSize*.28;
  if(variants?.length&&(bottom+bottomPadding>height||metrics.body.some(line=>cardLineWidth(line,textSize)>width-56)||metrics.titles.some(line=>cardLineWidth(line,metrics.titleSize,true)>width-56)))throw Error('Full prompt exceeds the readable single-card layout; revise prompt length, do not clip text or shrink type.');
  return <g data-full-prompt="true" data-prompt-language={active.language} data-prompt-count={list.length}>
    {list.length>1&&<g data-prompt-languages="true">
      {list.map((v,i)=>{
        const tabW=Math.min(330,Math.floor((width-(list.length-1)*14)/list.length)),tabX=x+i*(tabW+14),isCurrent=i===idx;
        return <g key={v.language} data-prompt-tab={v.language} data-active={isCurrent}>
          <rect x={tabX} y={272} width={tabW} height="40" rx="12" fill={isCurrent?'#193B62':'#11233D'} stroke={isCurrent?(v.accent??C.cyan):'#50739B'} strokeWidth={isCurrent?2:1.2}/>
          <text x={tabX+tabW/2} y="299" textAnchor="middle" fill={isCurrent?'#FFFFFF':C.muted} fontSize="19" fontWeight={isCurrent?'700':'500'}>{v.language}</text>
        </g>;
      })}
    </g>}
    <RaisedCard x={x} y={y} width={width} height={height} title={cardTitle} lines={lines} accent={active.accent??C.cyan} active textSize={textSize} lineHeight={lineHeight} bodyTop={bodyTop}/>
  </g>;
};

export type PlatformExample={name:string;mark:string;color:string;iconSrc?:string};
/** Named examples are episode data, never shared role-to-vendor mappings. */
export const PlatformExamples:React.FC<{anchor:Point;owner:string;examples:readonly PlatformExample[];offsetY?:number;hasSubtitle?:boolean}>=({anchor,owner,examples,offsetY=56,hasSubtitle=false})=>{
  const widths=examples.map(e=>textBounds(e.name,{x:0,y:0},20).width+54),total=widths.reduce((a,b)=>a+b,0)+(examples.length-1)*10;
  let x=anchor.x-total/2;
  return <g data-platform-owner={owner}>
    <path d={`M${anchor.x} ${anchor.y+(hasSubtitle?48:18)} V${anchor.y+offsetY-22}`} fill="none" stroke={C.edge} strokeWidth="2"/>
    <text x={anchor.x} y={anchor.y+offsetY} textAnchor="middle" fill={C.muted} fontSize="20" fontWeight="500">Examples · illustrative roles</text>
    {examples.map((e,i)=>{const left=x;x+=widths[i]+10;return <g key={e.name}>
      <rect x={left} y={anchor.y+offsetY+12} width={widths[i]} height="42" rx="12" fill="#EFF7FF" stroke="#AAC9EA" strokeWidth="1.5"/>
      {e.iconSrc?<image href={e.iconSrc} x={left+7} y={anchor.y+offsetY+19} width="28" height="28"/>:<g>
        <rect x={left+7} y={anchor.y+offsetY+19} width="28" height="28" rx="7" fill={e.color}/>
        <text x={left+21} y={anchor.y+offsetY+39} fontSize="16" fontWeight="800" textAnchor="middle" fill="white">{e.mark}</text>
      </g>}
      <text x={left+43} y={anchor.y+offsetY+40} fontSize="20" fontWeight="700" fill="#193958">{e.name}</text>
    </g>;})}
  </g>;
};

/** Fixed footer lane; episode content never chooses its own progress-bar y. */
export const ChapterProgress:React.FC<{frame:number;duration:number;chapters:readonly {from:number;title:string}[];navigation?:ChapterNavigation}>=({frame,duration,chapters,navigation})=>{
  const gradientId=`chapter-progress-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`,activeFill=`url(#${gradientId})`;
  const sequence=navigation?.chapters??chapters;
  if(!sequence.length)return null;
  const state=navigation?navigationAt(navigation.chapters,frame):undefined;
  const active=navigation?(state?state.index-1:-1):frame>=duration?-1:chapters.reduce((latest,c,i)=>frame>=c.from?i:latest,-1);
  const gap=20,width=Math.min(96,(1760-(sequence.length-1)*gap)/sequence.length),total=sequence.length*width+(sequence.length-1)*gap,startX=(1920-total)/2;
  if(width<=0)throw Error('Too many chapters for the progress lane');
  const segments=sequence.map((c,i)=>{
    const end='to' in c?Number(c.to):(sequence[i+1]?.from??duration);
    const status=active<0?(frame>=end?'completed':'upcoming'):i<active?'completed':i===active?'current':'upcoming';
    const fraction=status==='completed'?1:status==='current'?Math.max(0,Math.min(1,(frame-c.from)/Math.max(1,end-c.from))):0;
    const x=startX+i*(width+gap),height=status==='current'?progressDesign.currentHeight:status==='completed'?progressDesign.completedHeight:progressDesign.upcomingHeight;
    const y=progressDesign.centerY-height/2,head=x+width*fraction;
    return {status,fraction,x,height,y,head};
  });
  // Only painted progress participates: do not put Cyan inside an unfilled chapter gap.
  const gradientEnd=Math.max(startX+1e-6,...segments.filter(segment=>segment.fraction>0).map(segment=>segment.head));
  return <g data-region="progress-footer">
    <defs><linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1={startX} x2={gradientEnd} y1={progressDesign.centerY} y2={progressDesign.centerY}>
      {progressDesign.activeGradient.map((color,i)=><stop key={i} offset={`${i/(progressDesign.activeGradient.length-1)*100}%`} stopColor={color}/>)}
    </linearGradient></defs>
    <rect x="0" y="995" width="1920" height="85" fill="#0B172B" fillOpacity="0.88"/>
    {segments.map(({status,fraction,x,height,y},i)=>{
      return <g key={i} data-chapter-state={status} data-chapter-progress={fraction}>
       <rect x={x} y={y} width={width} height={height} rx={height/2}
        fill={status==='current'?progressDesign.currentTrack:status==='completed'?activeFill:progressDesign.upcoming}
        stroke={status==='current'?progressDesign.currentBorder:'none'} strokeWidth={status==='current'?1.5:0}/>
       {status==='current'&&<>
        <rect data-progress-fill="true" x={x} y={y} width={width*fraction} height={height} rx={height/2} fill={activeFill}/>
       </>}
      </g>;
    })}

  </g>;
};

/** Frame-bounded ink dissolve/slide; legacy callers keep their existing transition windows. */
export const SceneTransition:React.FC<{frame:number;boundary:number;chapter?:boolean}>=({frame,boundary,chapter=false})=>{
 const local=frame-boundary,id=`transition-${useId().replace(/:/g,'')}`;
 if(local < -9||local>10)return null;
 const cover=local<0?reveal(local,-9,9):1-reveal(local,0,10);
 return <g data-transition={chapter?'chapter':'scene'} pointerEvents="none" opacity={cover}>
  <defs><linearGradient id={id}><stop stopColor={C.bg}/><stop offset=".7" stopColor="#0B1426"/><stop offset="1" stopColor="#172E59"/></linearGradient></defs>
  <rect width="1920" height="995" fill={`url(#${id})`}/>
  <path d={`M${-150+(local+9)*115} 0 l-120 995`} stroke={C.cyan} strokeOpacity={chapter ? .13 : .07} strokeWidth="180"/>
 </g>;
};
/** Backwards-compatible API; timing/audio conventions are unchanged. */
export const MechanicalTransition=SceneTransition;
