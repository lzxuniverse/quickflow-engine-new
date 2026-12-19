import {typography,visualDefaults,type Point} from './tokens';
import readableWidths from './readable-widths.json';
import displayWidths from './block-widths.json';

export type Bounds=Point & {width:number;height:number};
/** Fit the complete diagram tree, including labels/badges, into a reserved region. */
export const fitDiagramView=(content:Bounds,viewport:Bounds,maxScale=1.6,padding=24)=>{
 if(content.width<=0||content.height<=0||viewport.width<=padding*2||viewport.height<=padding*2)throw new Error('Invalid diagram camera bounds');
 const scale=Math.min(maxScale,(viewport.width-padding*2)/content.width,(viewport.height-padding*2)/content.height);
 return {x:viewport.x+viewport.width/2-(content.x+content.width/2)*scale,y:viewport.y+viewport.height/2-(content.y+content.height/2)*scale,scale};
};
export type NodeSize=Bounds & {treatment?:'hero'|'compact';labelSide?:'above'|'below'};
export const offsetPoint=(anchor:Point,offset:Point={x:0,y:0}):Point=>({x:anchor.x+offset.x,y:anchor.y+offset.y});
export const textBounds=(text:string,baseline:Point,size=34,font:'body'|'display'='body'):Bounds=>{
  // Arial Bold advances conservatively reserve width for regular and bold text.
  // Preserve case: code, labels and body copy must not be forced uppercase.
  const display=(font==='display'?text.toUpperCase():text).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const widths:Record<string,number>=font==='display'?displayWidths:readableWidths;
  const units=[...display].reduce((n,c)=>n+(widths[c]??0.85),0);
  const width=units*size*1.06;
  return {x:baseline.x-width/2,y:baseline.y-size*1.12,width,height:size*1.4};
};
export const unionBounds=(items:readonly Bounds[]):Bounds=>{
  if(!items.length) throw new Error('Bounds need visible content');
  const x=Math.min(...items.map(b=>b.x)),y=Math.min(...items.map(b=>b.y));
  return {x,y,width:Math.max(...items.map(b=>b.x+b.width))-x,height:Math.max(...items.map(b=>b.y+b.height))-y};
};
/** Reserve artwork/extrusion/shadows, without a decorative pedestal or label leader. */
export const nodeArtworkBounds=(node:NodeSize):Bounds=>node.treatment==='hero'
  ?{x:node.x-12,y:node.y-35,width:node.width+90,height:node.height+65}
  :{x:node.x-18,y:node.y-15,width:node.width+58,height:node.height+40};
export const nodeLabelAnchor=(node:NodeSize,offset:Point={x:0,y:0}):Point=>offsetPoint({
 x:node.x+node.width/2+visualDefaults.labelCenterOffset,
 y:node.labelSide==='above'?node.y-35:node.y+node.height+visualDefaults.labelGap,
},offset);
export const labeledNodeBounds=(node:NodeSize,label:string,subtitle?:string,offset?:Point):Bounds=>{
 const p=nodeLabelAnchor(node,offset),title=textBounds(label,p,typography.node);
 const sub=subtitle?textBounds(subtitle,offsetPoint(p,{x:0,y:31}),25):title;
 return unionBounds([nodeArtworkBounds(node),title,sub]);
};
export const fitBoundary=(contents:readonly Bounds[],padding=32,titleBand=56):Bounds=>{
  const b=unionBounds(contents);
  return {x:b.x-padding,y:b.y-padding-titleBand,width:b.width+padding*2,height:b.height+padding*2+titleBand};
};
export const sceneRegions=(headingBottom=240,diagramBottom=800):{heading:Bounds;diagram:Bounds;explanation:Bounds}=>({
  heading:{x:64,y:32,width:1792,height:headingBottom-32},
  diagram:{x:64,y:headingBottom+16,width:1792,height:diagramBottom-headingBottom-16},
  explanation:{x:64,y:diagramBottom+16,width:1792,height:1040-diagramBottom-16},
});
export const containsBounds=(outer:Bounds,inner:Bounds,padding=0)=>inner.x>=outer.x+padding&&inner.y>=outer.y+padding&&inner.x+inner.width<=outer.x+outer.width-padding&&inner.y+inner.height<=outer.y+outer.height-padding;
export const overlaps=(a:Bounds,b:Bounds)=>a.x<b.x+b.width&&a.x+a.width>b.x&&a.y<b.y+b.height&&a.y+a.height>b.y;
export const stopAnchor=(input:Point):Point=>offsetPoint(input,{x:-16,y:42});


export const sparseDiagramDefaults={maxActors:3,spanInNodeWidths:8.5} as const;
/** Expand empty horizontal space without stretching actors or changing topology/order. */
export const spreadSparseNodes=<T extends Record<string,Bounds>>(nodes:T,visibleIds:readonly string[],options:{maxActors?:number;spanInNodeWidths?:number}={}):T=>{
 const visible=[...new Set(visibleIds)].map(id=>nodes[id]).filter((node):node is T[string]=>Boolean(node)).sort((a,b)=>a.x-b.x);
 if(visible.length<2||visible.length>(options.maxActors??sparseDiagramDefaults.maxActors))return nodes;
 const first=visible[0],last=visible[visible.length-1],left=first.x+first.width/2,right=last.x+last.width/2;
 if(right-left<Math.max(first.width,last.width))return nodes; // Preserve genuinely vertical arrangements.
 const average=visible.reduce((sum,node)=>sum+node.width,0)/visible.length;
 const desired=average*(options.spanInNodeWidths??sparseDiagramDefaults.spanInNodeWidths)-(first.width+last.width)/2;
 const factor=Math.max(1,desired/(right-left)),center=(left+right)/2;
 if(factor===1)return nodes;
 return Object.fromEntries(Object.entries(nodes).map(([id,node])=>[id,{...node,x:center+(node.x+node.width/2-center)*factor-node.width/2}])) as T;
};
