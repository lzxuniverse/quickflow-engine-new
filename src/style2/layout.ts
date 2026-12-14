import type {Point} from './tokens';

export type Bounds=Point & {width:number;height:number};
export type NodeSize=Bounds & {treatment?:'hero'|'compact';labelSide?:'above'|'below'};
export const offsetPoint=(anchor:Point,offset:Point={x:0,y:0}):Point=>({x:anchor.x+offset.x,y:anchor.y+offset.y});
export const textBounds=(text:string,baseline:Point,size=34):Bounds=>{
  // Conservative Arial estimate; Studio checks use actual SVG text boxes.
  const units=[...text].reduce((n,c)=>n+(/[ilI., ']/.test(c)?0.3:/[MW@]/.test(c)?0.9:/[A-Z]/.test(c)?0.67:0.55),0);
  const width=units*size*1.06;
  return {x:baseline.x-width/2,y:baseline.y-size*1.12,width,height:size*1.4};
};
export const unionBounds=(items:readonly Bounds[]):Bounds=>{
  if(!items.length) throw new Error('Bounds need visible content');
  const x=Math.min(...items.map(b=>b.x)),y=Math.min(...items.map(b=>b.y));
  return {x,y,width:Math.max(...items.map(b=>b.x+b.width))-x,height:Math.max(...items.map(b=>b.y+b.height))-y};
};
/** Includes the base, cast-shadow envelope and fixed extrusion, not just the front face. */
export const nodeArtworkBounds=(node:NodeSize):Bounds=>node.treatment==='compact'
  ?{x:node.x-36,y:node.y-15,width:node.width+138,height:node.height+86}
  :{x:node.x-60,y:node.y-30,width:node.width+195,height:node.height+110};
export const nodeLabelAnchor=(node:NodeSize,offset:Point={x:0,y:0}):Point=>{
  const b=nodeArtworkBounds(node);
  return offsetPoint({x:b.x+b.width/2,y:node.labelSide==='above'?b.y-32:b.y+b.height+30},offset);
};
export const labeledNodeBounds=(node:NodeSize,label:string,subtitle?:string,offset?:Point):Bounds=>{
  const p=nodeLabelAnchor(node,offset),size=node.treatment==='compact'?32:34;
  const title=textBounds(label,p,size),sub=subtitle?textBounds(subtitle,offsetPoint(p,{x:0,y:34}),23):title;
  return unionBounds([nodeArtworkBounds(node),{x:Math.min(title.x,sub.x)-16,y:p.y-36,width:Math.max(title.width,sub.width)+32,height:subtitle?84:52}]);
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
