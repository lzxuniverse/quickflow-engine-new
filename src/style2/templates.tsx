import React from 'react';
export type BadgeTemplate='glass'|'bracket'|'tab'|'signal'|'tag'|'stack';
export type CardTemplate='glass'|'icon-row'|'step'|'status';
export type PanelTemplate='fields'|'steps'|'icon-list'|'terminal'|'status';
export type TemplateIconKind='data'|'tool'|'shield'|'calendar'|'result'|'question';
/** Reference-directed annotation frames. All geometry stays inside declared bounds. */
export const BadgeFrame:React.FC<{x:number;y:number;width:number;height:number;template?:BadgeTemplate;accent?:string}>=({x,y,width:w,height:h,template='bracket',accent='#62DFFF'})=><g data-badge-template={template} transform={`translate(${x} ${y})`}>
 {template==='glass'?<rect data-outcome-plate="true" width={w} height={h} rx="10" fill="#11243B" stroke={accent} strokeWidth="1.3"/>:<>
  <path data-outcome-plate="true" d={template==='tag'?`M9 0 H${w-9} L${w} 9 V${h-9} L${w-9} ${h} H9 L0 ${h-9} V9Z`:`M0 0 H${w} V${h} H0Z`} fill="#0D2035" fillOpacity=".94" stroke={template==='tag'?accent:'#36526D'} strokeWidth="1"/>
  {template==='bracket'&&<path d={`M12 1 H1 V12 M${w-12} 1 H${w-1} V12 M1 ${h-12} V${h-1} H12 M${w-12} ${h-1} H${w-1} V${h-12}`} fill="none" stroke={accent} strokeWidth="2"/>}
  {template==='tab'&&<><path d={`M8 1 H${w*.68} L${w*.68+7} 6 H8Z`} fill={accent}/><path d={`M${w-22} ${h-3} H${w-3} V${h-17}`} fill="none" stroke={accent} strokeWidth="2"/></>}
  {template==='signal'&&<><circle cx="10" cy={h/2} r="3.5" fill={accent}/><path d={`M18 ${h-3} H${w-5}`} stroke={accent} strokeDasharray="3 4"/></>}
  {template==='stack'&&<><path d={`M5 3 H${w-5} M5 ${h-3} H${w-5}`} stroke={accent} strokeWidth="3"/><path d={`M1 8 V${h-8} M${w-1} 8 V${h-8}`} stroke={accent}/></>}
 </>}
</g>;
/** Neutral interface symbols; episode domain artwork remains episode-owned. */
export const TemplateIcon:React.FC<{kind?:TemplateIconKind;x:number;y:number;size?:number;accent?:string}>=({kind='data',x,y,size=28,accent='#36C6FF'})=><g data-template-icon={kind} transform={`translate(${x} ${y}) scale(${size/24})`} fill="none" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
 {kind==='shield'?<path d="M12 2 L21 6 V13 Q19 19 12 23 Q5 19 3 13 V6Z M8 12 L11 15 L16 9"/>:kind==='calendar'?<><rect x="2" y="5" width="20" height="17" rx="2"/><path d="M2 10 H22 M7 2 V7 M17 2 V7 M7 14 H10 M14 14 H17 M7 18 H10"/></>:kind==='tool'?<path d="M16 3 L13 7 L17 11 L21 8 Q23 14 16 16 L8 23 L2 17 L10 10 Q8 3 16 3Z"/>:kind==='result'?<><rect x="3" y="2" width="18" height="21" rx="2"/><path d="M7 7 H17 M7 11 H13 M7 17 L10 20 L17 14"/></>:kind==='question'?<><path d="M3 3 H21 V17 H11 L5 22 V17 H3Z M9 8 Q12 4 15 8 Q16 10 12 12 V13"/><circle cx="12" cy="15" r=".5"/></>:<><rect x="3" y="2" width="18" height="21" rx="2"/><path d="M7 7 H17 M7 12 H17 M7 17 H14"/></>}
</g>;
export const TEMPLATE_CATALOG={
 badges:{glass:'Quiet supporting identity',bracket:'Protocol/message identity',tab:'Owned group or tool title',signal:'Current state or alert',tag:'Decision or authorization',stack:'Compact multi-part label'},
 cards:{glass:'Supporting explanation', 'icon-row':'Capability or evidence item',step:'Ordered workflow step',status:'Outcome or warning'},
 panels:{fields:'Definition/arguments',steps:'Ordered confirmation or procedure','icon-list':'Capabilities or records',terminal:'Protocol payload excerpt',status:'Business outcome / execution status'},
} as const;
