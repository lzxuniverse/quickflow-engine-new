import React from 'react';
import {SceneCanvas} from '../../style2/scene';
import type {PreviewOptions} from '../../style2/appearance';
import {Connector,Packet,OutcomeBadge,RoutePulse} from '../../diagram';
import {palette as C} from '../../style2/tokens';
import {portPoint} from '../../style2/routing';
import {sceneRegions,offsetPoint} from '../../style2/layout';
import {reveal,pointOnRoute} from '../../style2/motion';
import {outcomeState,outcomeTrack,pilotRoutes} from '../model';
import {OverviewNodes} from '../StoryNodes';

export const OutcomesScene:React.FC<PreviewOptions & {frame:number}>=({frame,...appearance})=>{
  const s=outcomeState(frame),surroundings=reveal(frame,24,16);
  const stop=offsetPoint(portPoint(s.gate,'b-in'),{x:-16,y:0});
  const verifiedAnchor=pointOnRoute(pilotRoutes.out.slice(0,2),0.7);
  const regions=sceneRegions(240,900),caption=offsetPoint({x:regions.explanation.x+regions.explanation.width/2,y:regions.explanation.y},{x:0,y:54});
  return <SceneCanvas {...appearance} id="pilot-diagram" frame={1350+frame} scene="04 / Outcomes" regions={regions} heading="Only the verified message continues.">
    <g data-region="diagram">
      <OverviewNodes gate={s.gate} gateState={s.gateState} pmsState={s.pmsState} pmsReceive={s.receive} surroundings={surroundings} attention={1-0.75*reveal(frame,0,48)} outcomes={s.rejected} decisions/>
      <g opacity={surroundings}>
        <Connector id="pilot-a" points={pilotRoutes.a} quiet/>
        <Connector id="pilot-b" points={pilotRoutes.b} quiet blocked={s.rejected}/>
        <Connector id="pilot-out" points={pilotRoutes.out} quiet activeProgress={s.trace} activeOutcome="verified"/>
      </g>
      <RoutePulse id="A" points={outcomeTrack} progress={s.progress} moving={s.moving} outcome="verified"/>
      <Packet id="A" {...s.a} origin="Travel agency" outcome="verified"/>
      <Packet id="B" {...s.b} origin="Unverified source" outcome="rejected" showOutcomeMark={false}/>
      {s.rejected&&<OutcomeBadge id="pilot-rejected" anchor={stop} offset={{x:-180,y:80}} label="Rejected" outcome="rejected"/>}
      {s.trace>0&&<OutcomeBadge id="pilot-verified" anchor={verifiedAnchor} offset={{x:0,y:-48}} label="Verified" outcome="verified"/>}
    </g>
    <g data-region="explanation"><text {...caption} textAnchor="middle" fill={C.muted} fontSize="32">The signature check does not confirm a booking.</text></g>
  </SceneCanvas>;
};
