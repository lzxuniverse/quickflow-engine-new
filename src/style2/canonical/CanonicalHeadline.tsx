import React,{useMemo} from 'react';
import {layoutCanonicalHeadline,canonicalGlyphCoverage,type CanonicalLayoutOptions} from './layout';
import {CanonicalTypography} from './CanonicalTypography';
import {ReadableHeadline} from '../ReadableHeadline';
import {reveal} from '../motion';
import type {Treatment} from './typography.mjs';
export type CanonicalHeadlineAnimation={frame:number;from:number;duration?:number;offsetY?:number;scaleFrom?:number;specularSweep?:boolean};
export type CanonicalHeadlineProps=CanonicalLayoutOptions&{x?:number;y?:number;opacity?:number;animation?:CanonicalHeadlineAnimation;role?:'headline'|'channel'|'closing'|'example';treatment?:Treatment;fallback?:'readable'|'error'};
/** Compatibility/layout facade over the one v1 renderer. Unsupported labels remain fully readable. */
const CanonicalHeadlineView:React.FC<CanonicalHeadlineProps>=({x=0,y=0,opacity=1,animation,role='headline',treatment='metallic',fallback='readable',...options})=>{
 if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('CanonicalHeadline position must be finite');
 if(!Number.isFinite(opacity))throw Error('CanonicalHeadline opacity must be finite');
 if(options.text!==undefined&&options.lines!==undefined)throw Error('Provide CanonicalHeadline text OR lines, not both');
 for(const [name,value] of Object.entries({fontSize:options.fontSize??120,maxWidth:options.maxWidth??1700,maxHeight:options.maxHeight??(options.fontSize??120)*3.1}))if(!Number.isFinite(value)||value<=0)throw Error(`CanonicalHeadline ${name} must be a positive finite number`);
 if(animation&&(!Number.isFinite(animation.frame)||!Number.isFinite(animation.from)||!Number.isFinite(animation.duration??18)||(animation.duration??18)<=0||!Number.isFinite(animation.scaleFrom??.98)||(animation.scaleFrom??.98)<=0||(animation.scaleFrom??.98)>1||!Number.isFinite(animation.offsetY??0)))throw Error('Invalid CanonicalHeadline animation configuration');
 const text=options.lines?.join('\n')??options.text??'',unsupported=canonicalGlyphCoverage(text);
 const isSupported=unsupported.length===0;
 const layout=useMemo(()=>isSupported?layoutCanonicalHeadline(options):undefined,[isSupported,options.text,options.lines,options.fontSize,options.maxWidth,options.maxHeight,options.maxLines,options.align,options.fit]);
 if(!isSupported&&fallback==='error')throw Error(`Unsupported canonical display glyphs: ${unsupported.join(' ')}`);
 const amount=animation?reveal(animation.frame,animation.from,animation.duration??18):1;
 const width=layout?.width??options.maxWidth??1700,height=layout?.height??options.maxHeight??(options.fontSize??120)*3.1;
 const entranceScale=animation?((animation.scaleFrom??.98)+(1-(animation.scaleFrom??.98))*amount):1;
 const desiredY=(animation?.offsetY??(layout?.capHeight??options.fontSize??120)*.06)*(1-amount),shrinkMargin=height*(1-entranceScale)/2;
 const freeHeight=(options.maxHeight??(options.fontSize??120)*3.1)-height;
 const entranceY=Math.max(-shrinkMargin,Math.min(desiredY,freeHeight+shrinkMargin));
 return <g data-canonical-headline="true" data-canonical-role={role} data-canonical-fallback={isSupported?undefined:'unsupported-glyph'}
  data-canonical-text={layout?.lines.map(l=>l.text).join(' / ')??text} data-canonical-width={width} data-canonical-height={height}
  data-canonical-cap-height={layout?.capHeight} opacity={Math.max(0,Math.min(1,opacity))*amount}
  transform={`translate(${x+(layout?.offsetX??0)} ${y+entranceY})`}>
  <g transform={`translate(${width/2} ${height/2}) scale(${entranceScale}) translate(${-width/2} ${-height/2})`}>
   {layout?<CanonicalTypography text={layout.lines.map(l=>l.text).join('\n')} width={layout.width} treatment={treatment}/>:
    <ReadableHeadline text={text} fontSize={options.fontSize??120} maxWidth={options.maxWidth??1700} maxHeight={height}
     maxLines={options.maxLines??2} align={options.align??'center'} fit={options.fit} role={role}/>}
  </g>
 </g>;
};
export const CanonicalHeadline=React.memo(CanonicalHeadlineView);
