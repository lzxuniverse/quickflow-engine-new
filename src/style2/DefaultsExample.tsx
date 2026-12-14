import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneCanvas,IsoNode,Connector,Packet,RoutePulse,RaisedCard,SystemBoundary,palette as C,attachedRoute,activityAt,pointOnRoute,reveal,routeSegment,routeLength} from './index';

/** Engine example built through the normal scene API, without episode artwork or CSS. */
export const DefaultsExample:React.FC=()=>{
 const frame=useCurrentFrame();
 const source={x:220,y:400,width:140,height:100,ports:[{id:'out',x:140,y:50,direction:'out' as const}]};
 const gate={x:780,y:350,width:240,height:200,ports:[{id:'in',x:0,y:100,direction:'in' as const},{id:'out',x:240,y:100,direction:'out' as const}]};
 const service={x:1470,y:400,width:140,height:100,ports:[{id:'in',x:0,y:50,direction:'in' as const}]};
 const incoming=attachedRoute({node:source,port:'out'},{node:gate,port:'in'}),outgoing=attachedRoute({node:gate,port:'out'},{node:service,port:'in'});
 const track=routeSegment(incoming,0,(routeLength(incoming)-22)/routeLength(incoming)),p=reveal(frame,20,80);
 return <SceneCanvas id="quickflow-defaults" frame={frame} scene="Engine defaults" heading="One focal node. One clear path.">
  <SystemBoundary id="example-system" x={700} y={280} width={1000} height={365} label="Processing system"/>
  <IsoNode id="example-source" role="client" {...source} label="Source" accent={C.cyan}/>
  <IsoNode id="example-gate" role="verifier" {...gate} treatment="hero" label="Check" accent={C.amber} state={activityAt(frame,{arrivals:[100],process:{from:100,to:135},resolvedAt:145})}/>
  <IsoNode id="example-service" role="server" {...service} label="Service" accent={C.violet}/>
  <Connector id="example-incoming" points={incoming}/>
  <Connector id="example-outgoing" points={outgoing}/>
  <Packet id="R" label="Request R" {...pointOnRoute(track,p)} outcome="pending"/>
  <RoutePulse id="example-request" points={track} progress={p} moving={frame>=20&&frame<100} outcome="pending"/>
  <RaisedCard x={200} y={710} width={650} title="Current step" lines={['Follow the request to its input.','Keep the supporting services quiet.']} active={frame>=100}/>
  <RaisedCard x={1000} y={710} width={650} title="Next step" lines={['Node names remain plain.','The request keeps its identity.']}/>
 </SceneCanvas>;
};
