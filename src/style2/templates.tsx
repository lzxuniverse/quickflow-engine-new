import React from 'react';
export type BadgeTemplate='glass'|'bracket'|'tab'|'signal'|'tag'|'stack';
export type CardTemplate='glass'|'icon-row'|'step'|'status';
export type PanelTemplate='fields'|'steps'|'icon-list'|'terminal'|'status';
export type TemplateIconKind='user'|'data'|'tool'|'shield'|'calendar'|'result'|'question'|'intelligence'|'integration'|'evidence'|'warning'|'database'|'application'|'link'|'chat'|'clock'|'code';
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
 {kind==='user'?<><circle cx="12" cy="7" r="4"/><path d="M3 23 V19 Q3 13 12 13 Q21 13 21 19 V23Z"/></>:kind==='intelligence'?<><rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 1 V6 M15 1 V6 M9 18 V23 M15 18 V23 M1 9 H6 M1 15 H6 M18 9 H23 M18 15 H23 M9 10 H15 M9 14 H12"/></>:kind==='integration'?<><rect x="1" y="3" width="8" height="7" rx="2"/><rect x="15" y="14" width="8" height="7" rx="2"/><path d="M5 10 V17 H15 M12 5 H19 V14 M16 2 L19 5 L16 8"/></>:kind==='evidence'?<><path d="M3 2 H14 L18 6 V13 M3 2 V22 H11 M7 7 H12 M7 11 H11"/><circle cx="15" cy="16" r="4"/><path d="M18 19 L22 23"/></>:kind==='warning'?<><path d="M12 2 L23 21 H1Z M12 8 V14"/><circle cx="12" cy="18" r=".6"/></>:kind==='database'?<><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5 V19 C3 23 21 23 21 19 V5 M3 12 C3 16 21 16 21 12"/></>:kind==='application'?<><rect x="2" y="3" width="20" height="17" rx="2"/><path d="M2 8 H22 M6 5 H7 M10 5 H11 M6 12 H11 M6 16 H17"/></>:kind==='link'?<><path d="M9 15 L15 9 M7 13 L4 16 A3 3 0 0 0 8 20 L12 16 M12 8 L16 4 A3 3 0 0 1 20 8 L17 11"/></>:kind==='chat'?<><path d="M2 3 H22 V17 H10 L4 22 V17 H2Z M6 8 H18 M6 12 H14"/></>:kind==='clock'?<><circle cx="12" cy="12" r="10"/><path d="M12 5 V12 L17 15"/></>:kind==='code'?<><path d="M7 5 L1 12 L7 19 M17 5 L23 12 L17 19 M14 3 L10 21"/></>:
 kind==='shield'?<path d="M12 2 L21 6 V13 Q19 19 12 23 Q5 19 3 13 V6Z M8 12 L11 15 L16 9"/>:kind==='calendar'?<><rect x="2" y="5" width="20" height="17" rx="2"/><path d="M2 10 H22 M7 2 V7 M17 2 V7 M7 14 H10 M14 14 H17 M7 18 H10"/></>:kind==='tool'?<path d="M16 3 L13 7 L17 11 L21 8 Q23 14 16 16 L8 23 L2 17 L10 10 Q8 3 16 3Z"/>:kind==='result'?<><rect x="3" y="2" width="18" height="21" rx="2"/><path d="M7 7 H17 M7 11 H13 M7 17 L10 20 L17 14"/></>:kind==='question'?<><path d="M3 3 H21 V17 H11 L5 22 V17 H3Z M9 8 Q12 4 15 8 Q16 10 12 12 V13"/><circle cx="12" cy="15" r=".5"/></>:<><rect x="3" y="2" width="18" height="21" rx="2"/><path d="M7 7 H17 M7 12 H17 M7 17 H14"/></>}
</g>;
export const TEMPLATE_CATALOG={
 badges:{glass:'Quiet supporting identity',bracket:'Protocol/message identity',tab:'Owned group or tool title',signal:'Current state or alert',tag:'Decision or authorization',stack:'Compact multi-part label'},
 cards:{glass:'Supporting explanation', 'icon-row':'Capability or evidence item',step:'Ordered workflow step',status:'Outcome or warning'},
 panels:{fields:'Definition/arguments',steps:'Ordered confirmation or procedure','icon-list':'Capabilities or records',terminal:'Protocol payload excerpt',status:'Business outcome / execution status'},
} as const;
