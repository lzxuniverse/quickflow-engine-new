import type {Point} from './tokens';

/** Pure helpers: callers supply the frame, ranges and routes. */
export const ease = (n:number) => {const t=Math.max(0,Math.min(1,n));return t*t*(3-2*t);};
export const reveal = (frame:number,start:number,duration:number) => ease((frame-start)/duration);
export const pathData = (points:readonly Point[]) => points.map((p,i)=>`${i?'L':'M'}${p.x} ${p.y}`).join(' ');
export const pointOnRoute = (points:readonly Point[],progress:number):Point => {
  if(!points.length) throw new Error('A packet route needs at least one point');
  const lengths=points.slice(1).map((p,i)=>Math.hypot(p.x-points[i].x,p.y-points[i].y));
  let distance=Math.max(0,Math.min(1,progress))*lengths.reduce((a,b)=>a+b,0);
  for(let i=0;i<lengths.length;i++) {
    if(distance<=lengths[i] && lengths[i]>0) {
      const t=distance/lengths[i];
      return {x:points[i].x+(points[i+1].x-points[i].x)*t,y:points[i].y+(points[i+1].y-points[i].y)*t};
    }
    distance-=lengths[i];
  }
  return points[points.length-1];
};

/** A short route-aligned trail preserves corners instead of cutting across them. */
export const routeSegment = (points:readonly Point[],from:number,to:number):readonly Point[] => {
  const lengths=points.slice(1).map((p,i)=>Math.hypot(p.x-points[i].x,p.y-points[i].y));
  const total=lengths.reduce((a,b)=>a+b,0);
  const lo=Math.max(0,Math.min(1,from))*total,hi=Math.max(0,Math.min(1,to))*total;
  let covered=0;
  const corners=points.slice(1,-1).filter((_,i)=>{covered+=lengths[i];return covered>lo && covered<hi;});
  return [pointOnRoute(points,from),...corners,pointOnRoute(points,to)];
};
export const eventPulse = (frame:number,start:number,duration:number) => frame<start?0:Math.max(0,1-(frame-start)/duration);
export const routeLength=(points:readonly Point[])=>points.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p.x-points[i].x,p.y-points[i].y),0);
