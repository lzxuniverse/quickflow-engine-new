import {typography,visualDefaults,type Point} from './tokens';
import readableWidths from './readable-widths.json';
import displayWidths from './block-widths.json';
import {platformSideAnchor} from './IsoPlatform';
import {ease} from './motion';

export type Bounds=Point & {width:number;height:number};
/** Keep the pre-compaction camera extent so auto-fit cannot undo compact spacing. */
export const reserveDiagramBounds=(content:Bounds,reference?:Bounds):Bounds=>reference?{
 x:content.x+content.width/2-Math.max(content.width,reference.width)/2,
 y:content.y+content.height/2-Math.max(content.height,reference.height)/2,
 width:Math.max(content.width,reference.width),height:Math.max(content.height,reference.height),
}:content;
/** Expands horizontal column spacing of sparse scenes to fill the viewport at maxScale without changing block size. */
export const expandDiagramColumns=<Actor extends string,T extends NodeSize>(nodes:Readonly<Record<Actor,T>>,visibleActors:ReadonlySet<Actor>,viewport:Bounds,maxScale:number,padding=60,fillRatio=0.9):Record<Actor,T>=>{
 const visible=[...visibleActors].map(id=>nodes[id]);
 if(visible.length<2)return {...nodes};
 const minX=Math.min(...visible.map(n=>n.x));
 const rightmost=visible.reduce((a,b)=>b.x+b.width>a.x+a.width?b:a);
 const currentSpan=rightmost.x-minX;
 if(currentSpan<=0)return {...nodes};
 const targetWorldWidth=(viewport.width-48)*fillRatio/Math.max(0.01,maxScale)-padding*2;
 const targetSpan=targetWorldWidth-rightmost.width;
 if(targetSpan<=currentSpan)return {...nodes};
 const stretch=targetSpan/currentSpan;
 return Object.fromEntries(
  (Object.keys(nodes) as Actor[]).map(id=>[id,{...nodes[id],x:Math.round(minX+(nodes[id].x-minX)*stretch)}]),
 ) as Record<Actor,T>;
};
/** Fit the complete diagram tree, including labels/badges, into a reserved region. */
export const fitDiagramView=(content:Bounds,viewport:Bounds,maxScale=1.6,padding=24)=>{
 if(content.width<=0||content.height<=0||viewport.width<=padding*2||viewport.height<=padding*2)throw new Error('Invalid diagram camera bounds');
 const scale=Math.min(maxScale,(viewport.width-padding*2)/content.width,(viewport.height-padding*2)/content.height);
 return {x:viewport.x+viewport.width/2-(content.x+content.width/2)*scale,y:viewport.y+viewport.height/2-(content.y+content.height/2)*scale,scale};
};
/** The same deterministic camera pose is used by drawing and projected motion timing. */
export const diagramViewAt=(content:Bounds,viewport:Bounds,{previousContent,maxScale=1.6,referenceRowReserve=0,frame,origin}:{previousContent?:Bounds;maxScale?:number;referenceRowReserve?:number;frame:number;origin:number})=>{
 const reserved=referenceRowReserve>0?{...viewport,height:Math.max(120,viewport.height-referenceRowReserve)}:viewport;
 const fit=fitDiagramView(content,reserved,maxScale),previous=previousContent?fitDiagramView(previousContent,reserved,maxScale):fit;
 const t=ease((frame-origin)/48);
 return {x:previous.x+(fit.x-previous.x)*t,y:previous.y+(fit.y-previous.y)*t,scale:previous.scale+(fit.scale-previous.scale)*t};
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
export const boundsOverlap=(a:Bounds,b:Bounds,gap=0):boolean=>
  a.x<b.x+b.width+gap&&a.x+a.width+gap>b.x&&a.y<b.y+b.height+gap&&a.y+a.height+gap>b.y;
const segmentHitsBounds=(a:Point,b:Point,box:Bounds,pad=0)=>{
  const left=box.x-pad,right=box.x+box.width+pad,top=box.y-pad,bottom=box.y+box.height+pad;
  const minX=Math.min(a.x,b.x),maxX=Math.max(a.x,b.x),minY=Math.min(a.y,b.y),maxY=Math.max(a.y,b.y);
  return maxX>left&&minX<right&&maxY>top&&minY<bottom;
};
/** Fails fast when visible nodes overlap each other, a host boundary, or an unrelated route. */
export const assertDiagramClearance=<Actor extends string>({nodes,visibleActors,boundary,boundaryMembers=new Set(),routes=[]}:{nodes:Readonly<Record<Actor,NodeSize>>;visibleActors:ReadonlySet<Actor>;boundary?:Bounds;boundaryMembers?:ReadonlySet<Actor>;routes?:readonly {from:Actor;to:Actor;points:readonly Point[]}[]})=>{
  const list=[...visibleActors].map(id=>({id,bounds:nodeArtworkBounds(nodes[id])}));
  for(let i=0;i<list.length;i++){
    const a=list[i];
    if(boundary){
      if(boundaryMembers.has(a.id)){
        if(!containsBounds(boundary,a.bounds))throw Error(`Member ${a.id} extends outside group boundary`);
      }else if(boundsOverlap(a.bounds,boundary,4)){
        throw Error(`Node ${a.id} overlaps group boundary`);
      }
    }
    for(let j=i+1;j<list.length;j++){
      const b=list[j];
      if(boundsOverlap(a.bounds,b.bounds,4))throw Error(`Nodes ${a.id} and ${b.id} overlap`);
    }
  }
  for(const route of routes){
    for(const item of list){
      if(item.id===route.from||item.id===route.to)continue;
      for(let i=1;i<route.points.length;i++){
        if(segmentHitsBounds(route.points[i-1],route.points[i],item.bounds,4))
          throw Error(`Route ${route.from}->${route.to} crosses node ${item.id}`);
      }
    }
  }
};
export const sceneRegions=(headingBottom=240,diagramBottom=800):{heading:Bounds;diagram:Bounds;explanation:Bounds}=>({
  heading:{x:64,y:32,width:1792,height:headingBottom-32},
  diagram:{x:64,y:headingBottom+16,width:1792,height:diagramBottom-headingBottom-16},
  explanation:{x:64,y:diagramBottom+16,width:1792,height:1040-diagramBottom-16},
});
export const containsBounds=(outer:Bounds,inner:Bounds,padding=0)=>inner.x>=outer.x+padding&&inner.y>=outer.y+padding&&inner.x+inner.width<=outer.x+outer.width-padding&&inner.y+inner.height<=outer.y+outer.height-padding;
export const overlaps=(a:Bounds,b:Bounds)=>a.x<b.x+b.width&&a.x+a.width>b.x&&a.y<b.y+b.height&&a.y+a.height>b.y;
export const stopAnchor=(input:Point):Point=>offsetPoint(input,{x:-16,y:42});


export const sparseDiagramDefaults={maxActors:3,spanInNodeWidths:8.5,twoBlockConnectionScale:2/3} as const;
/** Keep three-actor space; compact two-actor port gaps without stretching artwork. */
export const spreadSparseNodes=<T extends Record<string,Bounds>>(nodes:T,visibleIds:readonly string[],options:{maxActors?:number;spanInNodeWidths?:number;twoBlockConnectionScale?:number}={}):T=>{
 const visible=[...new Set(visibleIds)].map(id=>nodes[id]).filter((node):node is T[string]=>Boolean(node)).sort((a,b)=>a.x-b.x);
 if(visible.length<2||visible.length>(options.maxActors??sparseDiagramDefaults.maxActors))return nodes;
 const first=visible[0],last=visible[visible.length-1],left=first.x+first.width/2,right=last.x+last.width/2;
 if(right-left<Math.max(first.width,last.width))return nodes; // Preserve genuinely vertical arrangements.
 const average=visible.reduce((sum,node)=>sum+node.width,0)/visible.length;
 const desired=average*(options.spanInNodeWidths??sparseDiagramDefaults.spanInNodeWidths)-(first.width+last.width)/2;
 let distance=Math.max(right-left,desired);
 if(visible.length===2){
  const scale=options.twoBlockConnectionScale??sparseDiagramDefaults.twoBlockConnectionScale;
  if(!(scale>0&&scale<=1))throw Error('Two-block connection scale must be in (0, 1]');
  const portSpan=platformSideAnchor(first.width,first.height,'right').x-platformSideAnchor(last.width,last.height,'left').x;
  distance=portSpan+(distance-portSpan)*scale;
 }
 const factor=distance/(right-left),center=(left+right)/2;
 if(factor===1)return nodes;
 return Object.fromEntries(Object.entries(nodes).map(([id,node])=>[id,{...node,x:center+(node.x+node.width/2-center)*factor-node.width/2}])) as T;
};

/** Production layout contract: carry the reference poses through route/bounds construction. */
export const sparseDiagramLayout=<T extends Record<string,Bounds>>(nodes:T,visibleIds:readonly string[])=>{
 const compact=spreadSparseNodes(nodes,visibleIds);
 const reference=spreadSparseNodes(nodes,visibleIds,{twoBlockConnectionScale:1});
 const pair=[...new Set(visibleIds)].filter(id=>nodes[id]);
 const changed=pair.length===2&&pair.some(id=>compact[id].x!==reference[id].x);
 return {nodes:compact,cameraReferenceNodes:changed?reference:undefined};
};
