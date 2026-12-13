import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spec,stateAt,layout,routes} from './timeline';
import {pointOnRoute,routeSegment} from './style2/motion';
import {activityAt,receiveAt} from './style2/activity';
import {labStateAt,labLayout,labRoutes} from './lab-model';
import {attachedRoute,edgeLabelPoint,portPoint} from './style2/routing';

test('composition is exactly fifteen seconds at 30 fps',()=>{assert.equal(spec.durationInFrames/spec.fps,15);assert.equal(spec.width,1920);assert.equal(spec.height,1080);});
test('packets stay neutral before their separate checks',()=>{assert.equal(stateAt(263).aChecked,false);assert.equal(stateAt(264).aChecked,true);assert.equal(stateAt(301).bChecked,false);assert.equal(stateAt(302).bChecked,true);});
test('only A proceeds and final view holds for one second',()=>{assert.equal(stateAt(419).aX,layout.finalX);assert.equal(stateAt(449).bX,layout.dockX);assert.deepEqual(stateAt(419),stateAt(449));});
test('reverse scrubbing returns exactly the same state',()=>{const first=stateAt(275);stateAt(449);stateAt(0);assert.deepEqual(stateAt(275),first);});

test('B originates on an independent route and both arrive before the decision',()=>{
  assert.deepEqual(stateAt(108).b,routes.bTrack[0]);
  assert.notEqual(stateAt(108).a.y,stateAt(108).b.y);
  assert.deepEqual(stateAt(210).a,{x:layout.dockX,y:470});
  assert.deepEqual(stateAt(210).b,{x:layout.dockX,y:540});
  assert.equal(stateAt(210).aOutcome,'pending');
  assert.equal(stateAt(210).bOutcome,'pending');
  assert.equal(stateAt(329).a.x,layout.dockX);
  assert.equal(stateAt(329).aOutcome,'verified');
  assert.equal(stateAt(329).bOutcome,'rejected');
});
test('comparison evidence precedes resolution and disappears for the final hold',()=>{
  assert.equal(stateAt(315).panelReveal,1);
  assert.ok(stateAt(337).panelReveal>0 && stateAt(337).panelReveal<1);
  assert.equal(stateAt(345).panelVisible,false);
  assert.equal(stateAt(449).panelReveal,0);
});
test('distance-based routes keep motion on their connectors through bends',()=>{
  const route=[{x:0,y:0},{x:100,y:0},{x:100,y:200}];
  assert.deepEqual(pointOnRoute(route,0.5),{x:100,y:50});
  assert.deepEqual(pointOnRoute(route,-1),route[0]);
  assert.deepEqual(pointOnRoute(route,2),route[2]);
});

test('send, receive and processing reactions follow their triggering events',()=>{
  assert.ok(stateAt(96).sendIntensity>0);
  assert.equal(stateAt(96).aPacketReveal,0);
  assert.equal(stateAt(106).sendIntensity,0);
  assert.equal(stateAt(203).aArrivalPulse,0);
  assert.equal(stateAt(204).aArrivalPulse,1);
  assert.equal(stateAt(209).bArrivalPulse,0);
  assert.equal(stateAt(210).bArrivalPulse,1);
  assert.equal(stateAt(203).processing,0);
  assert.ok(stateAt(240).processing>0);
  assert.notEqual(stateAt(240).gateState.detailTravel,stateAt(270).gateState.detailTravel);
  assert.equal(stateAt(401).pmsLight,0);
  assert.deepEqual(stateAt(402).a,routes.aOutbound.at(-1));
  assert.equal(stateAt(402).pmsArrivalPulse,1);
  assert.ok(stateAt(410).pmsLight>0);
  assert.equal(stateAt(418).pmsLight,1);
});
test('active trace follows A out of the gate and trails preserve route corners',()=>{
  assert.equal(stateAt(330).verifiedTrace,0);
  assert.ok(stateAt(375).verifiedTrace>0 && stateAt(375).verifiedTrace<1);
  assert.equal(stateAt(402).verifiedTrace,1);
  assert.deepEqual(routeSegment([{x:0,y:0},{x:100,y:0},{x:100,y:200}],0.25,0.5),[{x:75,y:0},{x:100,y:0},{x:100,y:50}]);
});

test('shared activity transitions settle and idle never loops',()=>{
  const schedule={arrivals:[20],process:{from:40,to:70},resolvedAt:90};
  assert.equal(activityAt(0,schedule).phase,'idle');
  assert.equal(activityAt(20,schedule).phase,'receiving');
  assert.equal(activityAt(50,schedule).phase,'processing');
  assert.equal(activityAt(90,schedule).phase,'resolved');
  assert.equal(activityAt(90,schedule).processing,0);
  assert.deepEqual(activityAt(200,schedule),activityAt(500,schedule));
  assert.deepEqual(activityAt(0,{}),activityAt(500,{}));
  assert.equal(activityAt(100,{...schedule,resolvedAt:undefined,rejectedAt:90}).phase,'rejected');
  assert.ok(receiveAt(26,20).travel>0 && receiveAt(26,20).intensity>0);
  assert.equal(receiveAt(36,20).intensity,0);
});
test('the branch lab transfers focus through router and two independent services',()=>{
  assert.equal(labStateAt(90).router.phase,'receiving');
  assert.equal(labStateAt(120).router.phase,'processing');
  assert.equal(labStateAt(192).serviceA.phase,'processing');
  assert.equal(labStateAt(274).serviceB.phase,'processing');
  assert.equal(labStateAt(300).serviceB.phase,'rejected');
  assert.equal(labStateAt(300,false).serviceB.phase,'resolved');
  assert.deepEqual(labStateAt(294).b.point,labStateAt(359).b.point);
  assert.deepEqual(labStateAt(330),labStateAt(359));
  const before=labStateAt(192);labStateAt(359);assert.deepEqual(labStateAt(192),before);
});
test('routes share exact port endpoints and preserve parallel-lane separation',()=>{
  assert.deepEqual(labRoutes.a[0],portPoint(labLayout.router,'a-out'));
  assert.deepEqual(labRoutes.a.at(-1),portPoint(labLayout.serviceA,'in'));
  assert.deepEqual(labRoutes.b.at(-1),portPoint(labLayout.serviceB,'in'));
  assert.ok(labRoutes.b.at(-1)!.y-labRoutes.a.at(-1)!.y>=96);
  assert.throws(()=>attachedRoute({node:labLayout.router,port:'missing'},{node:labLayout.serviceA,port:'in'}));
  assert.throws(()=>attachedRoute({node:labLayout.router,port:'in'},{node:labLayout.serviceA,port:'in'}));
});
test('edge labels default to a horizontal midpoint with packet clearance',()=>{
  const route=[{x:0,y:0},{x:300,y:0},{x:300,y:200}];
  assert.deepEqual(edgeLabelPoint(route,{text:'Request'}),{x:150,y:-48});
  assert.deepEqual(edgeLabelPoint(route,{text:'Request',side:'below'}),{x:150,y:60});
});
