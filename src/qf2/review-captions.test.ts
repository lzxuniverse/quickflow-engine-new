import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import review from './review-captions.generated.json';
import {showReviewCaptions} from '../studio/ReviewCaptions';

test('review captions cannot be enabled in rendering environments',()=>{
  for(const isStudio of [false,true])for(const isRendering of [false,true])for(const isClientSideRendering of [false,true]){
    const allowed=showReviewCaptions({isStudio,isRendering,isClientSideRendering});
    if(isRendering||isClientSideRendering||!isStudio)assert.equal(allowed,false);
    else assert.equal(allowed,true);
  }
});

test('Vietnamese review covers every current English SRT cue with identical timing',()=>{
  const data=readFileSync(new URL('../../docs/qf2/qf2.en.srt',import.meta.url));
  assert.equal(createHash('sha256').update(data).digest('hex'),review.sourceEnglishSha256,'Reviewer translation must follow the current English source');
  const blocks=data.toString('utf8').trim().split(/\r?\n\r?\n/);
  assert.equal(review.cues.length,blocks.length);
  const ms=(t:string)=>{const [h,m,s,f]=t.split(/[:,]/).map(Number);return ((h*60+m)*60+s)*1000+f;};
  blocks.forEach((block,i)=>{
    const [id,time,...text]=block.split(/\r?\n/),cue=review.cues[i];
    assert.equal(Number(id),i+1);assert.deepEqual(time.split(' --> ').map(ms),[cue.fromMs,cue.toMs]);
    assert.equal(cue.en,text.join(' '));assert.ok(cue.vi.trim());
  });
});
