/** Canonical QuickFlow Style 2 tokens. See docs/VISUAL_DNA.md. */
export const palette = {
  bg:'#101D32', text:'#FFFFFF', muted:'#D0E1F8',
  pink:'#F58CFF', violet:'#B7A5FF', cyan:'#69E8FF',
  amber:'#FFD477',
  green:'#62F5B0', red:'#FF8CA6', neutral:'#DCEBFF',
  front:'#5279AA', side:'#304D75', edge:'#9CBCE4', panel:'#294463',
} as const;
/** Object materials are independent of green/red verification outcomes. */
export type NodeRole = 'client'|'verifier'|'server';
export type NodeMaterial = Readonly<{top:string;front:string;side:string;rim:string;inset:string;lit:string}>;
export const baseMaterial:NodeMaterial = {top:'#AFD4FF',front:'#6C9BD1',side:'#3D689C',rim:'#ECF7FF',inset:'#213C5C',lit:'#C7E9FF'};
/** Upper-left illumination; shadows fall down/right. Identity hues belong to episodes. */
export const light = {
  direction:'upper-left', bevel:3, shadow:'#080F1B', castOpacity:0.5,
  castBlur:9, contactOpacity:0.72, occlusionOpacity:0.58,
  rimOpacity:0.7, activeOpacity:0.22, faceGradientMix:0.22, routeLead:16, routePulseLength:36,
} as const;
export const mixColor=(a:string,b:string,t:number)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
/** Quiet materials retain their shape and saturation; activity never controls visibility. */
export const materialAt=(material:NodeMaterial,attention:number):NodeMaterial=>{
  const quiet=(1-Math.max(0,Math.min(1,attention)))*0.23;
  return {...material,top:mixColor(material.top,palette.bg,quiet),front:mixColor(material.front,palette.bg,quiet),side:mixColor(material.side,palette.bg,quiet*0.5),rim:mixColor(material.rim,palette.bg,quiet)};
};
export const diagramRules={idleOpacity:0.8,routeWidth:2.5,activeWidth:3,labelSize:25,branchGap:96,compactDepth:0.2} as const;
export const typography = {family:'Arial, Helvetica, sans-serif', headline:64, node:30, compactNode:30, label:27, detail:23} as const;
export const iso = {dx:60,dy:-30} as const;
export type Outcome = 'pending' | 'verified' | 'rejected';
export const outcomeColor = (outcome:Outcome) => outcome==='verified'?palette.green:outcome==='rejected'?palette.red:palette.neutral;
export type Point = Readonly<{x:number;y:number}>;

/** Default hierarchy shared by normal new-video scenes; identity colors remain episode data. */
export const visualDefaults={
 nodeTreatment:'compact' as const, labelGap:40, labelCenterOffset:8,
 idleRoute:'#70849D', routeArrow:'#8BA1BB', activeRoute:'#5ADDED', packetLead:'#55E8F5',
 cardTop:'#344456',cardBottom:'#152536',cardText:'#ECF3FD',badge:'#1B3043',
 boundaryFill:'#202B40',boundaryStroke:'#64798F',boundaryWidth:1.25,
} as const;
