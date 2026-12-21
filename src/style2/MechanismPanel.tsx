import {TemplateIcon,type PanelTemplate,type TemplateIconKind} from './templates';
import React,{useId} from 'react';
import {statusPanelDesign as statusDesign} from './tokens';
import {cardLineWidth,wrapPrompt} from './presentation';
import {reveal} from './motion';
import {textRevealDesign} from './textTiming';
export type MechanismField={name:string;value:string;at?:number;tone?:'normal'|'good'|'warning'|'error'};
export type MechanismPanelProps={x:number;y:number;width:number;height:number;eyebrow:string;title:string;fields:readonly MechanismField[];note:string;frame:number;titleAt?:number;template?:PanelTemplate;accent?:string;icon?:TemplateIconKind;concise?:boolean};
/** Concise status/comparison cards reserve a real header and balanced field surfaces. */
export const statusPanelMetrics=(title:string,fields:readonly MechanismField[],width:number,height:number)=>{
 const padding=24,gap=12,titleLines=wrapPrompt(title,width-136,28);
 if(width<200||!titleLines.length||titleLines.length>2||titleLines.some(line=>cardLineWidth(line,28,true)>width-136))throw Error(`Status panel title overflow: ${title}`);
 const headerHeight=48+Math.max(48,titleLines.length*34),bodyTop=headerHeight+20;
 const rows=fields.map(field=>{
  const available=width-padding*2-36,labels=wrapPrompt(field.name,available,20),values=wrapPrompt(field.value,available,26);
  if(labels.length>2||values.length>2||labels.some(line=>cardLineWidth(line,20)>available)||values.some(line=>cardLineWidth(line,26,true)>available))throw Error(`Status panel field overflow: ${field.name}`);
  return {...field,labels,values,minHeight:40+labels.length*24+values.length*30};
 });
 const spare=height-padding-bodyTop-Math.max(0,rows.length-1)*gap-rows.reduce((sum,row)=>sum+row.minHeight,0);
 if(spare<0)throw Error(`Status panel overflow: ${title}`);
 let y=bodyTop;
 const cells=rows.map(row=>{
  const cellHeight=row.minHeight+spare/Math.max(1,rows.length);
  const stackHeight=row.labels.length*24+8+row.values.length*30;
  const labelY=(cellHeight-stackHeight)/2+20,valueY=labelY+(row.labels.length-1)*24+36;
  const cell={...row,x:padding,y,width:width-padding*2,height:cellHeight,labelY,valueY};
  y+=cellHeight+gap;return cell;
 });
 return {titleLines,headerHeight,cells};
};

const ConciseStatusPanel:React.FC<MechanismPanelProps>=({x,y,width,height,title,fields,frame,titleAt,accent='#39C9FF',icon='data'})=>{
 const id=`status-face-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const {titleLines,headerHeight,cells}=statusPanelMetrics(title,fields,width,height);
 const titleY=(headerHeight-titleLines.length*34)/2+28;
 return <g data-mechanism-panel={title} data-panel-template="status" data-status-panel="grouped" data-region="mechanism" transform={`translate(${x} ${y})`} style={{'--status-accent':accent} as React.CSSProperties}>
  <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor={statusDesign.faceTop}/><stop offset="1" stopColor={statusDesign.faceBottom}/></linearGradient></defs>
  <rect width={width} height={height} rx="22" fill={`url(#${id})`}/>
  <path d={`M22 0 H${width-22} Q${width} 0 ${width} 22 V${headerHeight} H0 V22 Q0 0 22 0Z`} fill={statusDesign.header}/>
  <path d={`M24 ${headerHeight} H${width-24}`} stroke={statusDesign.border} strokeOpacity=".45"/>
  <rect x="24" y={(headerHeight-48)/2} width="48" height="48" rx="13" fill={accent} fillOpacity=".12" stroke={accent} strokeOpacity=".5"/>
  <TemplateIcon kind={icon} x={34} y={(headerHeight-28)/2} size={28} accent={accent}/>
  {titleLines.map((line,i)=><text key={i} data-status-title="true" x="90" y={titleY+i*34} fontSize="28" fontWeight="700" fill={accent} opacity={titleAt===undefined?1:reveal(frame,titleAt,textRevealDesign.titleFrames)}>{line}</text>)}
  {cells.map((cell,i)=>{
   const amount=reveal(frame,cell.at??0,textRevealDesign.ideaFrames);
   return <g key={i} data-semantic-field={cell.name} data-value-revealed={amount===1} opacity={amount} transform={`translate(${cell.x} ${cell.y})`}>
    <rect data-status-cell="true" width={cell.width} height={cell.height} rx="12" fill={statusDesign.cell} stroke={statusDesign.border} strokeOpacity=".28"/>
    {cell.labels.map((line,j)=><text key={j} data-status-label="true" x="18" y={cell.labelY+j*24} fill={statusDesign.label} fontSize="20">{line}</text>)}
    {cell.values.map((line,j)=><text key={j} data-status-value="true" x="18" y={cell.valueY+j*30} fill={statusDesign.value} fontSize="26" fontWeight="600">{line}</text>)}
   </g>;
  })}
  <rect width={width} height={height} rx="22" fill="none" stroke={statusDesign.border} strokeWidth="1.4"/>
 </g>;
};
/** Readable semantic detail beside a diagram; cue-driven, no operation/replay side effects. */
export const MechanismPanel:React.FC<MechanismPanelProps>=({x,y,width,height,eyebrow,title,fields,note,frame,titleAt,template='fields',accent='#39C9FF',icon='data',concise=false})=>{
 if(template==='status'&&concise)return <ConciseStatusPanel {...{x,y,width,height,eyebrow,title,fields,note,frame,titleAt,template,accent,icon,concise}}/>;
 const textX=template==='steps'||template==='icon-list'?76:24;
 let next=106;
 const rows=fields.map(field=>{const lines=wrapPrompt(field.value,width-textX-24,27);const row={...field,lines,y:next};next+=27+lines.length*31+13;return row;});
 const noteLines=concise?[]:wrapPrompt(note,width-48,21);
 if(next>height-28-noteLines.length*25)throw Error(`Mechanism panel overflow: ${title}`);
 return <g data-mechanism-panel={title} data-panel-template={template} data-region="mechanism" transform={`translate(${x} ${y})`}>
  <rect width={width} height={height} rx="20" fill="#0D1C30" stroke="#5C819F" strokeWidth="1.5"/>
  {template==='fields'&&<path d={`M20 1 H1 V22 M${width-20} 1 H${width-1} V22 M1 ${height-22} V${height-1} H20 M${width-20} ${height-1} H${width-1} V${height-22}`} fill="none" stroke={accent} strokeWidth="2"/>}
  {template==='terminal'&&<><path d={`M1 82 H${width-1}`} stroke="#39516B"/><path d="M25 14 L31 20 L25 26 M38 26 H49" fill="none" stroke={accent} strokeWidth="2"/></>}
  {template==='status'&&<path d={`M4 20 V${height-20}`} stroke={accent} strokeWidth="5"/>}
  {template!=='terminal'&&<path d={`M24 1 H${width*.58} L${width*.58+8} 7 H24Z`} fill={accent} fillOpacity=".8"/>}
  {!concise&&<text x={template==='terminal'?60:24} y="31" fontSize="20" fill="#A9DCE9">{eyebrow}</text>}
  <text x="24" y="72" fontSize="30" fontWeight="700" opacity={titleAt===undefined?1:reveal(frame,titleAt,textRevealDesign.titleFrames)}>{title}</text>
  {rows.map((row,i)=>{const amount=reveal(frame,row.at??0,textRevealDesign.ideaFrames);return <g key={`${row.name}-${i}`} data-semantic-field={row.name} data-value-revealed={amount===1} opacity={amount}>
   {(template==='steps'||template==='icon-list')&&<rect x="14" y={row.y-19} width={width-28} height={row.lines.length*31+30} rx="10" fill="#182A43" stroke="#324B67"/>}
   {template==='steps'&&<g><rect x="24" y={row.y-10} width="34" height="34" rx="6" fill="#075A9D" stroke={accent}/><text x="41" y={row.y+14} textAnchor="middle" fontSize="21" fontWeight="700">{i+1}</text></g>}
   {template==='icon-list'&&<TemplateIcon kind={icon} x={26} y={row.y-5} size={29} accent={accent}/>}
   <text x={textX} y={row.y} fontSize="20" fill="#ACC1D8">{template==='steps'?row.name.replace(/^\d+\s*[·.:-]\s*/, ''):row.name}</text>
   {row.lines.map((line,j)=><text key={j} x={textX} y={row.y+31+j*31} fontSize="27" fontWeight="600">{line}</text>)}
   <path d={`M${textX} ${row.y+39+(row.lines.length-1)*31} H${width-24}`} stroke="#39516B" strokeOpacity=".4"/>
  </g>})}
  {noteLines.map((line,i)=><text key={i} x="24" y={height-20-(noteLines.length-1-i)*25} fontSize="21" fill="#B8CBE0">{line}</text>)}
 </g>;
};


/** Shared grouped data companion. Episode content and reveal cues remain untouched. */
export const mechanismStripMetrics=(title:string,fields:readonly MechanismField[],width:number,height:number)=>{
 const padding=24,gap=16,cellTop=56,cellHeight=height-cellTop-padding;
 const column=(width-padding*2-gap*(fields.length-1))/Math.max(1,fields.length);
 if(wrapPrompt(title,width-padding*2,26).length>1)throw Error(`Mechanism strip title overflow: ${title}`);
 const cells=fields.map((field,i)=>{
  const lines=wrapPrompt(field.value,column-32,24);
  if(wrapPrompt(field.name,column-32,20).length>1||lines.length>2||cellHeight<54+Math.max(0,lines.length-1)*28+24*.28+8)throw Error(`Mechanism strip field overflow: ${field.name}`);
  const textWidth=Math.max(cardLineWidth(field.name,20),...lines.map(line=>cardLineWidth(line,24,true)));
  const textX=(column-textWidth)/2;
  const top=-20*.8,bottom=30+(lines.length-1)*28+24*.22;
  const contentHeight=bottom-top,baseline=(cellHeight-contentHeight)/2-top;
  return {...field,lines,x:padding+i*(column+gap),y:cellTop,width:column,height:cellHeight,
   textX,textWidth,labelY:baseline,valueY:baseline+30,contentTop:baseline+top,contentHeight};
 });
 return {padding,gap,cells};
};

export const MechanismStrip:React.FC<MechanismPanelProps>=({x,y,width,height,title,fields,frame,titleAt})=>{
 const {cells}=mechanismStripMetrics(title,fields,width,height);
 return <g data-mechanism-strip={title} data-strip-layout="grouped-fields" transform={`translate(${x} ${y})`}>
  <rect data-strip-face="true" width={width} height={height} rx="20" fill="#151E34" stroke="#52617C" strokeOpacity=".4" strokeWidth="1.2"/>
  <text data-strip-title="true" x={width/2} textAnchor="middle" y="36" fontSize="26" fontWeight="700" fill="#78DEEE" opacity={titleAt===undefined?1:reveal(frame,titleAt,textRevealDesign.titleFrames)}>{title}</text>
  {cells.map((cell,i)=>{
   const amount=reveal(frame,cell.at??0,textRevealDesign.ideaFrames);
   return <g key={`${cell.name}-${i}`} data-semantic-field={cell.name} data-value-revealed={amount===1} opacity={amount} transform={`translate(${cell.x} ${cell.y})`}>
    <rect data-strip-cell="true" width={cell.width} height={cell.height} rx="12" fill="#1C2940"/>
    <text data-strip-label="true" x={cell.width/2} textAnchor="middle" y={cell.labelY} fontSize="20" fontWeight="400" fill="#AABDD4">{cell.name}</text>
    {cell.lines.map((line,j)=><text key={j} data-strip-value="true" x={cell.width/2} textAnchor="middle" y={cell.valueY+j*28} fontSize="24" fontWeight="600" fill="#F2F7FF">{line}</text>)}
   </g>;
  })}
 </g>;
};
