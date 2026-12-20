import {TOKENS} from './typography.mjs';
/** Legacy 1000-unit API aliases; all material/layout values originate in the v1 renderer. */
export const canonicalHeadlineStyle=Object.freeze({
 capHeight:TOKENS.capHeight*10,tracking:TOKENS.tracking*10,wordSpace:TOKENS.wordSpace*10,
 lineGap:(TOKENS.lineAdvance-TOKENS.capHeight)*10,
 gradient:[0,.42,.78,1].map((offset,i)=>({offset,color:TOKENS.gradient[Math.min(i,2)]})),
 bevel:TOKENS.bevelWidth*10,depthX:TOKENS.depthX*10,depthY:TOKENS.depthY*10,
 bounds:{left:TOKENS.padding*10,right:TOKENS.padding*10,top:TOKENS.padding*10,bottom:TOKENS.padding*10},
});

export const canonicalDisplayFont=Object.freeze({family:'QuickFlow Display',source:'fonts/QuickFlowDisplay-Regular.ttf',weight:900,format:'truetype'});
