import React,{useId} from 'react';
import {palette as C,mixColor,visualDefaults,type Point} from './tokens';
import {reveal} from './motion';
import {textBounds} from './layout';

/** Default front-facing dark glass information card. */
export const RaisedCard:React.FC<{x:number;y:number;width:number;title:string;lines:readonly string[];accent?:string;active?:boolean;height?:number;textSize?:number;lineHeight?:number}>=({x,y,width,title,lines,accent=C.cyan,active=false,height,textSize=27,lineHeight=47})=>{
 const id=`card-${useId().replace(/:/g,'')}`;
 const titles=wrapPrompt(title,width-58,28),body=lines.flatMap(line=>line.trim()?wrapPrompt(line,width-58,textSize):['']);
 const first=100+(titles.length-1)*34,h=height??Math.max(80+lines.length*lineHeight,first+(body.length-1)*lineHeight+30);
 return <g data-card={title} data-card-material="dark-glass">
  <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={visualDefaults.cardTop} stopOpacity=".82"/><stop offset="1" stopColor={visualDefaults.cardBottom} stopOpacity=".72"/></linearGradient></defs>
  <rect x={x+7} y={y+9} width={width} height={h} rx="20" fill={accent} fillOpacity={active ? 0.13 : 0.06}/>
  <rect data-card-face="true" x={x} y={y} width={width} height={h} rx="20" fill={`url(#${id})`} stroke={accent} strokeOpacity={active ? 0.85 : 0.32} strokeWidth={active?2.5:1.5}/>
  <path d={`M${x+20} ${y+4} H${x+width-20}`} stroke="#E8FBFF" strokeOpacity={active ? 0.4 : 0.12} strokeWidth="2"/>
  {titles.map((line,i)=><text key={i} x={x+28} y={y+48+i*34} fill="white" fontSize="28" fontWeight="700">{line}</text>)}
  {body.map((line,i)=><text key={i} x={x+28} y={y+first+i*lineHeight} fill={visualDefaults.cardText} fontSize={textSize}>{line}</text>)}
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

export type PlatformExample={name:string;mark:string;color:string};
/** Named examples are episode data, never shared role-to-vendor mappings. */
export const PlatformExamples:React.FC<{anchor:Point;owner:string;examples:readonly PlatformExample[];offsetY?:number;hasSubtitle?:boolean}>=({anchor,owner,examples,offsetY=56,hasSubtitle=false})=>{
  const widths=examples.map(e=>e.name.length*8.7+37),total=widths.reduce((a,b)=>a+b,0)+(examples.length-1)*8;
  let x=anchor.x-total/2;
  return <g data-platform-owner={owner}>
    <path d={`M${anchor.x} ${anchor.y+(hasSubtitle?48:18)} V${anchor.y+offsetY-21}`} fill="none" stroke={C.edge} strokeWidth="2"/>
    <text x={anchor.x} y={anchor.y+offsetY} textAnchor="middle" fill={C.muted} fontSize="18">Examples · illustrative roles</text>
    {examples.map((e,i)=>{const left=x;x+=widths[i]+8;return <g key={e.name}>
      <rect x={left} y={anchor.y+offsetY+10} width={widths[i]} height="30" rx="8" fill="#EFF7FF" stroke="#AAC9EA"/>
      <rect x={left+5} y={anchor.y+offsetY+15} width="20" height="20" rx="5" fill={e.color}/>
      <text x={left+15} y={anchor.y+offsetY+30} fontSize="13" fontWeight="800" textAnchor="middle" fill="white">{e.mark}</text>
      <text x={left+31} y={anchor.y+offsetY+31} fontSize="16" fontWeight="700" fill="#193958">{e.name}</text>
    </g>;})}
  </g>;
};

/** Fixed footer lane; episode content never chooses its own progress-bar y. */
export const ChapterProgress:React.FC<{frame:number;duration:number;chapters:readonly {from:number;title:string}[]}>=({frame,duration,chapters})=>{
  const active=chapters.reduce((latest,c,i)=>frame>=c.from?i:latest,0),width=84;
  return <g data-region="progress-footer">
    <rect x="0" y="995" width="1920" height="85" fill="#0B172B"/>
    <text x="72" y="1040" fontSize="28" fill={C.muted}>QUICKFLOW · {active+1}/{chapters.length}</text>
    
    {chapters.map((c,i)=>{const fill=i<active?1:i===active?Math.max(0,Math.min(1,(frame-c.from)/((chapters[i+1]?.from??duration)-c.from))):0;return <g key={i}>
      <rect x={1080+i*width} y="1027" width={width-20} height="6" rx="3" fill="#365574"/>
      <rect x={1080+i*width} y="1027" width={(width-20)*(i===active?1:fill)} height="6" rx="3" fill={C.cyan}/>
    </g>;})}
  </g>;
};

/** Original mechanical shutter cue. Pure frames; no loops, camera jumps or timing edits. */
export const MechanicalTransition:React.FC<{frame:number;boundary:number;chapter?:boolean}>=({frame,boundary,chapter=false})=>{
  const local=frame-boundary;if(local < -9||local>10)return null;
  const close=local<0?reveal(local,-9,9):1-reveal(local,0,10);
  const travel=close*510,opacity=Math.min(1,close*(chapter?2:1.8));
  return <g data-transition={chapter?'chapter':'scene'} pointerEvents="none" opacity={opacity}>
    <path d={`M0 0 H1920 V${travel} L0 ${travel+25}Z`} fill="#D7F1FF"/>
    <path d={`M0 995 H1920 V${995-travel} L0 ${970-travel}Z`} fill="#2E557A"/>
    <path d={`M0 ${travel+25} L1920 ${travel}`} stroke={C.cyan} strokeWidth="5"/>
    <path d={`M0 ${970-travel} L1920 ${995-travel}`} stroke={C.cyan} strokeWidth="4"/>
    {Array.from({length:8},(_,i)=><path key={i} d={`M${72+i*245} 24 h75 m-75 17 h36`} stroke="#20415F" strokeWidth="4"/>)}
  </g>;
};
