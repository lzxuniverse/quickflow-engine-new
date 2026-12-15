import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneCanvas,IsoNode,Connector,Packet,RoutePulse,SystemBoundary,EvidenceLayout,TakeawayLayout,ContinuityView,palette as C,attachedRoute,activityAt,pointOnRoute,reveal,routeSegment,routeLength} from './index';

/** One existing engine composition demonstrates the standard API; no episode imports or CSS. */
export const DefaultsExample:React.FC=()=>{
 const frame=useCurrentFrame();
 const evidence=frame>=90&&frame<150,results=frame>=150,origin=results?150:evidence?90:0;
 const source={x:220,y:410,width:140,height:100,ports:[{id:'out',x:140,y:50,direction:'out' as const}]};
 const gate={x:780,y:360,width:240,height:200,ports:[{id:'in',x:0,y:100,direction:'in' as const},{id:'out',x:240,y:100,direction:'out' as const}]};
 const service={x:1470,y:410,width:140,height:100,ports:[{id:'in',x:0,y:50,direction:'in' as const}]};
 const incoming=attachedRoute({node:source,port:'out'},{node:gate,port:'in'}),outgoing=attachedRoute({node:gate,port:'out'},{node:service,port:'in'});
 const track=routeSegment(incoming,0,(routeLength(incoming)-22)/routeLength(incoming)),p=reveal(frame,20,50);
 return <SceneCanvas id="quickflow-defaults" frame={frame} soundCues={[{id:'R-travel',kind:'travel',frame:20,durationSeconds:50/30}]} entranceAt={origin} kind={results?'results':evidence?'evidence':'architecture'} scene={results?'03 / TAKEAWAYS':evidence?'02 / EVIDENCE':'01 / FOLLOW THE REQUEST'} heading={results?'Clear checks. Predictable flow.':evidence?'Authenticate. Then validate.':'One request. A visible path.'} message={results?'Each decision has a defined owner.':evidence?'Three distinct checks, with different responsibilities.':'Source → check → service'}>
  {results?<TakeawayLayout items={[{title:'Identity',detail:'Keep one message identity through each handoff.'},{title:'Order',detail:'Authenticate before business validation.'},{title:'Evidence',detail:'Show the reason for each outcome.'}]}/>:evidence?<EvidenceLayout cards={[
   {title:'Signature',lines:['Authenticate the original bytes.','Use the agreed signing contract.'],accent:C.cyan},
   {title:'Freshness',lines:['Check the authenticated time.','Apply the provider tolerance.'],accent:C.violet},
   {title:'Business rules',lines:['Validate the event and record.','Only then apply the effect.'],accent:C.cyan},
  ]} activeIndex={frame<135?1:2}/>:<ContinuityView at={72} from={{x:0,y:0,scale:1}} to={{x:-95,y:-45,scale:1.12}}>
   <SystemBoundary id="example-system" x={700} y={300} width={1000} height={365} label="Processing system"/>
   <IsoNode id="example-source" role="client" {...source} label="Source" accent={C.cyan} order={0}/>
   <IsoNode id="example-gate" role="verifier" {...gate} treatment="hero" label="Check" accent={C.cyan} order={1} state={activityAt(frame,{arrivals:[70],process:{from:70,to:85},resolvedAt:86})}/>
   <IsoNode id="example-service" role="server" {...service} label="Service" accent={C.violet} order={2}/>
   <Connector id="example-incoming" points={incoming}/>
   <Connector id="example-outgoing" points={outgoing}/>
   <Packet id="R" label="Request R" {...pointOnRoute(track,p)} outcome="pending"/>
   <RoutePulse id="example-request" points={track} progress={p} moving={frame>=20&&frame<70} outcome="pending"/>
  </ContinuityView>}
 </SceneCanvas>;
};
