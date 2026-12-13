// A reversible copy-only edit and two Context-only Studio checks. Never exports media.
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
const path=new URL('../src/pilot/scenes/context.config.ts',import.meta.url);
const original=await readFile(path,'utf8');
const finalHeading='A booking message arrives.',temporaryHeading='A booking message enters.';
assert.ok(original.includes(finalHeading));
const run=()=>new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,['scripts/production-preview-check.mjs','--scene=context'],{stdio:'inherit'});
  child.on('error',reject);child.on('exit',code=>code===0?resolve():reject(new Error(`Context check exited ${code}`)));
});
const started=Date.now();
try {
  await writeFile(path,original.replace(finalHeading,temporaryHeading));
  await run();
} finally {
  // Restore just this edit if another local change arrived in the meantime.
  const current=await readFile(path,'utf8');
  if(current.includes(temporaryHeading)) await writeFile(path,current.replace(temporaryHeading,finalHeading));
}
await run();
const restored=await readFile(path,'utf8');
assert.equal(restored,original,'The intended final file must be restored exactly');
const evidence={elapsedSeconds:(Date.now()-started)/1000,scene:'Context',frame:150,temporaryHeading,restoredHeading:finalHeading,otherScenesChecked:false,restoredSha256:createHash('sha256').update(restored).digest('hex'),mediaExported:false};
await writeFile(new URL('../docs/isolated-edit-evidence.json',import.meta.url),JSON.stringify(evidence,null,2)+'\n');
console.log(`PASS: isolated edit + restore in ${evidence.elapsedSeconds.toFixed(1)}s. Only Context frame 150 checked; no shared component edits.`);
