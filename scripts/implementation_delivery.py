"""Add the required application chapter without regenerating existing production work."""
import hashlib
import json
import math
import re
import shutil
import textwrap
from captions import srt_text
from implementation_timeline import POLICY, assemble_implementation
from roadmap_timeline import assemble_roadmap
from roadmap_delivery import _blocks, _milliseconds, write_caption_delivery, publication_chapters


def implementation_caption_delivery(before, manifest, config, roadmap, previous):
    """Join inserted/replaced caption groups by owning segment, preserving all others."""
    fps = manifest['fps']
    english = _blocks(previous['en'])
    translations = {language:_blocks(text) for language,text in previous.items()}
    for language, blocks in translations.items():
        if len(blocks)!=len(english) or any(a[:2]!=b[:2] for a,b in zip(english,blocks)):
            raise ValueError(f'Existing subtitle language is not bound to English: {language}')
    variants = {v['sceneId']:v for v in config['variants']}
    originals = {s['id']:s for s in before['segments']}
    prepared = {language:[] for language in previous}
    ordinal = 0
    for segment in manifest['segments']:
        sid = segment['id']
        if sid=='video-roadmap' or sid in variants:
            cues=[c for c in manifest['captions'] if segment['from']<=c['from']<c['to']<=segment['from']+segment['durationInFrames']]
            blocks=_blocks(srt_text(cues,fps,manifest['durationInFrames']))
            authored=roadmap['captionTranslations'] if sid=='video-roadmap' else variants[sid]['translations']
            for language in prepared:
                if language!='en' and len(authored[language])!=len(blocks):
                    raise ValueError(f'New {sid}/{language} needs {len(blocks)} measured semantic translations, got {len(authored[language])}')
            for index,block in enumerate(blocks):
                ordinal+=1
                for language in prepared:
                    lines=block[2:] if language=='en' else textwrap.wrap(authored[language][index],52,break_long_words=False,break_on_hyphens=False)
                    if len(lines)>2:
                        raise ValueError(f'New {sid}/{language} caption needs concise wording')
                    prepared[language].append('\n'.join([str(ordinal),block[1]]+lines))
        else:
            original=originals[sid]
            indices=[i for i,block in enumerate(english) if original['from']*1000/fps<=_milliseconds(block[1].split(' --> ')[0])<(original['from']+original['durationInFrames'])*1000/fps]
            shift=segment['from']-original['from']
            for index in indices:
                ordinal+=1
                start,end=map(_milliseconds,english[index][1].split(' --> '))
                # Preserve exact original timestamps when the segment did not move.
                if shift:
                    stamp=lambda ms:f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
                    timing=' --> '.join(stamp(math.floor(ms+shift*1000/fps+.5)) for ms in (start,end))
                else:
                    timing=english[index][1]
                for language in prepared:
                    prepared[language].append('\n'.join([str(ordinal),timing]+translations[language][index][2:]))
    return {language:'\n\n'.join(blocks)+'\n' for language,blocks in prepared.items()}


def assemble_and_deliver(root,episode,config,roadmap,staging):
    folder=root/'src'/episode
    before=json.loads((staging/'before.json').read_text(encoding='utf-8'))
    staged=json.loads((staging/'narration.sources.json').read_text(encoding='utf-8'))['segments']
    sources={s['id']:s for s in staged}
    for source in staged:
        if hashlib.sha256((staging/f"{source['id']}.mp3").read_bytes()).hexdigest()!=source['sha256']:
            raise ValueError('Staged source audio hash mismatch')
    for source in before['sources']['segments']:
        if hashlib.sha256((root/'public'/source['asset']).read_bytes()).hexdigest()!=source['sha256']:
            raise ValueError('Existing narration was changed outside this chapter revision')
    candidate=assemble_implementation(before['timeline'],config,sources)
    candidate=assemble_roadmap(candidate,roadmap,sources['video-roadmap'])
    main_sources={**before['sources'],'segments':before['sources']['segments']+[sources[v['sceneId']] for v in config['variants']]}
    current=json.loads((folder/'timeline.generated.json').read_text(encoding='utf-8'))
    if current not in (before['timeline'],candidate):
        raise ValueError('Stale chapter checkpoint would overwrite newer timeline edits')
    current_sources=json.loads((folder/'narration.sources.json').read_text(encoding='utf-8'))
    if current_sources not in (before['sources'],main_sources):
        raise ValueError('Stale chapter checkpoint would overwrite newer narration metadata')
    captions=implementation_caption_delivery(before['timeline'],candidate,config,roadmap,before['captions'])
    for language,text in captions.items():
        current=(root/'docs'/episode/f'{episode}.{language}.srt').read_text(encoding='utf-8')
        if current not in (before['captions'][language],text):
            raise ValueError(f'Stale chapter checkpoint would overwrite newer {language} captions')
    prompt_text='# Build It With AI\n\n'+'\n\n'.join('## '+v['language']+'\n\n'+v['prompt'] for v in config['variants'])+'\n'
    package=root/'out'/f'{episode}-YouTube-Package.md'
    publication=None
    if package.exists():
        text=package.read_text(encoding='utf-8').replace('**Implementation Prompt:** NOT APPLICABLE','**Implementation Prompt:** Three complete language variants; Build It With AI chapter')
        summary='Explore one read-only Room 101 check through MCP, then copy a complete TypeScript, Python or Go prompt to build the workflow with an AI coding agent. Local sample data; no real booking.'
        text=re.sub(r'(## Description\n\n).*?(\n\n### Chapters)',lambda m:m[1]+summary+m[2],text,flags=re.S)
        text=re.sub(r'\n### Build It With AI\n.*?(?=\n## |\Z)','',text,flags=re.S)
        insertion='\n### Build It With AI\n\nChoose your language and copy the full prompt below into your AI coding agent. You can also pause the video and share a screenshot.\n\n'+'\n\n'.join('**'+v['language']+'**\n\n'+v['prompt'] for v in config['variants'])+'\n'
        text=text.replace('\n## Keywords',insertion+'\n## Keywords',1)
        stamp=lambda frame:f'{frame//candidate["fps"]//60:02}:{frame//candidate["fps"]%60:02}'
        listing='\n'.join(f'- {stamp(frame)} {title}' for frame,title in publication_chapters(candidate))
        text=re.sub(r'(### Chapters\n\n).*?(\n\n### )',lambda m:m[1]+listing+m[2],text,flags=re.S)
        description=text.split('## Description\n',1)[1].split('\n## Keywords',1)[0]
        if len(description)>5000:
            raise ValueError('YouTube description exceeds 5000 characters; shorten companion copy')
        publication=text
    # All authored groups and description limits pass before production replacement.
    for source in staged:
        shutil.copy2(staging/f"{source['id']}.mp3",root/'public'/source['asset'])
    (folder/'timeline.generated.json').write_text(json.dumps(candidate,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    (folder/'narration.sources.json').write_text(json.dumps(main_sources,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    (folder/'roadmap-narration.generated.json').write_text(json.dumps({'segments':[sources['video-roadmap']]},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    if publication is not None:
        package.write_text(publication,encoding='utf-8')
    write_caption_delivery(root,episode,before['timeline'],candidate,captions)
    (root/'out'/f'{episode}-Implementation-Prompt.md').write_text(prompt_text,encoding='utf-8')
    print(f"Required chapter: three prompts; {candidate['durationInFrames']} frames; {len(candidate['navigation'])} navigation chapters")
