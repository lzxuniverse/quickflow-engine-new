import {TemplateIcon,type PanelTemplate,type TemplateIconKind} from './templates';
import React from 'react';
import {wrapPrompt} from './presentation';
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


/** Wide data companion below an overview: never competes for the diagram's width. */
export const MechanismStrip:React.FC<MechanismPanelProps>=({x,y,width,height,title,fields,frame,accent='#39C9FF'})=>{
 const gap=20,column=(width-48-gap*(fields.length-1))/Math.max(1,fields.length);
 return <g data-mechanism-strip={title} transform={`translate(${x} ${y})`}>
  <rect width={width} height={height} rx="18" fill="#0D1C30" stroke="#42617B" strokeWidth="1.5"/>
  <text x="24" y="36" fontSize="28" fontWeight="700">{title}</text>
  {fields.map((field,i)=>{const lines=wrapPrompt(field.value,column-16,24);if(lines.length>2)throw Error(`Mechanism strip field too long: ${field.name}`);return <g key={field.name} transform={`translate(${24+i*(column+gap)} 0)`} opacity={reveal(frame,field.at??0,14)}>
   <text y="76" fontSize="20" fill="#ACC1D8">{field.name}</text>
   {lines.map((line,j)=><text key={j} y={109+j*29} fontSize="24" fontWeight="600">{line}</text>)}
   <path d={`M0 50 H${column-8}`} stroke={accent} strokeOpacity=".45"/>
  </g>})}
 </g>;
};
