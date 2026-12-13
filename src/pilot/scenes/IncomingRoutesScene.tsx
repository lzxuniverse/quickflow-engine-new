import React from 'react';
import {SceneCanvas} from '../../style2/scene';
import type {PreviewOptions} from '../../style2/appearance';
import {Connector,Packet,RoutePulse} from '../../diagram';
import {reveal,routeLength} from '../../style2/motion';
import {incomingState,incomingATrack,incomingBTrack,pilotRoutes,spokenCues} from '../model';
import {OverviewNodes} from '../StoryNodes';
import {sceneRegions} from '../../style2/layout';

export const IncomingRoutesScene:React.FC<PreviewOptions & {frame:number}>=({frame,...appearance})=>{
  const s=incomingState(frame);
  const focus=s.aMoving?'A':s.bMoving?'B':undefined;
  const aLight=(routeLength(pilotRoutes.a)-60-routeLength(incomingATrack)+routeLength(incomingATrack)*s.aProgress)/routeLength(pilotRoutes.a);
  const bLight=routeLength(incomingBTrack)*s.bProgress/routeLength(pilotRoutes.b);
  return <SceneCanvas {...appearance} id="pilot-diagram" frame={360+frame} scene="02 / Incoming routes" regions={sceneRegions(240,1000)} heading="Two sources. One hotel entry point." message="A and B reach the same verifier. Neither is verified yet.">
    <g data-region="diagram">
      <OverviewNodes gateState={s.gate} aReceive={s.aReceive} bReceive={s.bReceive} surroundings={reveal(frame,0,24)} attention={s.gate.phase==='receiving'?1:focus?0.45:0.75}/>
      <g opacity={reveal(frame,0,24)}>
        <Connector id="pilot-a" points={pilotRoutes.a} quiet={focus!=='A'}/>
        <Connector id="pilot-b" points={pilotRoutes.b} quiet={focus!=='B'}/>
        <Connector id="pilot-out" points={pilotRoutes.out} quiet/>
      </g>
      <RoutePulse id="A" points={pilotRoutes.a} progress={aLight} moving={focus==='A'} outcome="pending"/>
      <RoutePulse id="B" points={pilotRoutes.b} progress={bLight} moving={focus==='B'} outcome="pending"/>
      <Packet id="A" {...s.a} origin="Travel agency" outcome="pending"/>
      {frame>=spokenCues.routes.startB&&<Packet id="B" {...s.b} origin="Unverified source" outcome="pending"/>}
    </g>
  </SceneCanvas>;
};
