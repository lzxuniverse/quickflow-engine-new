"""Second, acoustic CTC alignment of verified source words. No media export.

Use alongside independent ASR; forced alignment alone does not verify spoken text.
"""
import json
import hashlib
import re
from pathlib import Path
import numpy as np
import torch
from faster_whisper.audio import decode_audio
from transformers import AutoProcessor, AutoModelForCTC

root = Path(__file__).resolve().parents[1]
if Path.cwd().resolve() != root:
    raise RuntimeError('Run from assigned worktree')
episode = 'qf2'
sources = json.loads((root / f'src/{episode}/narration.sources.json').read_text(encoding='utf-8'))
script = json.loads((root / f'src/{episode}/script.json').read_text(encoding='utf-8'))
timeline = json.loads((root / f'src/{episode}/timeline.generated.json').read_text(encoding='utf-8'))
out = root / f'docs/{episode}/sync-ctc-evidence.json'
old = json.loads(out.read_text(encoding='utf-8')) if out.exists() else {}
cache = {s['id']: s for s in old.get('segments', [])}
model_id = 'facebook/wav2vec2-base-960h'
local_model = root / '.venv-sync/models/wav2vec2'
model_source = str(local_model) if (local_model / 'model.safetensors').exists() else model_id
processor = AutoProcessor.from_pretrained(model_source)
model = AutoModelForCTC.from_pretrained(model_source).eval()
torch.set_num_threads(6)
vocab = processor.tokenizer.get_vocab()
blank = processor.tokenizer.pad_token_id
report = {'model': model_id, 'method': 'acoustic CTC Viterbi alignment plus greedy audio recognition; pair with independent Whisper ASR',
          'audioSampleRate': 16000, 'exports': False, 'directListening': False, 'segments': []}
for source, content, timing in zip(sources['segments'], script['segments'], timeline['segments']):
    asset = root / 'public' / timing['asset']
    sha = hashlib.sha256(asset.read_bytes()).hexdigest()
    if sha != timing['sha256']:
        raise RuntimeError('Audio changed')
    record = cache.get(source['id'])
    if not record or record['sha256'] != sha:
        audio = decode_audio(str(asset))
        values = processor(audio, sampling_rate=16000, return_tensors='pt', padding=True).input_values
        with torch.inference_mode():
            logits = model(values).logits[0]
        emission = logits.log_softmax(-1).numpy()
        greedy = processor.batch_decode(logits.argmax(-1)[None])[0]
        words = [re.sub("[^A-Z']", '', w['text'].upper()) for w in source['words']]
        chars, owners = [], []
        for i, word in enumerate(words):
            if i:
                chars.append('|'); owners.append(-1)
            for char in word:
                chars.append(char); owners.append(i)
        labels = [blank]
        for char in chars:
            labels.extend([vocab[char], blank])
        labels = np.array(labels)
        nframes, nstates = len(emission), len(labels)
        previous = np.full(nstates, -np.inf, dtype=np.float32)
        previous[0] = 0
        history = np.zeros((nframes, nstates), dtype=np.int8)
        skip_allowed = np.zeros(nstates, dtype=bool)
        skip_allowed[2:] = (labels[2:] != blank) & (labels[2:] != labels[:-2])
        for f in range(nframes):
            one = np.concatenate(([-np.inf], previous[:-1]))
            two = np.concatenate(([-np.inf, -np.inf], previous[:-2]))
            two[~skip_allowed] = -np.inf
            alternatives = np.stack((previous, one, two))
            best = alternatives.argmax(axis=0)
            history[f] = best
            previous = alternatives[best, np.arange(nstates)] + emission[f, labels]
        state = nstates-1 if previous[-1] > previous[-2] else nstates-2
        aligned = [[] for _ in words]
        for f in range(nframes-1, -1, -1):
            if state % 2:
                index = (state-1)//2
                owner = owners[index]
                if owner >= 0:
                    aligned[owner].append((f, float(np.exp(emission[f,labels[state]]))))
            state -= int(history[f,state])
        step = len(audio)/16000/nframes
        record = {'id': source['id'], 'sha256': sha, 'greedyAudioRecognition': greedy, 'frameStepSeconds': step,
                  'words': [{'text': w['text'], 'start': min(x[0] for x in hits)*step if hits else None,
                             'end': (max(x[0] for x in hits)+1)*step if hits else None,
                             'meanTokenProbability': float(np.mean([x[1] for x in hits])) if hits else 0}
                            for w,hits in zip(source['words'],aligned)]}
    record['cues'] = []
    normalized = [re.sub('[^a-z0-9]', '', w['text'].lower()) for w in source['words']]
    for cue in content['cues']:
        phrase = [re.sub('[^a-z0-9]', '', x.lower()) for x in cue['phrase'].split()]
        start = next(i for i in range(len(normalized)) if normalized[i:i+len(phrase)] == phrase)
        measured = record['words'][start]['start']
        frame = timing['audioFrom'] + int(measured*30+0.5) if measured is not None else None
        record['cues'].append({'name': cue['name'], 'phrase': cue['phrase'], 'acousticStartSeconds': measured,
                              'audioDerivedGlobalFrame': frame, 'deltaFrames': timing['from']+timing['cues'][cue['name']]-frame if frame is not None else None,
                              'firstWordTokenProbability': record['words'][start]['meanTokenProbability']})
    report['segments'].append(record)
    out.write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
    print(source['id'], [(x['name'],x['deltaFrames']) for x in record['cues']],flush=True)
