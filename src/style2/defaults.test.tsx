import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import fs from 'node:fs';
import {EngineTypography} from './typography';
import {IsoNode,Connector,Packet,RaisedCard,CompletePrompt,HOT_PROMPT_LANGUAGES,RoutePulse,attachedRoute,nodeLabelAnchor,labeledNodeBounds,diagramRules,visualDefaults,entranceAt,viewAt,resolveCueSounds,OpeningEmphasis,ResultCard,OutroThanks,QuickFlowIntroView,quickFlowIntroSpec,quickFlowIntroChapter,CLOSING_CHAPTER_SEQUENCE} from './index';
import {containsBounds,textBounds} from './layout';

const source={x:100,y:200,width:140,height:100,ports:[{id:'out',x:140,y:50,direction:'out' as const}]};
const target={x:500,y:200,width:140,height:100,ports:[{id:'in',x:0,y:50,direction:'in' as const}]};

test('engine typography scopes all nested SVG labels and bundles its licensed font',()=>{
 const html=renderToStaticMarkup(<svg><EngineTypography/><g><text>Nested label</text></g></svg>);
 assert.match(html,/data-engine-typography=/);
 assert.match(html,/font-weight:900 !important/);
 assert.match(html,/text-transform:uppercase !important/);
 assert.match(html,/text:not\(\[data-engine-text-depth\]\)/);
 assert.match(html,/feMergeNode in="SourceGraphic"/);
 assert.match(html,/orbitron-variable.ttf/);
 const font=readFileSync(new URL('../../public/fonts/orbitron-variable.ttf',import.meta.url));
 assert.equal(font.readUInt32BE(0),0x00010000);
 assert.match(readFileSync(new URL('../../public/fonts/orbitron-OFL.txt',import.meta.url),'utf8'),/SIL OPEN FONT LICENSE/);
 for(const name of ['scene.tsx','QuickFlowIntro.tsx','../style2-lab.tsx']){
  assert.match(readFileSync(new URL(name,import.meta.url),'utf8'),/<EngineTypography\/>/);
 }
 assert.ok(textBounds('WWWW',{x:0,y:0},30).width>textBounds('IIII',{x:0,y:0},30).width);
 assert.equal(textBounds('lowercase',{x:0,y:0},30).width,textBounds('LOWERCASE',{x:0,y:0},30).width);
});

test('normal shared entry inherits compact/plain nodes and dark cards without episode dependencies',()=>{
 const html=renderToStaticMarkup(<svg><IsoNode id="new-source" role="client" {...source} label="Source" accent="#69E8FF"/><IsoNode id="focal" role="verifier" {...target} treatment="hero" label="Check" accent="#FFD477"/><RaisedCard x={100} y={500} width={600} title="Current step" lines={['Follow the request.']}/></svg>);
 assert.match(html,/data-treatment="compact"/);assert.match(html,/data-treatment="hero"/);
 assert.match(html,/data-label-style="plain"/);assert.match(html,/data-card-material="dark-glass"/);
 assert.ok(!html.includes('data-label-plate')&&!html.includes('data-owner-leader'));
 const p=nodeLabelAnchor(source);assert.equal(p.y,source.y+source.height+40);
 assert.ok(containsBounds(labeledNodeBounds(source,'Source'),textBounds('Source',p,30)));
 for(const name of ['index.ts','DefaultsExample.tsx'])assert.ok(!readFileSync(new URL(name,import.meta.url),'utf8').includes('qf2'));
});

test('shared route keeps both actual ports and compact neutral packet identity; cyan lead is bounded',()=>{
 const points=attachedRoute({node:source,port:'out'},{node:target,port:'in'});
 assert.deepEqual(points,[{x:240,y:250},{x:500,y:250}]);
 const html=renderToStaticMarkup(<svg><Connector id="new-route" points={points}/><Packet id="R" label="Request R" x={360} y={250} outcome="pending"/><RoutePulse id="request" points={points} progress={.5} moving outcome="pending"/></svg>);
 assert.match(html,/M240 250 L500 250/);assert.match(html,/stroke-width="3"/);
 assert.match(html,/data-message-label="Request R"/);assert.match(html,/>R<\/text>/);
 assert.ok(html.includes(visualDefaults.packetLead));assert.equal(diagramRules.routeWidth,3);
 const stopped=renderToStaticMarkup(<svg><RoutePulse id="request" points={points} progress={1} moving={false} outcome="verified"/></svg>);
 assert.ok(!stopped.includes('leading-pulse'));
});


test('cue entrances and continuous views settle once and restore exactly on reverse seek',()=>{
 assert.equal(entranceAt(4,10).opacity,0);assert.equal(entranceAt(50,10).opacity,1);
 const from={x:0,y:0,scale:1},to={x:-95,y:-45,scale:1.12};
 assert.deepEqual(viewAt(0,72,from,to),from);assert.deepEqual(viewAt(120,72,from,to),to);
 const midway=viewAt(84,72,from,to);assert.deepEqual(midway,viewAt(84,72,from,to));
 assert.ok(midway.scale>1&&midway.scale<1.12);
 const html=renderToStaticMarkup(<svg><OpeningEmphasis statement="Follow the cause." detail="Make the mechanism visible."/><ResultCard title="Identity" detail="Keep one request identity." x={0} y={0} width={550}/></svg>);
 assert.match(html,/data-layout="opening-emphasis"/);assert.match(html,/data-result-card="true"/);
});

test('event audio has default source assets and respects explicit speech gaps',()=>{
 assert.equal(resolveCueSounds([{id:'default-arrival',kind:'arrival',frame:50}],[{from:0,to:100}]).length,1);
 const travel=resolveCueSounds([{id:'R',kind:'travel',frame:20,durationSeconds:50/30}])[0];assert.equal(travel.durationFrames,50);assert.ok(travel.volume<=.06);assert.ok(travel.asset.endsWith('flow-travel.wav'));
 const long=resolveCueSounds([{id:'long-route',kind:'travel',frame:20,durationSeconds:12}])[0];assert.equal(long.playbackRate,2/12);
 const parallel=resolveCueSounds(Array.from({length:7},(_,i)=>({id:String(i),kind:'travel' as const,frame:20,durationSeconds:50/30})));
 assert.ok(parallel.reduce((sum,c)=>sum+c.volume,0)<=.0450001);
 const cue={id:'arrival',kind:'arrival' as const,frame:50,asset:'audio/engine/mechanical-transition.wav',durationSeconds:.8};
 assert.deepEqual(resolveCueSounds([cue],[{from:0,to:60}]),[]);
 const scheduled=resolveCueSounds([cue],[{from:40,to:90}]);assert.equal(scheduled.length,1);assert.equal(scheduled[0].durationFrames,24);assert.ok(scheduled[0].volume<=.2);
});

test('shared outro scene and ~10s voiceover asset are present and valid',()=>{
 const html=renderToStaticMarkup(<svg><OutroThanks/></svg>);
 assert.match(html,/data-layout="outro-thanks"/);
 assert.match(html,/THANKS FOR WATCHING/);
 assert.match(html,/LIKE • SUBSCRIBE • SHARE/);
 const outro=JSON.parse(fs.readFileSync('config/outro.json','utf8'));
 assert.equal(outro.voice,'en-US-GuyNeural');
 assert.ok(outro.audioDurationSeconds>=8&&outro.audioDurationSeconds<=12);
 assert.ok(outro.durationInFrames>=270);
 assert.ok(fs.existsSync(`public/${outro.asset}`));
});

test('CompletePrompt renders a full prompt in one single card and supports 3-5 hot language variants',()=>{
 const single=renderToStaticMarkup(<svg><CompletePrompt prompt="Implement defensive webhook checks before business side effects."/></svg>);
 assert.equal((single.match(/data-card-face="true"/g)??[]).length,1);
 assert.match(single,/data-full-prompt="true"/);
 const variants=HOT_PROMPT_LANGUAGES.map(language=>({language,prompt:`Implement verification in ${language} before booking mutations.`}));
 const multi=renderToStaticMarkup(<svg><CompletePrompt variants={variants} activeIndex={1}/></svg>);
 assert.equal((multi.match(/data-card-face="true"/g)??[]).length,1);
 assert.match(multi,/data-prompt-language="Python"/);
 assert.match(multi,/data-prompt-count="5"/);
 assert.equal((multi.match(/data-prompt-tab="/g)??[]).length,5);
});

test('QuickFlowIntro renders 10s (300-frame) Iron-Man-style intro with circuit traces, 3 crystals, texts and audio',()=>{
 assert.equal(quickFlowIntroSpec.durationInFrames,300);
 assert.equal(quickFlowIntroSpec.fps,30);
 assert.deepEqual(CLOSING_CHAPTER_SEQUENCE,['thanks-for-watching','quickflowintro']);
 assert.equal(quickFlowIntroChapter.id,'quickflowintro');
 assert.equal(quickFlowIntroChapter.durationInFrames,300);
 const html=renderToStaticMarkup(<QuickFlowIntroView frame={200}/>);
 assert.match(html,/data-testid="quickflow-intro"/);
 assert.match(html,/data-intro-logo="crystals"/);
 assert.match(html,/LZX - QUICKFLOW/);
 assert.match(html,/HOW TECHNOLOGY REALLY WORKS/);
 assert.ok(fs.existsSync('public/audio/engine/intro-ironman.wav'));
});
