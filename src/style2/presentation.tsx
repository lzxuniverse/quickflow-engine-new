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
 const displayTitle=template==='step'?title.replace(/^\d+\s*[·.:-]\s*/, ''):title;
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

export type PromptVariant={language:string;prompt:string;title?:string;accent?:string;paragraphs?:readonly string[];highlightTerms?:readonly string[]};
export const HOT_PROMPT_LANGUAGES=['TypeScript / Node.js','Python','Go','Java / Spring','Rust'] as const;

/** Presentation-only accents preserve every character; no topic-specific parser or copy rewrite. */
export const promptTextRuns=(line:string,terms?:readonly string[])=>{
  const code=/https?:\/\/[^\s]+|`[^`]+`|\b[a-zA-Z][a-zA-Z0-9]*(?:_[a-zA-Z0-9]+)+\b|\b[a-z]+(?:[A-Z][a-zA-Z0-9]*)+\b|\b[a-zA-Z][\w]*(?:\/[a-zA-Z][\w]*)+\b|\b(?:true|false|null)\b/g;
  const selected=terms?.filter(Boolean).slice().sort((a,b)=>b.length-a.length).map(term=>`\\b${term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}\\b`);
  const pattern=terms?new RegExp(`https?:\\/\\/[^\\s]+${selected?.length?'|'+selected.join('|'):''}`,'g'):code;
  const runs:{text:string;kind:'text'|'instruction'|'identifier'|'literal'|'reference';bold:boolean}[]=[];
  let from=0;
  for(const match of line.matchAll(pattern)){
    const start=match.index!;
    if(start>from)runs.push({text:line.slice(from,start),kind:'text',bold:false});
    const text=match[0];
    const kind=/^https?:/.test(text)?'reference':/^(Build|Use|Inspect|Expose|Add|Test|Provide|Run|Never|never)$/.test(text)?'instruction':/^(?:[a-zA-Z]+:)?(true|false|null|[A-Z][A-Z0-9_-]+|\d+(?:-\d+)*)$/.test(text)?'literal':'identifier';
    runs.push({text,kind,bold:kind==='instruction'});
    from=start+text.length;
  }
  if(from<line.length)runs.push({text:line.slice(from),kind:'text',bold:false});
  return runs;
};

/** Fit complete authored paragraphs in the existing reserved area without reducing type. */
export const promptComposerLayout=(variant:PromptVariant,count:number)=>{
  const d=completePromptDesign,normalize=(s:string)=>s.replace(/\s+/g,' ').trim();
  const paragraphs=variant.paragraphs??variant.prompt.trim().split(/\n\s*\n/);
  if(paragraphs.some(p=>!p.trim())||normalize(paragraphs.join(' '))!==normalize(variant.prompt))throw Error('Prompt paragraphs must preserve the complete canonical copy.');
  const textWidth=d.width-2*(d.shellPadding+d.padding);
  const rows:{text:string;paragraph:number;baseline:number}[]=[];
  let baseline=d.padding+d.textSize*1.12;
  paragraphs.forEach((paragraph,index)=>{
    if(index)baseline+=d.paragraphGap;
    wrapPrompt(paragraph,textWidth,d.textSize).forEach(text=>{
      if(rows.length)baseline+=d.lineHeight;
      if(promptTextRuns(text,variant.highlightTerms).reduce((sum,run)=>sum+cardLineWidth(run.text,d.textSize,run.bold),0)>textWidth)throw Error('Full prompt exceeds the readable single-card layout; do not clip text or shrink type.');
      rows.push({text,paragraph:index,baseline});
    });
  });
  const needed=d.headerHeight+baseline+d.textSize*.28+d.padding+d.footerHeight;
  const y=Math.min(d.preferredY,d.bottom-needed),height=d.bottom-y;
  if(y<d.minY)throw Error('Full prompt exceeds the readable single-card layout; revise paragraph grouping or copy, do not clip text or shrink type.');
  const input={x:d.x+d.shellPadding,y:y+d.headerHeight,width:d.width-2*d.shellPadding,height:height-d.headerHeight-d.footerHeight};
  const tabWidth=(d.width-(count-1)*d.tabGap)/count;
  if(!(count>0)||tabWidth<160)throw Error('Prompt language tabs exceed the reserved width.');
  return {x:d.x,y,width:d.width,height,input,rows,textWidth,tabWidth,tabY:y-d.tabPanelGap-d.tabHeight};
};

/** One stable screenshot-ready card per prompt; cycles cleanly across 3-5 hot languages when variants are supplied. */
export const CompletePrompt:React.FC<{prompt?:string;variants?:readonly PromptVariant[];title?:string;activeIndex?:number;framesPerVariant?:number}>=({prompt='',variants,title='AI Agent Implementation Prompt',activeIndex,framesPerVariant=180})=>{
  const {frame,origin}=useStageTiming();
  const list:readonly PromptVariant[]=variants&&variants.length?variants:[{language:'Universal',prompt,title}];
  const idx=activeIndex!==undefined?Math.max(0,Math.min(list.length-1,activeIndex)):Number.isFinite(frame)?Math.floor(Math.max(0,frame-origin)/framesPerVariant)%list.length:0;
  const active=list[idx];
  const width=1800,x=60,y=list.length>1?325:280,height=list.length>1?645:690;
  if(variants?.length){
    const d=completePromptDesign,accent=active.accent??d.accent;
    const {x,y,width,height,input,rows,tabWidth,tabY}=promptComposerLayout(active,list.length);
    const heading=active.title??title;
    if(cardLineWidth(heading,26,true)>width-340)throw Error('Prompt composer heading exceeds its reserved toolbar width.');
    return <g data-full-prompt="true" data-prompt-composer="agent-input" data-prompt-language={active.language} data-prompt-count={list.length}>
      {list.length>1&&<g data-prompt-languages="true">{list.map((v,i)=>{
        const tabW=tabWidth,tabX=x+i*(tabW+d.tabGap),selected=i===idx;
        return <g key={v.language} data-prompt-tab={v.language} data-active={selected}>
          <rect x={tabX} y={tabY} width={tabW} height={d.tabHeight} rx="12" fill={selected?d.toolbar:d.input} stroke={selected?accent:d.border} strokeWidth={selected?2:1}/>
          <text x={tabX+tabW/2} y={tabY+27} textAnchor="middle" fill={selected?'#FFFFFF':d.muted} fontSize="19" fontWeight={selected?'700':'500'}>{v.language}</text>
        </g>;
      })}</g>}
      <rect data-card-face="true" x={x} y={y} width={width} height={height} rx="24" fill={d.shell} stroke={d.border} strokeWidth="1.5"/>
      <g data-composer-header="true">
        <rect x={x+24} y={y+18} width="32" height="32" rx="9" fill={d.toolbar} stroke={d.border}/>
        <path d={`M${x+32} ${y+34} h16 M${x+40} ${y+26} v16`} stroke={accent} strokeWidth="2" strokeLinecap="round"/>
        <text x={x+72} y={y+42} fill="#F2F6FC" fontSize="26" fontWeight="600">{heading}</text>
        <text x={x+width-28} y={y+40} textAnchor="end" fill={d.muted} fontSize="20" fontWeight="600">AI AGENT / PROMPT</text>
      </g>
      <rect data-composer-input="true" {...input} rx="18" fill={d.input} stroke={d.border} strokeWidth="1"/>
      {rows.map((row,i)=><text data-card-body="true" data-prompt-paragraph={row.paragraph} key={i} x={input.x+d.padding} y={input.y+row.baseline} fill={d.text} fontSize={d.textSize} fontWeight="400">{promptTextRuns(row.text,active.highlightTerms).map((run,j)=><tspan key={j} data-prompt-token={run.kind} fill={run.kind==='text'?d.text:d[run.kind]} fontWeight={run.bold?600:400} textDecoration={run.kind==='reference'?'underline':undefined}>{run.text}</tspan>)}</text>)}
      <g data-composer-toolbar="true" aria-label="Illustrative AI agent composer controls">
        <circle cx={x+44} cy={y+height-38} r="18" fill={d.toolbar} stroke={d.border}/>
        <path d={`M${x+36} ${y+height-38} h16 M${x+44} ${y+height-46} v16`} stroke={d.muted} strokeWidth="2" strokeLinecap="round"/>
        <rect x={x+78} y={y+height-56} width="128" height="36" rx="18" fill={d.toolbar} stroke={d.border}/>
        <text x={x+96} y={y+height-31} fill={d.text} fontSize="21" fontWeight="500">Agent</text>
        <path d={`M${x+174} ${y+height-41} l5 5 5 -5`} fill="none" stroke={d.muted} strokeWidth="2"/>
        <circle cx={x+width-245} cy={y+height-38} r="4" fill={accent}/>
        <text x={x+width-230} y={y+height-31} fill={d.muted} fontSize="20">Prompt ready</text>
        <rect x={x+width-66} y={y+height-60} width="44" height="44" rx="14" fill={accent}/>
        <path d={`M${x+width-44} ${y+height-27} v-20 m-8 8 8 -8 8 8`} fill="none" stroke={d.input} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </g>;
  }
  // Preserve the prompt-only primitive used by older productions.
  const layout=[{textSize:22,lineHeight:29},{textSize:21,lineHeight:24},{textSize:20,lineHeight:20}]
    .map(style=>({...style,lines:wrapPrompt(active.prompt,width-64,style.textSize)}))
    .find(style=>80+Math.max(0,style.lines.length-1)*style.lineHeight+style.textSize+18<=height);
  if(!layout)throw Error('Full prompt exceeds the readable single-card layout; revise prompt length, do not clip text or shrink type.');
  return <g data-full-prompt="true" data-prompt-language={active.language} data-prompt-count={list.length}>
    <RaisedCard x={x} y={y} width={width} height={height} title={active.title??title} lines={layout.lines} accent={active.accent??C.cyan} active textSize={layout.textSize} lineHeight={layout.lineHeight} bodyTop={80}/>
  </g>;
};

export type PlatformExample={name:string;mark:string;color:string;iconSrc?:string};
/** Named examples are episode data, never shared role-to-vendor mappings. */
export const PlatformExamples:React.FC<{anchor:Point;owner:string;examples:readonly PlatformExample[];offsetY?:number;hasSubtitle?:boolean}>=({anchor,owner,examples,offsetY=56,hasSubtitle=false})=>{
  const widths=examples.map(e=>textBounds(e.name,{x:0,y:0},20).width+54),total=widths.reduce((a,b)=>a+b,0)+(examples.length-1)*10;
  let x=anchor.x-total/2;
  return <g data-platform-owner={owner}>
    <path d={`M${anchor.x} ${anchor.y+(hasSubtitle?48:18)} V${anchor.y+offsetY-22}`} fill="none" stroke={C.edge} strokeWidth="2"/>
    <text x={anchor.x} y={anchor.y+offsetY} textAnchor="middle" fill={C.muted} fontSize="20" fontWeight="500">Examples Â· illustrative roles</text>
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
