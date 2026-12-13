import {activityAt,receiveAt} from './style2/activity';
import {attachedRoute,portPoint} from './style2/routing';
import {pointOnRoute,reveal,routeLength,routeSegment} from './style2/motion';
import type {Outcome,Point} from './style2/tokens';

export const labLayout={
  source:{x:120,y:490,width:150,height:90,ports:[{id:'out',x:150,y:45,direction:'out'}]},
  router:{x:650,y:420,width:240,height:200,ports:[{id:'in',x:0,y:115,direction:'in'},{id:'a-out',x:240,y:70,direction:'out'},{id:'b-out',x:240,y:160,direction:'out'}]},
  serviceA:{x:1300,y:360,width:170,height:90,ports:[{id:'in',x:0,y:20,direction:'in'},{id:'out',x:170,y:20,direction:'out'}]},
  serviceB:{x:1300,y:680,width:170,height:90,ports:[{id:'in',x:0,y:20,direction:'in'},{id:'out',x:170,y:20,direction:'out'}]},
  resultA:{x:1690,y:380,ports:[{id:'in',x:0,y:0,direction:'in'}]},
  resultB:{x:1690,y:700,ports:[{id:'in',x:0,y:0,direction:'in'}]},
} as const;
const input=attachedRoute({node:labLayout.source,port:'out'},{node:labLayout.router,port:'in'});
const a=attachedRoute({node:labLayout.router,port:'a-out'},{node:labLayout.serviceA,port:'in'},[{x:1040,y:490},{x:1040,y:380}]);
const b=attachedRoute({node:labLayout.router,port:'b-out'},{node:labLayout.serviceB,port:'in'},[{x:1040,y:580},{x:1040,y:700}]);
const aOut=attachedRoute({node:labLayout.serviceA,port:'out'},{node:labLayout.resultA,port:'in'});
const bOut=attachedRoute({node:labLayout.serviceB,port:'out'},{node:labLayout.resultB,port:'in'});
const dock=(route:readonly Point[])=>routeSegment(route,0,(routeLength(route)-60)/routeLength(route));
export const labRoutes={input,a,b,aOut,bOut,trunk:dock(input)};
const branch=(f:number,inbound:readonly Point[],outbound:readonly Point[],start:number,arrival:number,decision:number,blocked:boolean)=>{
  const incoming=dock(inbound);
  const onward=[incoming.at(-1)!,...outbound];
  const resolved=f>=decision;
  const continuing=resolved&&!blocked;
  const route=continuing?onward:incoming;
  const progress=continuing?reveal(f,decision,12):reveal(f,start,arrival-start);
  const outcome:Outcome=resolved?(blocked?'rejected':'verified'):'pending';
  return {route,progress,outcome,point:pointOnRoute(route,progress),visible:f>=start,
    moving:f>=start&&f<arrival || continuing&&f<decision+12,
    trace:continuing?Math.max(0,Math.min(1,(progress*routeLength(onward)-(routeLength(onward)-routeLength(outbound)))/routeLength(outbound))):0,
    receive:receiveAt(f,arrival)};
};
export const labStateAt=(frame:number,reject=true)=>{
  const f=Math.max(0,Math.min(359,frame));
  const router=activityAt(f,{arrivals:[90],process:{from:106,to:128},resolvedAt:144});
  const serviceA=activityAt(f,{arrivals:[174],process:{from:184,to:202},resolvedAt:216});
  const serviceB=activityAt(f,{arrivals:[254],process:{from:266,to:282},...(reject?{rejectedAt:294}:{resolvedAt:294})});
  const trunkProgress=reveal(f,44,46);
  return {router,serviceA,serviceB,source:activityAt(f,{}),reveal:reveal(f,0,24),pathReveal:reveal(f,20,20),
    trunk:{point:pointOnRoute(labRoutes.trunk,trunkProgress),progress:trunkProgress,moving:f>=44&&f<90,visible:f>=44&&f<144,receive:receiveAt(f,90)},
    a:branch(f,a,aOut,144,174,216,false),b:branch(f,b,bOut,228,254,294,reject),
    phase:f<44?'Overview':f<90?'Active request':f<144?'Route the request':f<228?'Service A':f<294?'Service B':'Results',
  };
};
