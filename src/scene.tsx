import React from 'react';
import {AbsoluteFill,useCurrentFrame} from 'remotion';
import {stateAt,layout,routes} from './timeline';
import {palette as C,typography} from './style2/tokens';
import {webhookMaterials} from './webhook/materials';
import {Style2Appearance,type PreviewOptions} from './style2/appearance';
import {fitBoundary,labeledNodeBounds,nodeArtworkBounds,stopAnchor,sceneRegions} from './style2/layout';
import {portPoint} from './style2/routing';
import {VerifierFace} from './webhook/VerifierFace';
import {expected,receivedB} from './webhook/signatures';
import {LayoutBounds} from './style2/scene';
import {Style2Defs,IsoNode,Connector,Packet,PacketTrail,RoutePulse,FocusSweep,OutcomeBadge,SystemBoundary,ComparisonPanel,type NodePort} from './diagram';

export const QuickFlowScene:React.FC<PreviewOptions> = ({glow=true,outlines=true,grayscale=false,diagnostics=false}) => {
  const frame=useCurrentFrame();const s=stateAt(frame);
  const {ota,gate,pms}=layout;
  const group=fitBoundary([labeledNodeBounds(gate,'Signature check'),labeledNodeBounds(pms,'Booking validation')]);
  return <Style2Appearance glow={glow} outlines={outlines}><AbsoluteFill style={{background:C.bg,fontFamily:typography.family}}>
    <svg data-testid="quickflow-diagram" data-frame={frame} data-glow={glow} data-outlines={outlines} style={{filter:grayscale?'grayscale(1)':undefined}} viewBox="0 0 1920 1080" width="1920" height="1080" role="img" aria-label="A arrives from the OTA; B arrives from an unverified source. The PMS signature verifier matches A and rejects B. Only A continues to booking validation.">
      <Style2Defs/>
      <text x="80" y="67" fill={C.cyan} fontSize="26" fontWeight="800" letterSpacing="3">LZX — QUICKFLOW</text>
      <text x="1840" y="67" fill={C.muted} textAnchor="end" fontSize="21" letterSpacing="2">{s.phase}</text>
      <text x="960" y="158" textAnchor="middle" fill="url(#style2-title)" fontWeight="900" fontSize={typography.headline} letterSpacing="-1.5">Verify the signature. Then validate.</text>
      <text x="960" y="211" textAnchor="middle" fill={C.muted} fontSize="30">Fictional hotel webhooks · signature verification comes first</text>
      <SystemBoundary id="pms" {...group} label="PMS · Incoming webhooks" opacity={s.boundaryReveal}/>
      <FocusSweep x={gate.x+120} y={gate.y+100} radius={155} clip={nodeArtworkBounds(gate)} opacity={s.emphasis} angle={s.sweepAngle} color={C.amber}/>

      <IsoNode id="ota-node" role="client" {...ota} accent={C.cyan} label="OTA" opacity={s.otaReveal} assembly={s.otaReveal}
        material={webhookMaterials.client} state={s.otaState} attention={s.follow?1:0.65}
        activity={{sendSweep:s.sendSweep,sendIntensity:s.sendIntensity}} ports={ota.ports.map(p=>({...p,reaction:s.sendPulse}))}/>
      <IsoNode id="gate-node" role="verifier" {...gate} accent={C.amber} label="Signature check" opacity={s.gateReveal} assembly={s.gateReveal}
        material={webhookMaterials.verifier} state={s.gateState} attention={s.compare?1:s.resolve?0.25:0.6}
        ports={gate.ports.map<NodePort>(p=>({...p,receive:p.id==='a-in'?s.aReceive:p.id==='b-in'?s.bReceive:undefined,outcome:p.id==='b-in'&&s.resolve?'rejected':'pending'}))}>
        <VerifierFace width={gate.width} a={s.aOutcome} b={s.bOutcome} showIds={s.compare}/>
        {s.aPulse>0 && <rect x="-7" y="53" width="254" height="54" rx="12" fill="none" stroke={C.green} strokeWidth="3" opacity={s.aPulse}/>}
        {s.bPulse>0 && <rect x="-7" y="123" width="254" height="54" rx="12" fill="none" stroke={C.red} strokeWidth="3" opacity={s.bPulse}/>}
      </IsoNode>
      <IsoNode id="pms-node" role="server" {...pms} accent="#B9A8FF" label="Booking validation" opacity={s.pmsReveal} assembly={s.pmsReveal}
        material={webhookMaterials.server} state={s.pmsState} attention={s.pmsState.phase==='receiving'?1:0.65} ports={pms.ports.map(p=>({...p,receive:s.pmsReceive}))}/>

      <g opacity={s.pathsReveal}>
        <Connector id="a-inbound" points={routes.aInbound} reveal={s.aPathReveal} quiet={s.compare || s.resolve} label={{text:'Webhook A'}}/>
        <Connector id="b-inbound" points={routes.bInbound} reveal={s.bPathReveal} quiet={s.compare || s.resolve} blocked={s.resolve} label={{text:'Webhook B',segment:0}}/>
        <Connector id="a-outbound" points={routes.aOutbound} reveal={s.outPathReveal} activeProgress={s.verifiedTrace} activeOutcome="verified" quiet/>
        <g data-testid="unverified-source">
          <circle cx="540" cy="705" r="13" fill={C.bg} stroke={C.neutral} strokeWidth="2"/>
          <path d="M533 705 H547 M540 698 V712" stroke={C.neutral} strokeWidth="2"/>
          <text data-owned-label="unverified-source" x={layout.source.x} y={layout.source.y+70} textAnchor="middle" fill={C.text} fontSize="32" fontWeight="700">Unverified source</text>
        </g>
      </g>
      <PacketTrail id="A" points={s.aTrail} outcome={s.aOutcome} opacity={s.aMoving?1:0}/>
      <PacketTrail id="B" points={s.bTrail} outcome={s.bOutcome} opacity={s.bMoving?1:0}/>
      <RoutePulse id="A" points={s.aRoute} progress={s.aProgress} moving={s.aMoving} outcome={s.aOutcome}/>
      <RoutePulse id="B" points={routes.bTrack} progress={s.bProgress} moving={s.bMoving} outcome={s.bOutcome}/>
      <g opacity={s.aPacketReveal}>
        <Packet id="A" {...s.a} outcome={s.aOutcome} origin="OTA"/>
      </g>
      <g opacity={s.bPacketReveal}>
        <Packet id="B" {...s.b} outcome={s.bOutcome} origin="Unverified source"/>
      </g>
      {s.resolve && <g data-testid="blocked-path">
        <OutcomeBadge id="rejected-outcome" anchor={stopAnchor(portPoint(gate,'b-in'))} offset={{x:-175,y:60}} outcome="rejected" label="Rejected"/>
      </g>}
      {s.resolve && <>
        <OutcomeBadge id="verified-outcome" anchor={portPoint(gate,'a-out')} offset={{x:160,y:-105}} outcome="verified" label="Verified"/>
      </>}

      {s.panelVisible && <ComparisonPanel x={80} y={805} opacity={s.panelReveal} title="Recompute HMAC-SHA256"
        description={['Over the original signed bytes','+ verifier’s local shared secret','Secret stays inside the systems.']}
        rows={[
          {id:'A',received:expected,expected,outcome:s.aOutcome,decision:s.aChecked?'✓ Match':'Comparing…'},
          {id:'B',received:receivedB,expected,outcome:s.bOutcome,decision:s.bChecked?'× Mismatch':'Comparing…'},
        ]}/>
      }
      {!s.panelVisible && (s.resolve?<g data-testid="final-diagram-note">
        <text x="960" y="876" textAnchor="middle" fill={C.muted} fontSize="28">A verified signature is not a confirmed booking.</text>
      </g>:<g opacity={s.pathsReveal}>
        <text x="960" y="856" textAnchor="middle" fill={C.text} fontSize="35" fontWeight="700">{s.follow?'Two sources. One signature verifier.':'OTA → Signature Check → Booking validation'}</text>
        <text x="960" y="907" textAnchor="middle" fill={C.muted} fontSize="26">{s.follow?'Original signed bytes + received signature. Both packets await verification.':'The signature check belongs to the PMS incoming webhook boundary.'}</text>
      </g>)}
      <LayoutBounds visible={diagnostics} items={Object.entries(sceneRegions(240,790)).map(([id,b])=>({...b,id}))}/>
    </svg>
  </AbsoluteFill></Style2Appearance>;
};
