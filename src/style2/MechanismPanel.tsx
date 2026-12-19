import {TemplateIcon,type PanelTemplate,type TemplateIconKind} from './templates';
import React from 'react';
import {cardLineWidth,wrapPrompt} from './presentation';
import {reveal} from './motion';
export type MechanismField={name:string;value:string;at?:number;tone?:'normal'|'good'|'warning'|'error'};
export type MechanismPanelProps={x:number;y:number;width:number;height:number;eyebrow:string;title:string;fields:readonly MechanismField[];note:string;frame:number;template?:PanelTemplate;accent?:string;icon?:TemplateIconKind;concise?:boolean};
/** Readable semantic detail beside a diagram; cue-driven, no operation/replay side effects. */
export const MechanismPanel:React.FC<MechanismPanelProps>=({x,y,width,height,eyebrow,title,fields,note,frame,template='fields',accent='#39C9FF',icon='data',concise=false})=>{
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
  <text x="24" y="72" fontSize="30" fontWeight="700">{title}</text>
  {rows.map((row,i)=>{const amount=reveal(frame,row.at??0,14);return <g key={`${row.name}-${i}`} data-semantic-field={row.name} data-value-revealed={amount===1} opacity={concise?amount:.3+.7*amount}>
   {(template==='steps'||template==='icon-list')&&<rect x="14" y={row.y-19} width={width-28} height={row.lines.length*31+30} rx="10" fill="#182A43" stroke="#324B67"/>}
   {template==='steps'&&<g><rect x="24" y={row.y-10} width="34" height="34" rx="6" fill="#075A9D" stroke={accent}/><text x="41" y={row.y+14} textAnchor="middle" fontSize="21" fontWeight="700">{i+1}</text></g>}
   {template==='icon-list'&&<TemplateIcon kind={icon} x={26} y={row.y-5} size={29} accent={accent}/>}
   <text x={textX} y={row.y} fontSize="20" fill="#ACC1D8">{template==='steps'?row.name.replace(/^\d+\s*[·.:-]\s*/, ''):row.name}</text>
   {row.lines.map((line,j)=><text key={j} x={textX} y={row.y+31+j*31} opacity={amount} fontSize="27" fontWeight="600">{line}</text>)}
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

export const MechanismStrip:React.FC<MechanismPanelProps>=({x,y,width,height,title,fields,frame})=>{
 const {cells}=mechanismStripMetrics(title,fields,width,height);
 return <g data-mechanism-strip={title} data-strip-layout="grouped-fields" transform={`translate(${x} ${y})`}>
  <rect data-strip-face="true" width={width} height={height} rx="20" fill="#151E34" stroke="#52617C" strokeOpacity=".4" strokeWidth="1.2"/>
  <text data-strip-title="true" x={width/2} textAnchor="middle" y="36" fontSize="26" fontWeight="700" fill="#78DEEE">{title}</text>
  {cells.map((cell,i)=>{
   const amount=reveal(frame,cell.at??0,14);
   return <g key={`${cell.name}-${i}`} data-semantic-field={cell.name} data-value-revealed={amount===1} opacity={amount} transform={`translate(${cell.x} ${cell.y})`}>
    <rect data-strip-cell="true" width={cell.width} height={cell.height} rx="12" fill="#1C2940"/>
    <text data-strip-label="true" x={cell.width/2} textAnchor="middle" y={cell.labelY} fontSize="20" fontWeight="400" fill="#AABDD4">{cell.name}</text>
    {cell.lines.map((line,j)=><text key={j} data-strip-value="true" x={cell.width/2} textAnchor="middle" y={cell.valueY+j*28} fontSize="24" fontWeight="600" fill="#F2F7FF">{line}</text>)}
   </g>;
  })}
 </g>;
};
