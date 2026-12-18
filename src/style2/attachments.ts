import type {Point} from './tokens';
import type {Bounds} from './layout';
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
