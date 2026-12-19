import React from 'react';
import {TemplateIcon} from './templates';
import {staticFile} from 'remotion';
import {reveal} from './motion';
import type {Bounds} from './layout';
import type {Point} from './tokens';
import {resolveVisualAnchors,visualAnchorRowLayout,type AnchorObstacle,type VisualAnchorContext} from './visualAnchors';

export type VisualAnchorPlacement={available:Bounds;obstacles?:readonly AnchorObstacle[];cameraScale?:number};
export const VisualAnchorRow:React.FC<{actor?:string;owner:string;anchor:Point;context?:VisualAnchorContext;placement?:VisualAnchorPlacement;frame:number;active:boolean;subtitle?:boolean;attachmentSpace?:'platform'|'boundary'}>=({actor,owner,anchor,context,placement,frame,active,subtitle,attachmentSpace='platform'})=>{
 if(!active||!context||frame<context.from||frame>=context.until)return null;
 const resolved=resolveVisualAnchors(actor,context);
 const layout=visualAnchorRowLayout(anchor,(resolved.roleSymbol?1:resolved.logos.length),placement?.available,placement?.obstacles,30,subtitle,placement?.cameraScale,0);
 if(!layout.visible)return null;
 const opacity=reveal(frame,context.from,12)*(1-reveal(frame,Math.max(context.from,context.until-12),12));

 return <g data-visual-anchor-owner={owner} data-anchor-relation={resolved.relation} data-attachment-space={attachmentSpace} opacity={opacity} aria-label={`${resolved.relation}: ${resolved.logos.map(l=>l.name).join(', ')}`}>

  {resolved.roleSymbol&&<g data-anchor-role={resolved.roleSymbol}><TemplateIcon kind={resolved.roleSymbol} x={layout.bounds.x} y={layout.bounds.y} size={layout.size} accent="#AFCFE5"/></g>}
  {resolved.logos.map((logo,i)=><image key={logo.id} data-anchor-product={logo.name} href={staticFile(logo.path)} x={layout.bounds.x+layout.indicator+i*(layout.size+layout.gap)} y={layout.bounds.y} width={layout.size} height={layout.size} preserveAspectRatio="xMidYMid meet" onError={event=>{event.currentTarget.style.visibility='hidden';}}/>) }
 </g>;
};
