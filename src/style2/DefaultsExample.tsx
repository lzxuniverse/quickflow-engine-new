import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneCanvas,IsoNode,Connector,Packet,RoutePulse,SystemBoundary,EvidenceLayout,TakeawayLayout,ContinuityView,palette as C,attachedRoute,activityAt,pointOnRoute,reveal,routeSegment,routeLength,platformSideAnchor} from './index';

export const defaultsExampleActors=[
 {id:'example-source',actor:'client'},
 {id:'example-gate',actor:'authentication-service'},
 {id:'example-service',actor:'backend-service'},
] as const;

/** One existing engine composition demonstrates the standard API; no episode imports or CSS. */
export const DefaultsExampleView:React.FC<{frame:number;soundEnabled?:boolean}>=({frame,soundEnabled=true})=>{
 const evidence=frame>=90&&frame<150,results=frame>=150,origin=results?150:evidence?90:0;
 const baseline=360+platformSideAnchor(240,200,'left').y,smallY=baseline-platformSideAnchor(140,100,'left').y;
 const source={x:220,y:smallY,width:140,height:100,ports:[{id:'out',...platformSideAnchor(140,100,'right'),direction:'out' as const}]};
 const gate={x:780,y:360,width:240,height:200,ports:[{id:'in',...platformSideAnchor(240,200,'left'),direction:'in' as const},{id:'out',...platformSideAnchor(240,200,'right'),direction:'out' as const}]};
 const service={x:1470,y:smallY,width:140,height:100,ports:[{id:'in',...platformSideAnchor(140,100,'left'),direction:'in' as const}]};
 const incoming=attachedRoute({node:source,port:'out'},{node:gate,port:'in'}),outgoing=attachedRoute({node:gate,port:'out'},{node:service,port:'in'});
 const track=routeSegment(incoming,0,(routeLength(incoming)-22)/routeLength(incoming)),p=reveal(frame,20,50);
 return <SceneCanvas id="quickflow-defaults" frame={frame} actors={defaultsExampleActors} soundEnabled={soundEnabled} soundCues={[{id:'R-travel',kind:'travel',frame:20,durationSeconds:50/30}]} entranceAt={origin} kind={results?'results':evidence?'evidence':'architecture'} scene={results?'03 / TAKEAWAYS':evidence?'02 / EVIDENCE':'01 / FOLLOW THE REQUEST'} heading={results?'REQUEST FLOW SUMMARY':evidence?'AUTHENTICATION AND VALIDATION':'REQUEST PROCESSING'}>
  {results?<TakeawayLayout items={[{title:'Identity',detail:'Keep one message identity through each handoff.'},{title:'Order',detail:'Authenticate before business validation.'},{title:'Evidence',detail:'Show the reason for each outcome.'}]}/>:evidence?<EvidenceLayout cards={[
   {title:'Signature',lines:['Authenticate the original bytes.','Use the agreed signing contract.'],accent:C.cyan},
   {title:'Freshness',lines:['Check the authenticated time.','Apply the provider tolerance.'],accent:C.violet},
   {title:'Business rules',lines:['Validate the event and record.','Only then apply the effect.'],accent:C.cyan},
  ]} activeIndex={frame<135?1:2}/>:<ContinuityView at={72} from={{x:0,y:0,scale:1}} to={{x:-95,y:-45,scale:1.12}}>
   <SystemBoundary id="example-system" x={700} y={300} width={1000} height={365} label="Processing system"/>
   <IsoNode id="example-source" role="client" actorKey="client" {...source} label="Source" order={0}/>
   <IsoNode id="example-gate" role="verifier" actorKey="authentication-service" {...gate} treatment="hero" label="Check" order={1} state={activityAt(frame,{arrivals:[70],process:{from:70,to:85},resolvedAt:86})}/>
   <IsoNode id="example-service" role="server" actorKey="backend-service" {...service} label="Service" order={2}/>
   <Connector id="example-incoming" points={incoming}/>
   <Connector id="example-outgoing" points={outgoing}/>
   <Packet id="R" label="Request R" {...pointOnRoute(track,p)} outcome="pending"/>
   <RoutePulse id="example-request" points={track} progress={p} moving={frame>=20&&frame<70} outcome="pending"/>
  </ContinuityView>}
 </SceneCanvas>;
};
export const DefaultsExample:React.FC=()=><DefaultsExampleView frame={useCurrentFrame()}/>;
