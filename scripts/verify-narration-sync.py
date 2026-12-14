"""Decode and independently transcribe final source audio; never export a composition.

Usage: python scripts/verify-narration-sync.py --episode qf2
Requires faster-whisper; results are cached by audio hash and model.
"""
import argparse
import difflib
import hashlib
import json
import re
import subprocess
from pathlib import Path

def tokens(text):
    return re.findall(r"[a-z0-9]+", text.lower().replace("'", ""))

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--episode', required=True)
    parser.add_argument('--model', default='base.en')
    args = parser.parse_args()
    if not re.fullmatch(r'qf[1-9][0-9]*', args.episode):
        raise ValueError('Invalid episode ID')
    root = Path(__file__).resolve().parents[1]
    if Path.cwd().resolve() != root:
        raise RuntimeError('Run from the assigned worktree root')
    source_dir = root / 'src' / args.episode
    script = json.loads((source_dir / 'script.json').read_text(encoding='utf-8'))
    timeline = json.loads((source_dir / 'timeline.generated.json').read_text(encoding='utf-8'))
    sources = json.loads((source_dir / 'narration.sources.json').read_text(encoding='utf-8'))
    destination = root / 'docs' / args.episode / 'sync-audio-evidence.json'
    cache = json.loads(destination.read_text(encoding='utf-8')) if destination.exists() else {}
    old = {s['id']: s for s in cache.get('segments', [])}
    report = {'episode': args.episode, 'model': args.model, 'method': 'independent unprompted audio recognition with word timestamps',
              'fps': timeline['fps'], 'directListening': False, 'compositionExports': False, 'segments': []}
    from faster_whisper import WhisperModel
    model = WhisperModel(args.model, device='cpu', compute_type='int8', cpu_threads=8)
    for content, timing in zip(script['segments'], timeline['segments']):
        asset = (root / 'public' / timing['asset']).resolve()
        if not asset.is_relative_to((root / 'public').resolve()):
            raise RuntimeError('Asset outside assigned worktree')
        sha = hashlib.sha256(asset.read_bytes()).hexdigest()
        if sha != timing['sha256']:
            raise RuntimeError(f'Changed audio: {content["id"]}')
        subprocess.run(['ffmpeg', '-v', 'error', '-i', str(asset), '-f', 'null', '-'], check=True, capture_output=True)
        duration = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', str(asset)], text=True).strip())
        if abs(duration-timing['audioDurationSeconds']) > 0.001:
            raise RuntimeError(f'Changed measured audio duration: {content["id"]}')
        record = old.get(content['id'])
        if not record or record.get('sha256') != sha or cache.get('model') != args.model:
            chunks, info = model.transcribe(str(asset), language='en', beam_size=5, word_timestamps=True,
                                            condition_on_previous_text=False, vad_filter=False)
            words = []
            for chunk in chunks:
                words.extend({'text': w.word, 'start': w.start, 'end': w.end, 'probability': w.probability} for w in chunk.words)
            record = {'id': content['id'], 'sha256': sha, 'words': words, 'recognized': ''.join(w['text'] for w in words)}
        provider = next(s for s in sources['segments'] if s['id'] == content['id'])
        if provider['sha256'] != sha or provider['text'] != content['narration']:
            raise RuntimeError('Provider word metadata is stale')
        record['decodedWithoutErrors'] = True
        record['ffprobeDurationSeconds'] = duration
        recognized_tokens, indexes = [], []
        for i, word in enumerate(record['words']):
            ts = tokens(word['text']); recognized_tokens.extend(ts); indexes.extend([i]*len(ts))
        reference, refindexes = [], []
        for i, word in enumerate(provider['words']):
            ts = tokens(word['text']); reference.extend(ts); refindexes.extend([i]*len(ts))
        matcher = difflib.SequenceMatcher(a=reference, b=recognized_tokens, autojunk=False)
        mapping = {a+k: b+k for a,b,n in matcher.get_matching_blocks() for k in range(n)}
        record['textSimilarity'] = matcher.ratio()
        record['textDifferences'] = [{'kind': tag, 'expected': ' '.join(reference[a:b]), 'recognized': ' '.join(recognized_tokens[c:d])}
                                     for tag,a,b,c,d in matcher.get_opcodes() if tag != 'equal']
        record['cues'] = []
        for cue in content['cues']:
            phrase = tokens(cue['phrase'])
            starts = [i for i in range(len(reference)) if reference[i:i+len(phrase)] == phrase]
            if len(starts) != 1:
                raise RuntimeError(f'Ambiguous/missing cue phrase: {content["id"]} {cue}')
            i = starts[0]
            asr = record['words'][indexes[mapping[i]]] if i in mapping else None
            measured = asr['start'] if asr else None
            record['cues'].append({'name': cue['name'], 'phrase': cue['phrase'], 'providerSeconds': provider['words'][refindexes[i]]['startSeconds'],
                                   'audioDerivedSeconds': measured, 'recognitionProbability': asr['probability'] if asr else None,
                                   'declaredLocalFrame': timing['cues'][cue['name']],
                                   'audioDerivedGlobalFrame': timing['audioFrom'] + int(measured*timeline['fps']+0.5) if measured is not None else None,
                                   'deltaFrames': timing['from']+timing['cues'][cue['name']] - (timing['audioFrom']+int(measured*timeline['fps']+0.5)) if measured is not None else None})
        report['segments'].append(record)
        report['status'] = 'INCOMPLETE: audio evidence only; requires cue, recognition uncertainty and Studio playback verification'
        destination.write_text(json.dumps(report, indent=2, ensure_ascii=False)+'\n', encoding='utf-8')
        print(content['id'], 'similarity', round(record['textSimilarity'],3), 'cue deltas', [(c['name'],c['deltaFrames']) for c in record['cues']], flush=True)

if __name__ == '__main__':
    main()
