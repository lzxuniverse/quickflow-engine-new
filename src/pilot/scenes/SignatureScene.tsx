import React from 'react';
import {SceneCanvas} from '../../style2/scene';
import type {PreviewOptions} from '../../style2/appearance';
import {IsoNode,ComparisonPanel,Packet,FocusSweep,SystemBoundary,Connector} from '../../diagram';
import {palette as C} from '../../style2/tokens';
import {reveal} from '../../style2/motion';
import {fitBoundary,labeledNodeBounds,nodeArtworkBounds,sceneRegions} from '../../style2/layout';
import {mechanismGate,queuedPacket,signatureState,spokenCues} from '../model';
import {webhookMaterials as M} from '../../webhook/materials';
import {VerifierFace} from '../../webhook/VerifierFace';
import {expected,receivedB} from '../../webhook/signatures';
import {portPoint} from '../../style2/routing';

export const SignatureScene:React.FC<PreviewOptions & {frame:number}>=({frame,...appearance})=>{
  const gate=mechanismGate(frame),s=signatureState(frame),fitted=fitBoundary([labeledNodeBounds(gate,'Signature verifier')],20);
  // Both queued A/B cards sit fully inside the hotel boundary and contact its entry ports.
  const group={...fitted,x:gate.x-120,width:fitted.x+fitted.width-(gate.x-120)};
  const spoken=spokenCues.signature;
  const active=frame>=spoken.compareStart&&frame<spoken.match?'A':frame>=spoken.match+12&&frame<spoken.mismatch?'B':undefined;
  const cue=active?`Comparing ${active}`:frame>=spoken.mismatch?'Comparison complete':frame<spoken.compareStart?'Recompute expected':'Signature comparison';
  return <SceneCanvas {...appearance} id="pilot-diagram" frame={810+frame} scene="03 / Signature check" regions={sceneRegions(240,960)} heading="Received must match expected." message="Expected is recomputed locally; the shared secret stays inside.">
    <g data-region="diagram">
      <g opacity={reveal(frame,24,16)}><SystemBoundary id="pilot-mechanism" {...group} label="Inside the hotel system"/></g>
      <FocusSweep x={gate.x+gate.width/2} y={gate.y+120} radius={165} clip={nodeArtworkBounds(gate)} opacity={s.sweep} angle={s.angle} color={C.amber}/>
      <IsoNode id="pilot-gate" role="verifier" {...gate} label="Signature verifier" accent={C.amber} material={M.verifier} state={s.gate} attention={1}>
        <VerifierFace width={gate.width} a={s.aOutcome} b={s.bOutcome} showIds/>
      </IsoNode>
      <Connector id="pilot-a-dock" points={[queuedPacket(gate,'a-in'),portPoint(gate,'a-in')]} quiet/>
      <Connector id="pilot-b-dock" points={[queuedPacket(gate,'b-in'),portPoint(gate,'b-in')]} quiet/>
      <Packet id="A" {...queuedPacket(gate,'a-in')} origin="Travel agency" outcome={s.aOutcome}/>
      <Packet id="B" {...queuedPacket(gate,'b-in')} origin="Unverified source" outcome={s.bOutcome}/>
      <ComparisonPanel x={930} y={330} width={880} layout="stacked" opacity={reveal(frame,32,16)} title={cue}
        description={frame>=48&&frame<spoken.processEnd?['HMAC-SHA256(original signed bytes, local shared secret)']:[]}
        rows={[
          {id:'A',received:expected,expected,outcome:s.aOutcome,decision:s.aOutcome==='verified'?'✓ Match':'',active:active?active==='A':undefined},
          {id:'B',received:receivedB,expected,outcome:s.bOutcome,decision:s.bOutcome==='rejected'?'× Mismatch':'',active:active?active==='B':undefined,differenceIndex:active==='B'||s.bOutcome==='rejected'?2:undefined},
        ]}/>
    </g>
  </SceneCanvas>;
};
