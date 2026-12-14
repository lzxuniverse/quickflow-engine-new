"""Package existing agent translations as UTF-8 sidecar SRTs. No audio/video work."""
import argparse
import hashlib
import json
import re
import textwrap
from pathlib import Path

parser=argparse.ArgumentParser()
parser.add_argument('--episode',required=True)
args=parser.parse_args()
if not re.fullmatch(r'qf[1-9][0-9]*',args.episode):raise ValueError('Invalid episode ID')
root=Path(__file__).resolve().parents[1]
if Path.cwd().resolve()!=root:raise RuntimeError('Run from assigned worktree')
source_dir=root/'src'/args.episode
delivery=root/'docs'/args.episode
config=json.loads((root/'config/captions.json').read_text(encoding='utf-8'))
override=source_dir/'subtitles.config.json'
episode_config=json.loads(override.read_text(encoding='utf-8')) if override.exists() else {}
languages=episode_config.get('deliveryLanguages',config['deliveryLanguages'])
assert languages[0]=='en' and len(languages)==len(set(languages))
source=delivery/f'{args.episode}.en.srt'
blocks=source.read_text(encoding='utf-8').strip().split('\n\n')
text_hash=hashlib.sha256(json.dumps([' '.join(b.splitlines()[2:]) for b in blocks],ensure_ascii=False,separators=(',',':')).encode('utf-8')).hexdigest()
if episode_config.get('sourceTextSha256') and episode_config['sourceTextSha256']!=text_hash:
    raise RuntimeError('English text changed: update affected translations and their source-text binding before packaging')
duration=json.loads((source_dir/'timeline.generated.json').read_text(encoding='utf-8'))
def ms(stamp):
    h,m,s,f=map(int,re.split('[:,]',stamp))
    return ((h*60+m)*60+s)*1000+f
last_end=0
for i,block in enumerate(blocks,1):
    identifier,times,*text=block.splitlines()
    assert int(identifier)==i and ' '.join(text).strip()
    start,end=map(ms,times.split(' --> '))
    assert last_end<=start<end<=duration['durationInFrames']/duration['fps']*1000
    last_end=end
manifest={'sourceEnglishSha256':hashlib.sha256(source.read_bytes()).hexdigest(),'sourceTextSha256':text_hash,'languages':languages,'cueCount':len(blocks),'files':{}}
prepared={}
for language in languages:
    assert re.fullmatch(r'[a-z]{2}(?:-[A-Z]{2})?',language)
    target=delivery/f'{args.episode}.{language}.srt'
    if language!='en':
        translation=source_dir/f'subtitles.{language}.json'
        if language=='vi' and not translation.exists():translation=source_dir/'review-vi.json'
        texts=json.loads(translation.read_text(encoding='utf-8'))
        assert len(texts)==len(blocks),f'{language}: missing or extra translation cues'
        output=[]
        for i,(block,text) in enumerate(zip(blocks,texts),1):
            identifier,timing,*_=block.splitlines()
            assert int(identifier)==i and text.strip()
            # Translation length differs; wrap without changing cue windows or text.
            lines=textwrap.wrap(text,width=52,break_long_words=False,break_on_hyphens=False)
            output.append(f'{identifier}\n{timing}\n'+ '\n'.join(lines))
        prepared[target]='\n\n'.join(output)+'\n'
    manifest['files'][language]=target.name
for target,text in prepared.items():target.write_text(text,encoding='utf-8')
for language in languages:
    path=delivery/manifest['files'][language]
    rows=path.read_text(encoding='utf-8').strip().split('\n\n')
    assert len(rows)==len(blocks)
    for original,translated in zip(blocks,rows):
        assert original.splitlines()[:2]==translated.splitlines()[:2]
        assert ''.join(translated.splitlines()[2:]).strip()
    manifest.setdefault('sha256',{})[language]=hashlib.sha256(path.read_bytes()).hexdigest()
    print(language,len(rows),'cues; exact English IDs/timing preserved')
(delivery/'subtitles.manifest.json').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8')
