"""Generate only a production roadmap's standalone narration checkpoint."""
import argparse
import asyncio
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
    args = parser.parse_args()
    if not re.fullmatch(r'qf[1-9][0-9]*', args.episode):
        raise ValueError('Invalid production ID')
    spec = importlib.util.spec_from_file_location('channel_audio', ROOT / 'scripts/generate-narration.py')
    audio = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(audio)
    if audio.CONFIG['englishVoice'] != 'en-US-GuyNeural':
        raise ValueError('Required channel voice unavailable; no substitute')
    folder = ROOT / 'src' / args.episode
    config = json.loads((folder / 'roadmap.json').read_text(encoding='utf-8'))
    audio.ASSETS = ROOT / 'public/audio' / args.episode
    audio.MANIFEST = folder / 'roadmap-narration.generated.json'
    audio.ASSETS.mkdir(parents=True, exist_ok=True)
    result = await audio.synthesize(dict(id='video-roadmap', text=config['ttsText'], startFrame=0, windowFrames=900))
    result['asset'] = f'audio/{args.episode}/video-roadmap.mp3'
    audio.MANIFEST.write_text(json.dumps({'segments': [result]}, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    if args.assemble:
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
