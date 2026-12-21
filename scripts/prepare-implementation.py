"""Prepare the required chapter with existing free narration/delivery helpers. No render."""
import argparse
import asyncio
import hashlib
import importlib.util
import json
import re
from pathlib import Path
from implementation_timeline import validate_implementation_package

ROOT = Path(__file__).resolve().parents[1]


async def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--episode', required=True)
    parser.add_argument('--audio-only', action='store_true')
    args = parser.parse_args()
    if Path.cwd().resolve() != ROOT or not re.fullmatch(r'qf[1-9][0-9]*', args.episode):
        raise ValueError('Use the active repository and a valid production ID')
    folder = ROOT / 'src' / args.episode
    config = json.loads((folder/'implementation-prompts.json').read_text(encoding='utf-8'))
    roadmap = json.loads((folder/'roadmap.json').read_text(encoding='utf-8'))
    validate_implementation_package(ROOT, args.episode, config)
    staging = ROOT / 'out' / f'{args.episode}-implementation'
    staging.mkdir(parents=True,exist_ok=True)
    before = staging/'before.json'
    if not before.exists():
        languages = json.loads((ROOT/'config/captions.json').read_text())['deliveryLanguages']
        before.write_text(json.dumps(dict(timeline=json.loads((folder/'timeline.generated.json').read_text(encoding='utf-8')),
            sources=json.loads((folder/'narration.sources.json').read_text(encoding='utf-8')),
            captions={language:(ROOT/'docs'/args.episode/f'{args.episode}.{language}.srt').read_text(encoding='utf-8') for language in languages}),ensure_ascii=False,indent=2),encoding='utf-8')
    spec = importlib.util.spec_from_file_location('channel_audio', ROOT/'scripts/generate-narration.py')
    audio = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(audio)
    if audio.CONFIG['englishVoice'] != 'en-US-GuyNeural':
        raise ValueError('Required channel narrator changed')
    audio.ASSETS, audio.MANIFEST = staging, staging/'narration.sources.json'
    requests = [(v['sceneId'], v['ttsText']) for v in config['variants']] + [('video-roadmap',roadmap['ttsText'])]
    sources = json.loads(audio.MANIFEST.read_text(encoding='utf-8')) if audio.MANIFEST.exists() else {'segments':[]}
    for sid,text in requests:
        source = await audio.synthesize(dict(id=sid,text=text,startFrame=0,windowFrames=3000))
        source['asset'] = f'audio/{args.episode}/{sid}.mp3'
        sources['segments'] = [s for s in sources['segments'] if s['id']!=sid]+[source]
        audio.MANIFEST.write_text(json.dumps(sources,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    if not args.audio_only:
        from implementation_delivery import assemble_and_deliver
        assemble_and_deliver(ROOT,args.episode,config,roadmap,staging)
    print('Standalone chapter narration prepared. Composition exports: NO',flush=True)


if __name__ == '__main__':
    asyncio.run(main())
