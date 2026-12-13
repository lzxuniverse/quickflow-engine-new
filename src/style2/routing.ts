import type {Point} from './tokens';

export type RoutePort=Point & {id:string;direction:'in'|'out'};
export type PortOwner=Point & {ports:readonly RoutePort[]};
export type PortEndpoint={node:PortOwner;port:string};
export const portPoint=(node:PortOwner,id:string):Point=>{
  const port=node.ports.find(p=>p.id===id);
  if(!port) throw new Error(`Unknown connection port: ${id}`);
  return {x:node.x+port.x,y:node.y+port.y};
};
/** Manual waypoints only: no auto-layout, shared endpoint ownership. */
export const attachedRoute=(from:PortEndpoint,to:PortEndpoint,via:readonly Point[]=[]):readonly Point[]=>{
  const source=from.node.ports.find(p=>p.id===from.port),target=to.node.ports.find(p=>p.id===to.port);
  if(source?.direction!=='out' || target?.direction!=='in') throw new Error('Routes must connect an output to an input');
  const points=[portPoint(from.node,from.port),...via,portPoint(to.node,to.port)];
  for(let i=1;i<points.length;i++) {
    if(points[i-1].x!==points[i].x && points[i-1].y!==points[i].y) throw new Error('Add an orthogonal waypoint for each turn');
  }
  return points;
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
