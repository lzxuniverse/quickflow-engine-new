import {reveal,pointOnRoute,routeSegment,eventPulse,routeLength} from './style2/motion';
import type {Outcome,Point} from './style2/tokens';
import {activityAt,receiveAt} from './style2/activity';
import {attachedRoute,portPoint} from './style2/routing';

export const spec = {id:'QuickFlowWebhookStyleTest',width:1920,height:1080,fps:30,durationInFrames:450} as const;
/** Episode-owned layout, route geometry and timing. */
export const layout = {
  ota:{x:180,y:420,width:190,height:145,ports:[{id:'a-out',x:190,y:50,direction:'out'}]},
  gate:{x:990,y:390,width:240,height:200,ports:[{id:'a-in',x:0,y:80,direction:'in'},{id:'b-in',x:0,y:150,direction:'in'},{id:'a-out',x:240,y:80,direction:'out'}]},
  pms:{x:1450,y:430,width:180,height:140,ports:[{id:'verified-in',x:0,y:18,direction:'in'}]},
  source:{x:540,y:705,ports:[{id:'out',x:0,y:0,direction:'out'}]},
  dockX:930,finalX:1450,
} as const;
const aInbound=attachedRoute({node:layout.ota,port:'a-out'},{node:layout.gate,port:'a-in'});
const bInbound=attachedRoute({node:layout.source,port:'out'},{node:layout.gate,port:'b-in'},[{x:760,y:705},{x:760,y:540}]);
const aOutbound=attachedRoute({node:layout.gate,port:'a-out'},{node:layout.pms,port:'verified-in'},[{x:1400,y:470},{x:1400,y:448}]);
const aTrack=routeSegment(aInbound,0,(routeLength(aInbound)-60)/routeLength(aInbound));
const bTrack=routeSegment(bInbound,0,(routeLength(bInbound)-60)/routeLength(bInbound));
export const routes={aInbound,bInbound,aOutbound,aTrack,bTrack,aResolve:[aTrack.at(-1)!,portPoint(layout.gate,'a-out'),...aOutbound.slice(1)]} as const satisfies Record<string,readonly Point[]>;
export const stateAt = (frame:number) => {
  const f=Math.max(0,Math.min(449,frame));
  const aChecked=f>=264, bChecked=f>=302;
  const aOutcome:Outcome=aChecked?'verified':'pending';
  const bOutcome:Outcome=bChecked?'rejected':'pending';
  const aProgress=f>=330?reveal(f,330,72):reveal(f,106,98);
  const aRoute=f>=330?routes.aResolve:routes.aTrack;
  const bProgress=reveal(f,108,102);
  const a=pointOnRoute(aRoute,aProgress);
  const b=pointOnRoute(routes.bTrack,bProgress);
  const panelReveal=reveal(f,210,15)*(1-reveal(f,330,15));
  const otaState=f<124?activityAt(f,{process:{from:90,to:102},resolvedAt:106}):activityAt(f,{});
  const gateState=activityAt(f,{arrivals:[204,210],process:{from:210,to:315},resolvedAt:330});
  const pmsState=activityAt(f,{arrivals:[402],resolvedAt:418});
  const aReceive=receiveAt(f,204),bReceive=receiveAt(f,210),pmsReceive=receiveAt(f,402);
  return {
    otaReveal:reveal(f,0,24),gateReveal:reveal(f,16,24),pmsReveal:reveal(f,32,24),
    boundaryReveal:reveal(f,35,25),pathsReveal:reveal(f,40,22),
    aPathReveal:reveal(f,40,26),bPathReveal:reveal(f,52,28),outPathReveal:reveal(f,60,24),
    aPacketReveal:reveal(f,104,4),bPacketReveal:reveal(f,106,6),
    sendSweep:reveal(f,90,16),sendIntensity:reveal(f,90,4)*(1-reveal(f,102,4)),
    sendPulse:eventPulse(f,106,18),aArrivalPulse:aReceive.port,bArrivalPulse:bReceive.port,
    pmsArrivalPulse:pmsReceive.port,pmsLight:pmsReceive.travel,
    otaState,gateState,pmsState,aReceive,bReceive,pmsReceive,
    processing:gateState.processing,
    aRoute,aProgress,bProgress,
    aTrail:routeSegment(aRoute,aProgress-0.075,aProgress),bTrail:routeSegment(routes.bTrack,bProgress-0.075,bProgress),
    aMoving:(f>=106 && f<204)||(f>=330 && f<402),bMoving:f>=108 && f<210,
    verifiedTrace:f<330?0:Math.max(0,Math.min(1,(aProgress*routeLength(routes.aResolve)-(routeLength(routes.aResolve)-routeLength(routes.aOutbound)))/routeLength(routes.aOutbound))),
    a,b,aX:a.x,bX:b.x,aOutcome,bOutcome,aChecked,bChecked,
    compare:f>=210 && f<330,follow:f>=90 && f<210,resolve:f>=330,
    panelVisible:f>=210 && f<345,panelReveal,
    emphasis:reveal(f,210,15)*(1-reveal(f,270,15)),
    sweepAngle:-85+200*reveal(f,210,75),
    phase:f<90?'01 / Establish':f<210?'02 / Follow':f<330?'03 / Compare':'04 / Resolve',
    aPulse:aChecked?Math.max(0,1-(f-264)/24):0,
    bPulse:bChecked?Math.max(0,1-(f-302)/24):0,
  };
};
