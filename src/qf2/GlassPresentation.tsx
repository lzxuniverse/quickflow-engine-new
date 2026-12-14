import React,{useId} from 'react';
import {RaisedCard,wrapPrompt} from '../style2/presentation';
import {ComparisonPanel,SignatureMarks,OutcomeBadge} from '../diagram';
import {palette as C,outcomeColor} from '../style2/tokens';

/** Episode-local dark glass cards; white type, shallow tinted rear layer. */
export const GlassCard:React.FC<React.ComponentProps<typeof RaisedCard>>=({x,y,width,title,lines,accent=C.cyan,active=false,height,textSize=27,lineHeight=47})=>{
 const id=`qf2-card-${useId().replace(/:/g,'')}`;
 const titles=wrapPrompt(title,width-58,28),body=lines.flatMap(line=>line.trim()?wrapPrompt(line,width-58,textSize):['']);
 const first=100+(titles.length-1)*34,h=height??Math.max(80+lines.length*lineHeight,first+(body.length-1)*lineHeight+30);
 return <g data-card={title} data-qf2-glass="true">
  <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#344456" stopOpacity=".82"/><stop offset="1" stopColor="#152536" stopOpacity=".72"/></linearGradient></defs>
  <rect x={x+14} y={y+18} width={width} height={h} rx="20" fill={accent} fillOpacity=".18"/>
  <rect data-card-face="true" x={x} y={y} width={width} height={h} rx="20" fill={`url(#${id})`} stroke={accent} strokeOpacity={active?1:.75} strokeWidth="3"/>
  <path d={`M${x+20} ${y+4} H${x+width-20}`} stroke="#E8FBFF" strokeOpacity=".55" strokeWidth="2"/>
  {titles.map((line,i)=><text key={i} x={x+28} y={y+48+i*34} fill="white" fontSize="28" fontWeight="700">{line}</text>)}
  {body.map((line,i)=><text key={i} x={x+28} y={y+first+i*lineHeight} fill="#ECF3FD" fontSize={textSize}>{line}</text>)}
 </g>;
};

export const GlassPrompt:React.FC<{prompt:string}>=({prompt})=>{
 const lines=wrapPrompt(prompt,532,22),n=Math.ceil(lines.length/3);
 return <g data-full-prompt="true">{[0,1,2].map(i=><g key={i} data-prompt-column={i+1}><GlassCard x={40+i*620} y={280} width={600} height={686} title={`${i+1} / 3 · ${i===0?'Inspect + verify':i===1?'Protect the workflow':'Acceptance + tests'}`} lines={lines.slice(i*n,(i+1)*n)} accent={i===1?C.violet:C.cyan} textSize={22} lineHeight={26}/></g>)}</g>;
};

/** The same evidence and decisions, displayed on glass with semantic colored shapes. */
export const GlassComparison:React.FC<React.ComponentProps<typeof ComparisonPanel>>=({x,y,opacity,title,rows,width=860})=>{
 const colors={diamond:C.cyan,bar:C.violet,circle:C.amber,triangle:C.pink};
 return <g data-testid="comparison-panel" opacity={opacity} transform={`translate(${x} ${y})`}>
  <rect x="12" y="16" width={width} height="340" rx="22" fill={C.violet} fillOpacity=".13"/>
  <rect width={width} height="340" rx="22" fill="#23354A" fillOpacity=".8" stroke="#8CA9CE" strokeWidth="2"/>
  <text x="30" y="48" fill="white" fontSize="34" fontWeight="800">{title}</text>
  <text x="56" y="100" textAnchor="middle" fill={C.muted} fontSize="18">Webhook</text>
  <text x={width*.25} y="100" textAnchor="middle" fill={C.muted} fontSize="29">Received</text>
  <text x={width*.55} y="100" textAnchor="middle" fill={C.muted} fontSize="29">Expected</text>
  {rows.map((row,i)=>{const cy=160+i*100;return <g key={row.id} data-testid={`compare-${row.id}`} data-active={row.active}>
   <rect x="20" y={cy-36} width={width-40} height="80" rx="12" fill={row.active?'#44637B':'#30445C'} fillOpacity={row.active ? 0.65 : 0.35} stroke={row.active?C.amber:'#526880'} strokeOpacity=".65"/>
   <text x="56" y={cy+12} textAnchor="middle" fill={outcomeColor(row.outcome)} fontSize="36" fontWeight="800">{row.id}</text>
   {[row.received,row.expected].map((marks,column)=><g key={column}>{marks.map((mark,j)=><SignatureMarks key={j} x={width*(column===0?.25:.55)-60+j*40} y={cy} marks={[mark]} color={colors[mark]} highlightIndex={j===row.differenceIndex?0:undefined}/>)}</g>)}
   <text x={width*.83} y={cy+10} textAnchor="middle" fill={outcomeColor(row.outcome)} fontSize="30" fontWeight="700">{row.decision}</text>
  </g>;})}
 </g>;
};


export const GlassOutcomeBadge:React.FC<React.ComponentProps<typeof OutcomeBadge>>=(props)=><g>
 <style>{`[data-testid="${props.id}"] [data-outcome-plate] {fill:#1B3043} [data-testid="${props.id}"] text {fill:#FFFFFF}`}</style>
 <OutcomeBadge {...props}/>
</g>;
