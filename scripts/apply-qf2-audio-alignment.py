"""Apply acoustic timing to existing qf2 assets. Never synthesize/export media."""
import hashlib
import json
import math
import re
from pathlib import Path
import numpy as np
from faster_whisper.audio import decode_audio
from captions import captions, srt_text

root = Path(__file__).resolve().parents[1]
if Path.cwd().resolve() != root:
    raise RuntimeError('Run from assigned worktree')
load = lambda p: json.loads((root/p).read_text(encoding='utf-8'))
timeline = load('src/qf2/timeline.generated.json')
script = load('src/qf2/script.json')
ctc = load('docs/qf2/sync-ctc-evidence.json')
sources = load('src/qf2/narration.sources.json')
alignment = {'method': 'CTC emission boundary minus 40ms; refine phrase starts after silence with 5ms RMS windows',
             'estimatedBoundaryUncertaintySeconds': 0.06, 'segments': []}
all_captions = []
for content,timing,raw,measured in zip(script['segments'],timeline['segments'],sources['segments'],ctc['segments']):
    assert content['id']==timing['id']==raw['id']==measured['id']
    asset = root/'public'/timing['asset']
    assert hashlib.sha256(asset.read_bytes()).hexdigest()==timing['sha256']==measured['sha256']
    audio = decode_audio(str(asset)); hop = 80
    energy = np.array([np.sqrt(np.mean(audio[i:i+hop]**2)) for i in range(0,len(audio),hop)])
    words=[]
    for i,w in enumerate(measured['words']):
        if w['start'] is None:
            raise RuntimeError(f'Uncertain acoustic alignment: {content["id"]} {w}')
        start=max(0,w['start']-0.04)
        previous=measured['words'][i-1]['end'] if i else 0
        # Only refine a new onset after a real quiet gap, not inside a previous word.
        lo=max(previous, w['start']-0.3)
        quiet=0;onset=None
        for j in range(max(0,int(lo/.005)),min(len(energy),int(w['start']/.005)+1)):
            if energy[j]<0.001:
                quiet+=1
            else:
                if quiet>=10:onset=j*.005
                quiet=0
        if onset is not None:start=onset
        words.append({'text':raw['words'][i]['text'],'startSeconds':start,
                      'endSeconds':min(timing['audioDurationSeconds'],w['end']+0.04),
                      'acousticTokenProbability':w['meanTokenProbability'],
                      'boundaryMethod':'acoustic onset after silence' if onset is not None else 'CTC boundary estimate'})
    for a,b in zip(words,words[1:]):
        a['endSeconds']=min(a['endSeconds'],b['startSeconds'])
        assert a['startSeconds']<a['endSeconds']
    normalized=[re.sub('[^a-z0-9]','',w['text'].lower()) for w in words]
    cues=[]
    for cue in content['cues']:
        phrase=[re.sub('[^a-z0-9]','',x.lower()) for x in cue['phrase'].split()]
        i=next(i for i in range(len(words)) if normalized[i:i+len(phrase)]==phrase)
        if measured['words'][i]['meanTokenProbability']<0.1 and not (content['id']=='verified-next' and cue['name']=='mismatch'):
            raise RuntimeError('Uncertain event anchor; inspect before applying')
        frame=12+math.floor(words[i]['startSeconds']*30+0.5)
        cues.append({'name':cue['name'],'phrase':cue['phrase'],'oldLocalFrame':timing['cues'][cue['name']],
                     'newLocalFrame':frame,'audioSeconds':words[i]['startSeconds'],'method':words[i]['boundaryMethod'],
                     'role':'carried rejected state, no new decision; letter recognition uncertain' if content['id']=='verified-next' and cue['name']=='mismatch' else 'speech-linked event'})
        timing['cues'][cue['name']]=frame
    alignment['segments'].append({'id':content['id'],'sha256':timing['sha256'],'words':words,'cues':cues})
    all_captions.extend(captions(words,timing['audioFrom'],content['narration']))
timeline['captions']=all_captions
timeline['wordTimingSource']='audio.alignment.json (hash-bound acoustic alignment; provider metadata retained separately)'
(root/'src/qf2/audio.alignment.json').write_text(json.dumps(alignment,indent=2)+'\n',encoding='utf-8')
(root/'src/qf2/timeline.generated.json').write_text(json.dumps(timeline,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
(root/'docs/qf2/qf2.en.srt').write_text(srt_text(all_captions,30,timeline['durationInFrames']),encoding='utf-8')
print('Applied acoustic word/cue alignment; original MP3s, audio windows and total duration unchanged.')
