import type {Point} from './tokens';
import type {Bounds} from './layout';
import {activeArtworkAt} from './activity';

/** One pose contract for artwork and its screen-facing attached annotations. */
export const artworkPoseAt=(width:number,height:number,frame:number,fps:number,firstAt:number|undefined,strength:number,baseY=-height*.03)=>{
 const live=activeArtworkAt(frame,fps,firstAt,strength),cx=width/2,cy=height*.45;
 const radians=live.angle*Math.PI/180;
 return {
  ...live,
  transform:`translate(0 ${baseY+live.y}) translate(${cx} ${cy}) rotate(${live.angle}) scale(${live.scale}) translate(${-cx} ${-cy})`,
  point:(point:Point):Point=>{const x=(point.x-cx)*live.scale,y=(point.y-cy)*live.scale;return {x:cx+x*Math.cos(radians)-y*Math.sin(radians),y:cy+x*Math.sin(radians)+y*Math.cos(radians)+baseY+live.y};},
 };
};
/** Screen-facing badge follows the artwork pose while text stays upright. */
export const artworkAttachmentAt=(node:Bounds,frame:number,fps:number,firstAt:number|undefined,strength:number,local:Point={x:node.width/2,y:0})=>{
 const point=artworkPoseAt(node.width,node.height,frame,fps,firstAt,strength).point(local);
 return {x:node.x+point.x,y:node.y+point.y};
};
