import type {Point} from './tokens';
import {receiveAt,type PacketReceipt} from './activity';

export type RoutePort=Point & {id:string;direction:'in'|'out'};
export type PortOwner=Point & {ports:readonly RoutePort[]};
export type PortEndpoint={node:PortOwner;port:string};
/** Match the exact receiving port; actor-level activity must never broadcast to all inputs. */
export const receiveForPort=<Route extends string>(frame:number,actor:string,port:RoutePort,receipts:readonly PacketReceipt<string,Route>[],endpoints:Readonly<Record<Route,{to:{actor:string;port:string}}>>)=>{
 if(port.direction!=='in')return undefined;
 let latest:number|undefined;
 for(const receipt of receipts){
  if(receipt.actor!==actor||receipt.frame>frame)continue;
  const target=endpoints[receipt.route]?.to;
  if(!target||target.actor!==receipt.actor)throw Error('Receipt does not match its route target');
  if(target.port===port.id)latest=Math.max(latest??-Infinity,receipt.frame);
 }
 if(latest===undefined)return undefined;
 const cue=receiveAt(frame,latest);
 return cue.intensity>0?{...cue,portId:port.id}:undefined;
};
export const portPoint=(node:PortOwner,id:string):Point=>{
  const port=node.ports.find(p=>p.id===id);
  if(!port) throw new Error(`Unknown connection port: ${id}`);
  return {x:Math.round((node.x+port.x)*1000)/1000,y:Math.round((node.y+port.y)*1000)/1000};
};
/** Manual waypoints only: no auto-layout, shared endpoint ownership. */
export const attachedRoute=(from:PortEndpoint,to:PortEndpoint,via:readonly Point[]=[],options:{geometry?:'orthogonal'|'projected'}={}):readonly Point[]=>{
  const source=from.node.ports.find(p=>p.id===from.port),target=to.node.ports.find(p=>p.id===to.port);
  if(source?.direction!=='out' || target?.direction!=='in') throw new Error('Routes must connect an output to an input');
  const points=[portPoint(from.node,from.port),...via,portPoint(to.node,to.port)];
  for(let i=1;i<points.length;i++) {
    if(!Number.isFinite(points[i].x)||!Number.isFinite(points[i].y)||!Number.isFinite(points[i-1].x)||!Number.isFinite(points[i-1].y)) throw new Error('Route points must be finite');
    if(options.geometry!=='projected'&&points[i-1].x!==points[i].x && points[i-1].y!==points[i].y) throw new Error('Add an orthogonal waypoint for each turn');
  }
  return points;
};
/** A single orthogonal lane between actual ports; no independent endpoint coordinates. */
export const attachedElbowRoute=(from:PortEndpoint,to:PortEndpoint,elbowX?:number):readonly Point[]=>{
 const a=portPoint(from.node,from.port),b=portPoint(to.node,to.port);
 const x=elbowX??(a.x+b.x)/2;
 const via=a.x===b.x||a.y===b.y?[]:[{x,y:a.y},{x,y:b.y}];
 return attachedRoute(from,to,via);
};
export type EdgeLabelSpec={text:string;segment?:number;position?:number;side?:'above'|'below';offset?:number};
export const edgeLabelPoint=(points:readonly Point[],label:EdgeLabelSpec):Point=>{
  const horizontal=points.slice(1).map((p,i)=>({i,length:p.y===points[i].y?Math.abs(p.x-points[i].x):0})).sort((a,b)=>b.length-a.length)[0];
  const i=label.segment ?? horizontal?.i ?? 0;
  const a=points[i],b=points[i+1];
  if(!a || !b) throw new Error('Edge label requires a valid route segment');
  const t=Math.max(0.2,Math.min(0.8,label.position ?? 0.5));
  return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t+(label.side==='below'?(label.offset ?? 60):-(label.offset ?? 48))};
};
