/** Canonical QuickFlow Style 2 tokens. See docs/VISUAL_DNA.md. */
export const palette = {
  bg:'#1D2636', text:'#F8FAFC', muted:'#B3C2D9',
  pink:'#D946EF', violet:'#7563FF', cyan:'#22D3EE',
  amber:'#F6BD4F',
  green:'#4ADE80', red:'#FB7185', neutral:'#CAD5E4',
  front:'#29364D', side:'#182338', edge:'#5B6B86', panel:'#162134',
} as const;
/** Object materials are independent of green/red verification outcomes. */
export type NodeRole = 'client'|'verifier'|'server';
export type NodeMaterial = Readonly<{top:string;front:string;side:string;rim:string;inset:string;lit:string}>;
export const baseMaterial:NodeMaterial = {top:'#3A4E6C',front:'#293C56',side:'#24364C',rim:'#7891AE',inset:'#162134',lit:'#8DA6C1'};
/** Upper-left illumination; shadows fall down/right. Identity hues belong to episodes. */
export const light = {
  direction:'upper-left', bevel:3, shadow:'#080F1B', castOpacity:0.5,
  castBlur:9, contactOpacity:0.72, occlusionOpacity:0.58,
  rimOpacity:0.7, activeOpacity:0.22, faceGradientMix:0.22, routeLead:35, routePulseLength:30,
} as const;
export const mixColor=(a:string,b:string,t:number)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
/** Quiet materials retain their shape and saturation; activity never controls visibility. */
export const materialAt=(material:NodeMaterial,attention:number):NodeMaterial=>{
  const quiet=(1-Math.max(0,Math.min(1,attention)))*0.23;
  return {...material,top:mixColor(material.top,palette.bg,quiet),front:mixColor(material.front,palette.bg,quiet),side:mixColor(material.side,palette.bg,quiet*0.5),rim:mixColor(material.rim,palette.bg,quiet)};
};
export const diagramRules={idleOpacity:0.68,routeWidth:3.5,activeWidth:5,labelSize:24,branchGap:96,compactDepth:0.5} as const;
export const typography = {family:'Arial, Helvetica, sans-serif', headline:64, node:34, compactNode:32, label:27, detail:23} as const;
export const iso = {dx:60,dy:-30} as const;
export type Outcome = 'pending' | 'verified' | 'rejected';
export const outcomeColor = (outcome:Outcome) => outcome==='verified'?palette.green:outcome==='rejected'?palette.red:palette.neutral;
export type Point = Readonly<{x:number;y:number}>;
