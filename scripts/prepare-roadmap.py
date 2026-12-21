"""Generate only a production roadmap's standalone narration checkpoint."""
import argparse
import asyncio
import hashlib
import importlib.util
import json
import re
from pathlib import Path
from roadmap_timeline import assemble_roadmap
from roadmap_delivery import deliver_roadmap

ROOT = Path(__file__).resolve().parents[1]

async def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--episode', required=True)
    parser.add_argument('--assemble', action='store_true', help='Insert roadmap and synchronize existing delivery checkpoints')
    parser.add_argument('--assemble-only', action='store_true', help='Reuse verified narration checkpoint and synchronize timing without generating audio')
    args = parser.parse_args()
    if not re.fullmatch(r'qf[1-9][0-9]*', args.episode):
        raise ValueError('Invalid production ID')
    if json.loads((ROOT / 'config/audio.json').read_text(encoding='utf-8'))['englishVoice'] != 'en-US-GuyNeural':
        raise ValueError('Required channel voice unavailable; no substitute')
    folder = ROOT / 'src' / args.episode
    config = json.loads((folder / 'roadmap.json').read_text(encoding='utf-8'))
    if args.assemble_only:
        sources = json.loads((folder / 'roadmap-narration.generated.json').read_text(encoding='utf-8'))['segments']
        if len(sources) != 1 or sources[0]['id'] != 'video-roadmap':
            raise ValueError('Expected one measured roadmap narration checkpoint')
        result = sources[0]
        asset = ROOT / 'public' / result['asset']
        if hashlib.sha256(asset.read_bytes()).hexdigest() != result['sha256']:
            raise ValueError('Roadmap source audio differs from its verified checkpoint')
    else:
        spec = importlib.util.spec_from_file_location('channel_audio', ROOT / 'scripts/generate-narration.py')
        audio = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(audio)
        audio.ASSETS = ROOT / 'public/audio' / args.episode
        audio.MANIFEST = folder / 'roadmap-narration.generated.json'
        audio.ASSETS.mkdir(parents=True, exist_ok=True)
        result = await audio.synthesize(dict(id='video-roadmap', text=config['ttsText'], startFrame=0, windowFrames=900))
        result['asset'] = f'audio/{args.episode}/video-roadmap.mp3'
        audio.MANIFEST.write_text(json.dumps({'segments': [result]}, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    if args.assemble or args.assemble_only:
        timeline_path = folder / 'timeline.generated.json'
        old = json.loads(timeline_path.read_text(encoding='utf-8'))
        manifest = assemble_roadmap(old, config, result)
        deliver_roadmap(ROOT, args.episode, old, manifest, config)
        events_path = folder / 'activation.generated.json'
        if events_path.exists():
            events = json.loads(events_path.read_text(encoding='utf-8'))
            before = {c['chapterId']: c['from'] for c in old['chapters']}
            after = {c['chapterId']: c['from'] for c in manifest['chapters']}
            for event in events:
                event['frame'] += after[event['chapterId']] - before[event['chapterId']]
            events_path.write_text(json.dumps(events, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
        timeline_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
        print(f"Roadmap inserted once: {manifest['roadmap']['durationInFrames']} frames; {len(manifest['navigation'])} content chapters")

if __name__ == '__main__':
    asyncio.run(main())
