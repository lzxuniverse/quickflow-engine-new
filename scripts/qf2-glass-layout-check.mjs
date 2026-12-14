import {chromium} from 'playwright-core';
import {readFile,writeFile} from 'node:fs/promises';
const t=JSON.parse(await readFile('src/qf2/timeline.generated.json','utf8'));
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const results=[];
try {
 const page=await browser.newPage();
 await page.goto('http://localhost:3000/qf2',{waitUntil:'networkidle',timeout:30000});
 await page.waitForFunction(()=>typeof window.remotion_setFrame==='function');
 for(const s of t.segments){
  const frame=s.from+Math.min(s.durationInFrames-20,Math.max(40,...Object.values(s.cues).filter(Number.isFinite)));
  await page.evaluate(f=>window.remotion_setFrame(f,'qf2',0),frame);
  await page.waitForFunction(f=>document.querySelector('[data-testid=qf2-diagram]')?.getAttribute('data-frame')===String(f),frame);
  const data=await page.locator('[data-testid=qf2-diagram]').evaluate(svg=>{
   const visible=e=>e.getBoundingClientRect().width>0;
   const box=e=>{const b=e.getBoundingClientRect();return {x:b.x,y:b.y,r:b.right,b:b.bottom};};
   const labels=[...svg.querySelectorAll('[data-label-plate],[data-outcome-plate]')].filter(visible).map(e=>({owner:e.parentElement.getAttribute('data-label-owner')??e.parentElement.getAttribute('data-testid'),...box(e)}));
   const overlaps=[];
   for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){const a=labels[i],b=labels[j];if(a.x<b.r&&a.r>b.x&&a.y<b.b&&a.b>b.y)overlaps.push([a.owner,b.owner]);}
   const textOverflow=[];
   for(const card of svg.querySelectorAll('[data-qf2-glass]')){const b=box(card.querySelector('[data-card-face]'));for(const text of card.querySelectorAll('text')){if(!text.textContent.trim())continue;const a=box(text);if(a.x<b.x||a.r>b.r||a.y<b.y||a.b>b.b)textOverflow.push(text.textContent);}}
   const whitePanels=[...svg.querySelectorAll('[data-card-face], [data-testid="comparison-panel"]>rect')].filter(e=>['#E6F2FF','#FAFDFF','#D7E9FC'].includes(e.getAttribute('fill'))).length;
   const externalPlatformBadges=svg.querySelectorAll('[data-platform-owner]').length;
   const badLogos=[...svg.querySelectorAll('[data-platform-logos] image')].filter(e=>!e.href.baseVal.includes('/qf2/logos/')).length;
   return {overlaps,textOverflow,whitePanels,externalPlatformBadges,badLogos};
  });
  results.push({id:s.id,frame,...data});
 }
 const failures=results.filter(r=>r.overlaps.length||r.textOverflow.length||r.whitePanels||r.externalPlatformBadges||r.badLogos);
 console.log(JSON.stringify({states:results.length,failures},null,2));
 await writeFile('docs/qf2/glass-layout-check.json',JSON.stringify({composition:'qf2',method:'Live DOM geometry only; no visual QA or media export',results},null,2));
 if(failures.length)process.exitCode=1;
} finally {await browser.close();}
