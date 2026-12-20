import type {Point} from './tokens';
import {textBounds,type Bounds} from './layout';
import {activeArtworkAt} from './activity';

/** One pose contract for artwork and its screen-facing attached annotations. */
export const artworkPoseAt=(width:number,height:number,frame:number,fps:number,firstAt:number|undefined,strength:number,baseY=-height*.03)=>{
 const live=activeArtworkAt(frame,fps,firstAt,strength),cx=width/2,cy=height*.45;
 return {
  ...live,
  transform:`translate(0 ${baseY+live.y}) translate(${cx} ${cy}) scale(${live.scale}) translate(${-cx} ${-cy})`,
  point:(point:Point):Point=>({x:cx+(point.x-cx)*live.scale,y:cy+(point.y-cy)*live.scale+baseY+live.y}),
 };
};
/** Screen-facing badge follows the artwork pose while text stays upright. */
export const artworkAttachmentAt=(node:Bounds,frame:number,fps:number,firstAt:number|undefined,strength:number,local:Point={x:node.width/2,y:0})=>{
 const point=artworkPoseAt(node.width,node.height,frame,fps,firstAt,strength).point(local);
 return {x:node.x+point.x,y:node.y+point.y};
};

/** Exact line/rectangle clipping, used for annotation clearance rather than path bounding boxes. */
export const routeCrossesBounds=(points:readonly Point[],bounds:Bounds,padding=0)=>{
 for(let j=1;j<points.length;j++){
  const a=points[j-1],b=points[j],dx=b.x-a.x,dy=b.y-a.y;
  const p=[-dx,dx,-dy,dy],q=[a.x-bounds.x+padding,bounds.x+bounds.width+padding-a.x,a.y-bounds.y+padding,bounds.y+bounds.height+padding-a.y];
  let enter=0,exit=1,hit=true;
  for(let i=0;i<4;i++){
   if(p[i]===0){if(q[i]<0){hit=false;break;}continue;}
   const t=q[i]/p[i];if(p[i]<0)enter=Math.max(enter,t);else exit=Math.min(exit,t);
   if(enter>exit){hit=false;break;}
  }
  if(hit)return true;
 }
 return false;
};

/** Keep captions upright and packet-owned; put them beside vertical travel, clear of current routes. */
export const packetCaptionAt=(position:Point,caption:string,heading=0,routes:readonly (readonly Point[])[]=[])=>{
 const halfWidth=textBounds(caption,{x:0,y:0},26).width/2;
 const sine=Math.sin(heading*Math.PI/180);
 const anchor={x:Math.abs(sine)<1e-6?0:Math.abs(sine)*(halfWidth+32),y:-35};
 const initial=textBounds(caption,{x:position.x+anchor.x,y:position.y+anchor.y},26);
 const segments=routes.flatMap(points=>points.slice(1).map((b,i)=>[points[i],b] as const));
 const solve=(axis:'x'|'y',direction:1|-1)=>{
  const pose={...anchor},bounds={...initial},other=axis==='x'?'y':'x';
  for(let pass=0;pass<=segments.length;pass++){
   const hits=segments.filter(segment=>routeCrossesBounds(segment,bounds,8));
   if(!hits.length)break;
   const low=bounds[other]-8,high=bounds[other]+(other==='x'?bounds.width:bounds.height)+8;
   const limits=hits.map(([a,b])=>{
    if(a[other]===b[other])return direction>0?Math.max(a[axis],b[axis]):Math.min(a[axis],b[axis]);
    const first=(low-a[other])/(b[other]-a[other]),last=(high-a[other])/(b[other]-a[other]);
    const enter=Math.max(0,Math.min(first,last)),exit=Math.min(1,Math.max(first,last));
    const values=[a[axis]+(b[axis]-a[axis])*enter,a[axis]+(b[axis]-a[axis])*exit];
    return direction>0?Math.max(...values):Math.min(...values);
   });
   const edge=direction>0?Math.max(...limits)+9:Math.min(...limits)-9;
   const shift=direction>0?edge-bounds[axis]:edge-bounds[axis]-(axis==='x'?bounds.width:bounds.height);
   pose[axis]+=shift;bounds[axis]+=shift;
  }
  return {...pose,bounds};
 };
 if(!segments.some(segment=>routeCrossesBounds(segment,initial,8)))return {...anchor,bounds:initial};
 // Choose the smallest safe correction, avoiding a distant label above the whole route.
 return [solve('y',-1),solve('x',1),solve('x',-1)].sort((a,b)=>
  Math.hypot(a.x-anchor.x,a.y-anchor.y)-Math.hypot(b.x-anchor.x,b.y-anchor.y))[0];
};
