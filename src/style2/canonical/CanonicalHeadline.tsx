import React,{useId,useMemo} from 'react';
import {canonicalGlyphs} from './glyphs';
import {canonicalHeadlineStyle as style} from './tokens';
import {layoutCanonicalHeadline,type CanonicalLayoutOptions} from './layout';
import {reveal} from '../motion';
export type CanonicalHeadlineAnimation={frame:number;from:number;duration?:number;offsetY?:number;scaleFrom?:number;specularSweep?:boolean};
export type CanonicalHeadlineProps=CanonicalLayoutOptions&{x?:number;y?:number;opacity?:number;animation?:CanonicalHeadlineAnimation;role?:'headline'|'channel'|'closing'|'example'};
/** Pure local vector type. One gradient/material coordinate system per whole line. */
const CanonicalHeadlineView:React.FC<CanonicalHeadlineProps>=({x=0,y=0,opacity=1,animation,role='headline',...options})=>{
 if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('CanonicalHeadline position must be finite');
 if(!Number.isFinite(opacity))throw Error('CanonicalHeadline opacity must be finite');
 if(animation&&(!Number.isFinite(animation.frame)||!Number.isFinite(animation.from)||!Number.isFinite(animation.duration??18)||(animation.duration??18)<=0||!Number.isFinite(animation.scaleFrom??.98)||(animation.scaleFrom??.98)<=0||(animation.scaleFrom??.98)>1||!Number.isFinite(animation.offsetY??0)))throw Error('Invalid CanonicalHeadline animation configuration');
 const uid=`canonical-${useId().replace(/[^a-zA-Z0-9_-]/g,'')}`;
 const layout=useMemo(()=>layoutCanonicalHeadline(options),[options.text,options.lines,options.fontSize,options.maxWidth,options.maxHeight,options.maxLines,options.align,options.fit]);
 const amount=animation?reveal(animation.frame,animation.from,animation.duration??18):1;
 const entranceScale=animation?((animation.scaleFrom??.98)+(1-(animation.scaleFrom??.98))*amount):1;
 const desiredY=(animation?.offsetY??layout.capHeight*.06)*(1-amount),shrinkMargin=layout.height*(1-entranceScale)/2;
 const freeHeight=(options.maxHeight??(options.fontSize??120)*3.1)-layout.height;
 const entranceY=Math.max(-shrinkMargin,Math.min(desiredY,freeHeight+shrinkMargin));
 const p=style.bounds;
 return <g data-canonical-headline="true" data-canonical-role={role} data-canonical-text={layout.lines.map(l=>l.text).join(' / ')} data-canonical-width={layout.width} data-canonical-height={layout.height} data-canonical-cap-height={layout.capHeight} opacity={Math.max(0,Math.min(1,opacity))*amount} transform={`translate(${x+layout.offsetX} ${y+entranceY})`} role="img" aria-label={layout.lines.map(l=>l.text).join(' ')}>
  <title>{layout.lines.map(l=>l.text).join(' ')}</title>
  <g transform={`translate(${layout.width/2} ${layout.height/2}) scale(${entranceScale}) translate(${-layout.width/2} ${-layout.height/2})`}>
   <g transform={`scale(${layout.scale})`}>
    {layout.lines.map((line,i)=>{
     const id=`${uid}-${i}`,shape=`${id}-shape`,clip=`${id}-clip`,face=`${id}-face`,lighting=`${id}-lighting`,upper=`${id}-upper`,lower=`${id}-lower`,shadow=`${id}-shadow`;
     return <g key={i} data-canonical-line={line.text} data-line-ink-width={line.width} transform={`translate(${line.x} ${line.y})`}>
      <defs>
       <g id={shape}>{line.glyphs.map((g,j)=><path key={j} data-glyph={g.char} data-glyph-provenance={canonicalGlyphs[g.char].provenance} d={canonicalGlyphs[g.char].path} transform={`translate(${g.x} 0)`} fillRule={canonicalGlyphs[g.char].fillRule??'evenodd'}/>)}</g>
       <clipPath id={clip} clipPathUnits="userSpaceOnUse" clipRule="evenodd">{line.glyphs.map((g,j)=><path key={j} d={canonicalGlyphs[g.char].path} transform={`translate(${g.x} 0)`} fillRule={canonicalGlyphs[g.char].fillRule??'evenodd'} clipRule={canonicalGlyphs[g.char].fillRule??'evenodd'}/>)}</clipPath>
       <linearGradient id={face} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={line.width} y2="0">{style.gradient.map(s=><stop key={s.offset} offset={s.offset} stopColor={s.color}/>)}</linearGradient>
       <linearGradient id={lighting} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000"><stop stopColor="#FFFFFF" stopOpacity={style.upperLight}/><stop offset=".43" stopColor="#FFFFFF" stopOpacity="0"/><stop offset=".65" stopColor="#24125E" stopOpacity="0"/><stop offset="1" stopColor="#171044" stopOpacity={style.lowerShade}/></linearGradient>
       <mask id={upper} maskUnits="userSpaceOnUse" x={-p.left} y={-p.top} width={line.width+p.left+p.right} height={line.yMax+p.top+p.bottom} style={{maskType:'luminance'}}><use href={`#${shape}`} fill="white"/><use href={`#${shape}`} fill="black" transform={`translate(${style.bevel} ${style.bevel})`}/></mask>
       <mask id={lower} maskUnits="userSpaceOnUse" x={-p.left} y={-p.top} width={line.width+p.left+p.right} height={line.yMax+p.top+p.bottom} style={{maskType:'luminance'}}><use href={`#${shape}`} fill="white"/><use href={`#${shape}`} fill="black" transform={`translate(${-style.lowerBevel} ${-style.lowerBevel})`}/></mask>
       <filter id={shadow} filterUnits="userSpaceOnUse" x={-p.left} y={-p.top} width={line.width+p.left+p.right} height={line.yMax+p.top+p.bottom} colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={style.shadowBlur}/></filter>
      </defs>
      <g data-canonical-layer="contact-shadow" filter={`url(#${shadow})`} opacity={style.shadowOpacity}><use href={`#${shape}`} fill={style.material.shadow} transform={`translate(${style.shadowX} ${style.shadowY})`}/></g>
      <g data-canonical-layer="extrusion">{[1,.75,.5,.25].map(t=><use key={t} href={`#${shape}`} fill={style.material.extrusion} transform={`translate(${style.depthX*t} ${style.depthY*t})`}/>)}</g>
      <use data-canonical-layer="lower-surface" href={`#${shape}`} fill={style.material.lowerEdge} transform={`translate(0 ${style.lowerBevel})`}/>
      <rect data-canonical-layer="face" x="0" y="0" width={line.width} height={line.yMax} fill={`url(#${face})`} clipPath={`url(#${clip})`}/>
      <g clipPath={`url(#${clip})`}>
       <rect data-canonical-layer="surface-lighting" x="0" y="0" width={line.width} height={line.yMax} fill={`url(#${lighting})`}/>
       <rect data-canonical-layer="lower-bevel" x="0" y="0" width={line.width} height={line.yMax} fill={style.material.lowerEdge} opacity=".72" mask={`url(#${lower})`}/>
       <rect data-canonical-layer="upper-bevel" x="0" y="0" width={line.width} height={line.yMax} fill={style.material.specular} opacity={style.specularOpacity} mask={`url(#${upper})`}/>
       <path data-canonical-layer="specular" d={`M0 26 H${line.width}`} stroke="#FFFFFF" strokeWidth="8" opacity=".23"/>
       {animation?.specularSweep&&<path data-canonical-layer="optional-sweep" d={`M${-800+(line.width+1600)*amount} -100 l-350 1200`} stroke="#FFFFFF" strokeWidth="90" opacity={Math.sin(Math.PI*amount)*.16}/>}
      </g>
     </g>;
    })}
   </g>
  </g>
 </g>;
};
export const CanonicalHeadline=React.memo(CanonicalHeadlineView);
