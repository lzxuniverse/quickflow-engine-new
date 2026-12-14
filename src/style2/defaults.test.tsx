import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {IsoNode,Connector,Packet,RaisedCard,RoutePulse,attachedRoute,nodeLabelAnchor,labeledNodeBounds,diagramRules,visualDefaults} from './index';
import {containsBounds,textBounds} from './layout';

const source={x:100,y:200,width:140,height:100,ports:[{id:'out',x:140,y:50,direction:'out' as const}]};
const target={x:500,y:200,width:140,height:100,ports:[{id:'in',x:0,y:50,direction:'in' as const}]};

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
 assert.match(html,/M240 250 L500 250/);assert.match(html,/stroke-width="2.5"/);
 assert.match(html,/data-message-label="Request R"/);assert.match(html,/>R<\/text>/);
 assert.ok(html.includes(visualDefaults.packetLead));assert.equal(diagramRules.routeWidth,2.5);
 const stopped=renderToStaticMarkup(<svg><RoutePulse id="request" points={points} progress={1} moving={false} outcome="verified"/></svg>);
 assert.ok(!stopped.includes('leading-pulse'));
});
