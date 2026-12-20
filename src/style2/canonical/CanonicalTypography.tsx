import React,{useId,useMemo} from 'react';
import {layoutText,renderTypographySvg,TOKENS,type Treatment} from './typography.mjs';

export type CanonicalTypographyProps={text:string;width:number;x?:number;y?:number;treatment?:Treatment;opacity?:number};
/** Inline SVG adapter: no image/font decode race; isolate resource IDs per mounted instance. */
const CanonicalTypographyView:React.FC<CanonicalTypographyProps>=({text,width,x=0,y=0,treatment='metallic',opacity=1})=>{
 const id=`qft-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const art=useMemo(()=>{
  const layout=layoutText(text),svg=renderTypographySvg(text,{treatment});
  const markup=svg.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')
   .replace(/id="([^"]+)"/g,`id="${id}-$1"`).replace(/url\(#([^\)]+)\)/g,`url(#${id}-$1)`);
  return {markup,width:layout.width+2*TOKENS.padding,height:layout.height+2*TOKENS.padding};
 },[text,treatment,id]);
 if(!Number.isFinite(width)||width<=0||![x,y,opacity].every(Number.isFinite))throw Error('Invalid canonical typography dimensions');
 return <svg data-canonical-typography={TOKENS.version} data-treatment={treatment} x={x} y={y} width={width}
  height={width*art.height/art.width} viewBox={`${-TOKENS.padding} ${-TOKENS.padding} ${art.width} ${art.height}`}
  preserveAspectRatio="xMidYMid meet" opacity={Math.max(0,Math.min(1,opacity))} role="img" aria-label={text}>
  <title>{text}</title><g dangerouslySetInnerHTML={{__html:art.markup}}/>
 </svg>;
};
export const CanonicalTypography=React.memo(CanonicalTypographyView);
