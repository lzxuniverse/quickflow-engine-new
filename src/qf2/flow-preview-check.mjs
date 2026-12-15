import {chromium} from 'playwright-core';
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const timeline=JSON.parse(await readFile(new URL('./timeline.generated.json',import.meta.url),'utf8'));
const at=(id,cue,offset=0)=>{const s=timeline.segments.find(s=>s.id===id);return s.from+s.cues[cue]+offset;};
let moments=[['A/B inbound',150],['Packet arrival',at('two-messages','arrival')],['Accept/reject',at('hook-payoff','mismatch')],['Downstream handoff',at('hook-payoff','move',76)],['Context ports',at('guest-books','send',70)],['Signing',at('sender-signs','process',50)],['Comparison',at('compare-b','mismatch')],['Freshness focus',at('timestamp','process',20)],['Dedupe',at('duplicate','duplicate')],['Recap',at('recap','move',60)],['Full implementation prompt',at('build-goal','process',20)],['Closing',timeline.durationInFrames-30]];
const arrivalOnly=process.argv.includes('--arrival-only');
if(arrivalOnly)moments=moments.filter(([label])=>label==='Packet arrival');
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const evidence={composition:'qf2',method:'Live Studio DOM/geometry checks; no capture, media export, subjective visual review or listening audit',states:[]};
try {
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:3000/qf2',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>typeof window.remotion_setFrame==='function');
 for(const [label,frame] of moments){
  await page.evaluate(f=>window.remotion_setFrame(f,'qf2',0),frame);
  await page.waitForFunction(f=>document.querySelector('[data-testid=qf2-diagram]')?.getAttribute('data-frame')===String(f),frame);
  const state=await page.locator('[data-testid=qf2-diagram]').evaluate(svg=>{
   const get=id=>svg.querySelector(`[data-testid="${id}"]`);
   const packets=[...svg.querySelectorAll('[data-testid^="packet-"]')];
   const plain=[...svg.querySelectorAll('[data-label-style="plain"]')].map(e=>({id:e.getAttribute('data-label-owner'),box:e.getBoundingClientRect()}));
   const overlaps=[];
   for(let i=0;i<plain.length;i++)for(let j=i+1;j<plain.length;j++){const a=plain[i].box,b=plain[j].box;if(a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)overlaps.push([plain[i].id,plain[j].id]);}
   const overview=!!svg.querySelector('[data-layout="overview"]');
   const packetOnRoutes=overview?packets.map(packet=>{
    const id=packet.getAttribute('data-testid').slice(-1),x=Number(packet.getAttribute('data-x')),y=Number(packet.getAttribute('data-y'));
    const ids=id==='B'?['qf2-in-b']:['qf2-in-a','qf2-to-checks','qf2-to-booking'];
    return {id,onRoute:ids.some(id=>get(id)?.isPointInStroke(new DOMPoint(x,y)))};
   }):[];
   const pairs=overview?[['qf2-in-a','qf2-ota','out','qf2-gate','a-in'],['qf2-in-b','qf2-source','out','qf2-gate','b-in'],['qf2-to-checks','qf2-gate','out','qf2-checks','in'],['qf2-to-booking','qf2-checks','out','qf2-pms','in']]:[];
   const attachments=pairs.map(([routeId,from,fp,to,tp])=>{
    const route=get(routeId),relative=p=>new DOMPoint(p.x,p.y).matrixTransform(route.getScreenCTM()).matrixTransform(svg.getScreenCTM().inverse()),a=relative(route.getPointAtLength(0)),b=relative(route.getPointAtLength(route.getTotalLength()));
    const port=(node,id)=>{const e=get(node).querySelector(`[data-port="${id}"]`);return new DOMPoint(Number(e.getAttribute('data-x')),Number(e.getAttribute('data-y'))).matrixTransform(e.getScreenCTM()).matrixTransform(svg.getScreenCTM().inverse());};
    const p=port(from,fp),q=port(to,tp);
    return {route:routeId,gap:Math.max(Math.hypot(a.x-p.x,a.y-p.y),Math.hypot(b.x-q.x,b.y-q.y))};
   });
   const visibleLabels=plain.map(e=>e.id);
   const nodeOverflow=[];
   for(const node of svg.querySelectorAll('[data-qf2-workflow-node]')){const face=node.querySelector('[data-workflow-face]');if(!face)continue;const b=face.getBoundingClientRect();for(const t of node.querySelectorAll('[data-testid$="-artwork"] text')){if(!t.textContent.trim())continue;const a=t.getBoundingClientRect();if(a.left<b.left-1||a.right>b.right+1||a.top<b.top-1||a.bottom>b.bottom+1)nodeOverflow.push(t.textContent);}}

   const canvas=svg.getBoundingClientRect();
   const outside=[...svg.querySelectorAll('text')].filter(e=>{if(!e.textContent.trim())return false;const b=e.getBoundingClientRect();return b.width&&(b.left<canvas.left-1||b.right>canvas.right+1||b.top<canvas.top-1||b.bottom>canvas.bottom+1);}).map(e=>e.textContent);
   const cardOverflow=[];
   for(const card of svg.querySelectorAll('[data-card-material]')){const b=card.querySelector('[data-card-face]')?.getBoundingClientRect();if(!b)continue;for(const text of card.querySelectorAll('text')){if(!text.textContent.trim())continue;const a=text.getBoundingClientRect();if(a.left<b.left-1||a.right>b.right+1||a.top<b.top-1||a.bottom>b.bottom+1)cardOverflow.push(text.textContent);}}

   return {nodeOverflow,outside,cardOverflow,beat:svg.querySelector('[data-beat]')?.getAttribute('data-beat'),packets:packets.map(e=>e.getAttribute('data-testid')),overlaps,visibleLabels,packetOnRoutes,attachments,rejectionMarkers:svg.querySelectorAll('[data-testid="qf2-rejected"]').length,boundaryWidth:svg.querySelector('[data-boundary-body]')?getComputedStyle(svg.querySelector('[data-boundary-body]')).strokeWidth:null,finite:!svg.innerHTML.includes('NaN')};
  });
  assert.equal(state.finite,true);assert.deepEqual(state.outside,[]);assert.deepEqual(state.cardOverflow,[]);assert.deepEqual(state.nodeOverflow,[]);assert.deepEqual(state.overlaps,[]);assert.equal(new Set(state.packets).size,state.packets.length);
  if(state.beat==='two-messages'||state.beat==='hook-payoff'){
   assert.deepEqual(state.packets,['packet-A','packet-B']);assert.ok(state.attachments.every(a=>a.gap<.01));assert.ok(state.packetOnRoutes.every(p=>p.onRoute));assert.equal(state.boundaryWidth,'1.25px');
   assert.equal(state.rejectionMarkers,state.beat==='two-messages'?0:1);
  }
  const seconds=frame/30,timecode=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${(seconds%60).toFixed(3).padStart(6,'0')}`;
  evidence.states.push({label,frame,timecode,...state});
 }
 assert.deepEqual(errors,[]);evidence.status='passed';console.log(JSON.stringify({status:evidence.status,states:evidence.states.map(({label,frame,timecode})=>({label,frame,timecode}))},null,2));
} finally {if(arrivalOnly){const previous=JSON.parse(await readFile(new URL('../../docs/qf2/flow-preview-check.json',import.meta.url),'utf8'));evidence.states=[...previous.states.filter(s=>s.label!=='Packet arrival'),...evidence.states];}await writeFile(new URL('../../docs/qf2/flow-preview-check.json',import.meta.url),JSON.stringify(evidence,null,2)+'\n');await browser.close();}
