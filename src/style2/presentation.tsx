import React,{useId} from 'react';
import {palette as C,mixColor,visualDefaults,sceneDesign,type Point} from './tokens';
import {reveal} from './motion';
import {useEntrance} from './staging';
import {textBounds} from './layout';

/** Default front-facing dark glass information card. */
export const RaisedCard:React.FC<{x:number;y:number;width:number;title:string;lines:readonly string[];accent?:string;active?:boolean;height?:number;textSize?:number;lineHeight?:number;enterAt?:number;order?:number}>=({x,y,width,title,lines,accent=C.cyan,active=false,height,textSize=27,lineHeight=47,enterAt,order=0})=>{
 const entrance=useEntrance(enterAt,order);
 const id=`card-${useId().replace(/:/g,'')}`;
 const titles=wrapPrompt(title,width-58,32),body=lines.flatMap(line=>line.trim()?wrapPrompt(line,width-58,textSize):['']);
 const first=100+(titles.length-1)*34,h=height??Math.max(80+lines.length*lineHeight,first+(body.length-1)*lineHeight+30);
 return <g data-card={title} data-card-material="dark-glass" data-card-active={active} opacity={entrance.opacity} transform={`translate(0 ${entrance.y})`}>
  <defs>
   <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#22416B" stopOpacity=".72"/><stop offset=".55" stopColor="#132846" stopOpacity=".66"/><stop offset="1" stopColor="#1B3C64" stopOpacity=".74"/></linearGradient>
   <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={accent}/><stop offset=".5" stopColor="#8FD4FF"/><stop offset="1" stopColor={C.violet}/></linearGradient>
  </defs>
  <rect data-card-depth="back" x={x+8} y={y-6} width={width} height={h} rx="20" fill={accent} fillOpacity={active ? 0.09 : 0.05} stroke={accent} strokeOpacity={active ? 0.35 : 0.22} strokeWidth="1"/>
  <rect data-card-face="true" x={x} y={y} width={width} height={h} rx="20" fill={`url(#${id})`} stroke={active?`url(#${id}-edge)`:'#759ECF'} strokeOpacity={active ? 0.95 : 0.72} strokeWidth={active?2.2:1.5}/>
  <path d={`M${x+22} ${y+2} H${x+width-22}`} stroke="#DDF7FF" strokeOpacity={active ? 0.55 : 0.28} strokeWidth="2"/>
  <path d={`M${x+2} ${y+22} V${y+h-22}`} stroke={accent} strokeOpacity={active ? 0.45 : 0.2} strokeWidth="1.5"/>
  {titles.map((line,i)=><text key={i} x={x+28} y={y+48+i*34} fill="white" fontSize="31" fontWeight="700">{line}</text>)}
  {body.map((line,i)=><text key={i} x={x+28} y={y+first+i*lineHeight} fill={visualDefaults.cardText} fontSize={textSize} fontWeight="500">{line}</text>)}
 </g>;
};

export const wrapPrompt=(prompt:string,width:number,size:number)=>{
  const lines:string[]=[];
  for(const paragraph of prompt.trim().split(/\n\s*\n/)){
    let line='';
    for(const word of paragraph.split(/\s+/)){
      const next=line?`${line} ${word}`:word;
      if(line&&textBounds(next,{x:0,y:0},size).width>width){lines.push(line);line=word;}else line=next;
    }
    if(line)lines.push(line);
    lines.push('');
  }
  return lines.slice(0,-1);
};

/** One stable screenshot-ready frame contains the entire prompt, never a teaser. */
export const CompletePrompt:React.FC<{prompt:string}>=({prompt})=>{
  const columns=3,width=600,size=22,lineHeight=26;
  const lines=wrapPrompt(prompt,width-68,size),perColumn=Math.ceil(lines.length/columns);
  if(100+(perColumn-1)*lineHeight>674)throw Error('Full prompt exceeds the readable screen layout; revise the layout, do not clip text.');
  return <g data-full-prompt="true">
    {Array.from({length:columns},(_,i)=><g key={i} data-prompt-column={i+1}>
      <RaisedCard x={40+i*620} y={280} width={width} height={686} title={`${i+1} / 3 · ${i===0?'Inspect + verify':i===1?'Protect the workflow':'Acceptance + tests'}`} lines={lines.slice(i*perColumn,(i+1)*perColumn)} accent={i===1?C.violet:C.cyan} textSize={size} lineHeight={lineHeight}/>
    </g>)}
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
