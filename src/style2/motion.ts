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
/** One sampled rounded centerline for the visible stroke, packet and leading light. */
export const roundedRoute=(input:readonly Point[],radius=18):readonly Point[]=>{
 const p=input.filter((v,i)=>i===0||Math.hypot(v.x-input[i-1].x,v.y-input[i-1].y)>.01);
 if(p.length<3)return p;
 const out:Point[]=[p[0]];
 for(let i=1;i<p.length-1;i++){
  const a=p[i-1],b=p[i],c=p[i+1],ab=Math.hypot(b.x-a.x,b.y-a.y),bc=Math.hypot(c.x-b.x,c.y-b.y);
  const r=Math.min(radius,ab*.4,bc*.4);
  const entry={x:b.x-(b.x-a.x)*r/ab,y:b.y-(b.y-a.y)*r/ab},exit={x:b.x+(c.x-b.x)*r/bc,y:b.y+(c.y-b.y)*r/bc};
  out.push(entry);
  for(let j=1;j<=12;j++){const t=j/12,u=1-t;out.push({x:u*u*entry.x+2*u*t*b.x+t*t*exit.x,y:u*u*entry.y+2*u*t*b.y+t*t*exit.y});}
 }
 out.push(p.at(-1)!);return out;
};
export const routeHeadingAt=(points:readonly Point[],progress:number)=>{
 const delta=2/Math.max(1,routeLength(points)),a=pointOnRoute(points,Math.max(0,progress-delta)),b=pointOnRoute(points,Math.min(1,progress+delta));
 return Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
};

/** One-shot ease-out settling; no springs, idle loops or randomness. */
export const settle=(frame:number,at:number,duration=18)=>{
 const t=duration<=0?(frame>=at?1:0):Math.max(0,Math.min(1,(frame-at)/duration));
 return 1-(1-t)**4;
};
export const entranceAt=(frame:number,at:number,duration=18)=>{
 const p=settle(frame,at,duration);return {opacity:p,y:24*(1-p),scale:0.985+0.015*p};
};
export type ViewPose={x:number;y:number;scale:number};
export const viewAt=(frame:number,at:number,from:ViewPose,to:ViewPose,duration=24):ViewPose=>{
 const p=settle(frame,at,duration);
 return {x:from.x+(to.x-from.x)*p,y:from.y+(to.y-from.y)*p,scale:from.scale+(to.scale-from.scale)*p};
};
