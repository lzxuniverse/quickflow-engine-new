import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pilotSpec,shots,pilotSceneAt} from './config';
import {contextState,incomingState,mechanismGate,queuedPacket,signatureState,outcomeState,overview,spokenCues} from './model';
import {portPoint} from '../style2/routing';
import {fitBoundary,labeledNodeBounds,nodeArtworkBounds,nodeLabelAnchor,textBounds,containsBounds,overlaps,offsetPoint,stopAnchor} from '../style2/layout';
import narration from './narration.generated.json';
import {audioConfig} from '../audio/config';

test('pilot is exactly one minute with four contiguous storyboard scenes',()=>{
  assert.equal(pilotSpec.durationInFrames,1800);assert.equal(pilotSpec.fps,30);
  assert.deepEqual(shots.map(s=>s.duration),[360,450,540,450]);
  for(let i=1;i<shots.length;i++) assert.equal(shots[i].from,shots[i-1].from+shots[i-1].duration);
  assert.equal(pilotSceneAt(359).id,'context');assert.equal(pilotSceneAt(360).id,'routes');
  assert.equal(pilotSceneAt(810).id,'signature');assert.equal(pilotSceneAt(1350).id,'outcomes');
});
test('shared packet and verifier anchors are continuous at scene boundaries',()=>{
  assert.deepEqual(contextState(359).point,incomingState(0).a);
  assert.deepEqual(incomingState(449).a,queuedPacket(mechanismGate(0),'a-in'));
  assert.deepEqual(incomingState(449).b,queuedPacket(mechanismGate(0),'b-in'));
  assert.deepEqual(mechanismGate(539),outcomeState(0).gate);
  assert.deepEqual(queuedPacket(mechanismGate(539),'a-in'),outcomeState(0).a);
});
test('separate match and mismatch beats precede final movement',()=>{
  assert.equal(signatureState(spokenCues.signature.match-1).aOutcome,'pending');assert.equal(signatureState(spokenCues.signature.match).aOutcome,'verified');
  assert.equal(signatureState(spokenCues.signature.mismatch-1).bOutcome,'pending');assert.equal(signatureState(spokenCues.signature.mismatch).bOutcome,'rejected');
  assert.deepEqual(outcomeState(449).a,portPoint(overview.pms,'in'));
  assert.deepEqual(outcomeState(30).b,outcomeState(449).b);
  assert.deepEqual(outcomeState(360),outcomeState(449));
  const first=signatureState(200);signatureState(539);assert.deepEqual(signatureState(200),first);
});
test('node labels and fitted groups include the full base and shadow envelope',()=>{
  const node=overview.pms,art=nodeArtworkBounds(node),anchor=nodeLabelAnchor(node);
  assert.ok(anchor.y>art.y+art.height+32);
  assert.equal(overlaps(art,textBounds('Booking validation',anchor)),false);
  const group=fitBoundary([labeledNodeBounds(overview.gate,'Signature verifier'),labeledNodeBounds(node,'Booking validation')]);
  assert.ok(containsBounds(group,art,32));assert.ok(group.x+group.width<1856);
  const moved=nodeLabelAnchor({...node,x:node.x+50,y:node.y+30});
  assert.deepEqual(moved,offsetPoint(anchor,{x:50,y:30}));
});
test('rejection labels have a terminal owner and a clear border gutter',()=>{
  const stop=offsetPoint(portPoint(overview.gate,'b-in'),{x:-16,y:0});
  const badge=textBounds('Rejected',offsetPoint(stop,{x:-180,y:80}),34);
  const group=fitBoundary([labeledNodeBounds(overview.gate,'Signature verifier'),labeledNodeBounds(overview.pms,'Booking validation')]);
  assert.ok(badge.x+badge.width<group.x-16);
});
test('fixed narrator and standalone assets fit the active scene windows',()=>{
  assert.equal(audioConfig.englishVoice,'en-US-GuyNeural');
  assert.equal(narration.voice,audioConfig.englishVoice);
  assert.equal(narration.captions,false);
  for(const [i,segment] of narration.segments.entries()) {
    assert.equal(segment.startFrame,shots[i].from);assert.equal(segment.windowFrames,shots[i].duration);
    assert.ok(segment.audioDurationSeconds>0&&segment.audioDurationSeconds*30<segment.windowFrames);
  }
  assert.ok(spokenCues.signature.match<spokenCues.signature.mismatch);
  assert.equal(outcomeState(spokenCues.outcomes.move-1).moving,false);
  assert.equal(outcomeState(spokenCues.outcomes.move).moving,true);
  assert.equal(outcomeState(spokenCues.outcomes.reject-1).rejected,false);
  assert.equal(outcomeState(spokenCues.outcomes.reject).rejected,true);
});
