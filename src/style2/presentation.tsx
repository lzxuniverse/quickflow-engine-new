import {TemplateIcon,type CardTemplate,type TemplateIconKind} from './templates';
import React,{useId} from 'react';
import {palette as C,mixColor,visualDefaults,sceneDesign,type Point} from './tokens';
import {reveal} from './motion';
import {useEntrance} from './staging';
import {textBounds} from './layout';

export const raisedCardMetrics=(title:string,lines:readonly string[],width:number,textSize=27,lineHeight=47,bodyTop=100,template:CardTemplate='glass')=>{
 const displayTitle=template==='step'?title.replace(/^\d+\s*[�.:-]\s*/, ''):title;
 const titles=wrapPrompt(displayTitle,width-(template==='icon-row'||template==='step'?108:58),32),body=lines.flatMap(line=>line.trim()?wrapPrompt(line,width-58,textSize):['']);
 const first=bodyTop+(titles.length-1)*34;
 return {titles,body,first,height:Math.max(80+lines.length*lineHeight,first+(body.length-1)*lineHeight+24)};
};

/** Default front-facing dark glass information card. */
export const RaisedCard:React.FC<{x:number;y:number;width:number;title:string;lines:readonly string[];accent?:string;active?:boolean;emphasis?:number;height?:number;textSize?:number;lineHeight?:number;bodyTop?:number;enterAt?:number;order?:number;template?:CardTemplate;icon?:TemplateIconKind}>=({x,y,width,title,lines,template='glass',icon='data',accent=C.cyan,active=false,emphasis=active?1:0,height,textSize=27,lineHeight=47,bodyTop=100,enterAt,order=0})=>{
 const entrance=useEntrance(enterAt,order);
 const id=`card-${useId().replace(/:/g,'')}`;
 const {titles,body,first,height:measuredHeight}=raisedCardMetrics(title,lines,width,textSize,lineHeight,bodyTop,template);
 const h=height??measuredHeight;
 return <g data-card={title} data-card-material="dark-glass" data-card-template={template} data-card-active={active} opacity={entrance.opacity*(.42+.58*emphasis)} transform={`translate(0 ${entrance.y})`}>
  <defs>
   <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#22416B" stopOpacity=".72"/><stop offset=".55" stopColor="#132846" stopOpacity=".66"/><stop offset="1" stopColor="#1B3C64" stopOpacity=".74"/></linearGradient>
   <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={accent}/><stop offset=".5" stopColor="#8FD4FF"/><stop offset="1" stopColor={C.violet}/></linearGradient>
  </defs>
  <rect data-card-face="true" x={x} y={y} width={width} height={h} rx="20" fill={`url(#${id})`} stroke={active?`url(#${id}-edge)`:'#4A6E99'} strokeOpacity={.55+.35*emphasis} strokeWidth={1.25+.75*emphasis}/>
  <path d={`M${x+22} ${y+1.5} H${x+width-22}`} stroke="#DDF7FF" strokeOpacity={active ? 0.45 : 0.2} strokeWidth="1.5"/>
  {template==='status'&&<path d={`M${x+4} ${y+18} V${y+h-18}`} stroke={accent} strokeWidth="5" strokeLinecap="round"/>}
  {template==='icon-row'&&<TemplateIcon kind={icon} x={x+24} y={y+23} size={34} accent={accent}/>}
  {template==='step'&&<g><rect x={x+20} y={y+19} width="42" height="42" rx="8" fill="#075A9D" stroke={accent}/><text x={x+41} y={y+48} textAnchor="middle" fontSize="25" fontWeight="700">{String(order+1).padStart(2,'0')}</text></g>}
  {titles.map((line,i)=><text key={i} x={x+(template==='icon-row'||template==='step'?78:28)} y={y+48+i*34} fill="white" fontSize="31" fontWeight="700">{line}</text>)}
  {body.map((line,i)=><text key={i} x={x+28} y={y+first+i*lineHeight} fill={visualDefaults.cardText} fontSize={textSize} fontWeight="500">{line}</text>)}
 </g>;
};

/** One bounded takeaway, using the shared card material and spacing. */
export const TakeawayCard:React.FC<{x:number;y:number;width:number;title:string;summary:string;accent?:string;template?:CardTemplate;icon?:TemplateIconKind}>=({x,y,width,title,summary,accent=C.cyan,template='icon-row',icon='result'})=>(
 <RaisedCard x={x} y={y} width={width} title={title} lines={[summary]} accent={accent}
   template={template} icon={icon} active emphasis={1} textSize={28} lineHeight={34} bodyTop={86}/>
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
  const width=1800,x=60,y=list.length>1?325:280,height=list.length>1?645:690,size=22,lineHeight=29;
  const bodyTop=80;
  const candidates=[{size,lineHeight},{size:21,lineHeight:24},{size:20,lineHeight:20}];
  const layout=candidates.map(c=>({...c,lines:wrapPrompt(active.prompt,width-64,c.size)}))
    .find(c=>bodyTop+Math.max(0,c.lines.length-1)*c.lineHeight+c.size+18<=height);
  if(!layout)throw Error('Full prompt exceeds the readable single-card layout; revise prompt length, do not clip text.');
  const {lines,size:effectiveSize,lineHeight:effectiveLineHeight}=layout;
  const cardTitle=active.title??`${title}${list.length>1?` · ${active.language}`:''}`;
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
    <RaisedCard x={x} y={y} width={width} height={height} title={cardTitle} lines={lines} accent={active.accent??C.cyan} active textSize={effectiveSize} lineHeight={effectiveLineHeight} bodyTop={bodyTop}/>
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
export const ChapterProgress:React.FC<{frame:number;duration:number;chapters:readonly {from:number;title:string}[]}>=({frame,duration,chapters})=>{
  const active=chapters.reduce((latest,c,i)=>frame>=c.from?i:latest,0),width=96,gap=20,total=chapters.length*width+(chapters.length-1)*gap,startX=(1920-total)/2;
  return <g data-region="progress-footer">
    <rect x="0" y="995" width="1920" height="85" fill="#0B172B" fillOpacity="0.88"/>
    {chapters.map((c,i)=>{const fill=i<active?1:i===active?Math.max(0,Math.min(1,(frame-c.from)/((chapters[i+1]?.from??duration)-c.from))):0;return <g key={i}>
      <rect x={startX+i*(width+gap)} y="1028" width={width} height="6" rx="3" fill="#3B5D80"/>
      <rect x={startX+i*(width+gap)} y="1028" width={width*(i===active?1:fill)} height="6" rx="3" fill={C.cyan}/>
    </g>;})}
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
