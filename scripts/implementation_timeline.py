"""Mandatory application chapter inside P04/P05. No composition export or network."""
import copy
import json
import math
import re
from pathlib import Path

POLICY = json.loads((Path(__file__).resolve().parents[1] / 'config/implementation.json').read_text())


def validate_implementation_package(root, episode, config):
    package = root / 'docs' / episode / 'input' / f'{episode}-input'
    manifest = json.loads((package / 'production-manifest.json').read_text(encoding='utf-8'))
    if manifest.get('implementationPromptApplicability') != 'APPLICABLE':
        raise ValueError('Every new/revised production requires Build It With AI; NOT APPLICABLE cannot skip it')
    if not (package / 'publishing/IMPLEMENTATION_PROMPT.md').is_file():
        raise ValueError('Missing complete implementation-prompt handoff')
    variants = config.get('variants', [])
    if len(variants) != POLICY['variantCount'] or len({v['language'].strip().casefold() for v in variants}) != POLICY['variantCount']:
        raise ValueError('Exactly three distinct language prompts are required')
    if config['chapterId'] != POLICY['chapterId']:
        raise ValueError('Implementation chapter identity differs from shared policy')
    chapters=[json.loads((package/path).read_text(encoding='utf-8')) for path in manifest['chapters']]
    chapters=[chapter for chapter in chapters if chapter['chapterId']==POLICY['chapterId']]
    if len(chapters)!=1 or [s['sceneId'] for s in chapters[0]['scenes']]!=[v['sceneId'] for v in variants]:
        raise ValueError('Manifest must include the implementation chapter and all three authored language scenes')
    handoff=(package/'publishing/IMPLEMENTATION_PROMPT.md').read_text(encoding='utf-8')
    for variant in variants:
        if not variant['prompt'].strip() or not variant['language'].strip() or re.search(r'\bTODO\b|\[insert', variant['prompt'], re.I):
            raise ValueError('Implementation prompt is incomplete')
        if variant['ttsText'] != ' '.join(variant['sentences']):
            raise ValueError('Prompt narration differs from its caption sentences')
        scene=next(s for s in chapters[0]['scenes'] if s['sceneId']==variant['sceneId'])
        if variant['prompt'] not in handoff or variant['prompt'] not in scene['onScreenText'] or scene['ttsText']!=variant['ttsText']:
            raise ValueError('Prompt chapter, narration and publication handoff must match')


def sentence_captions(source, offset, fps, sentences):
    normalize = lambda text: re.sub(r"[^a-z0-9']", '', text.lower().replace('\u2019', "'"))
    words = source['words']
    if [normalize(t) for t in source['text'].split()] != [normalize(w['text']) for w in words] or source['text'] != ' '.join(sentences):
        raise ValueError('Sentence captions do not match measured narration')
    result, cursor = [], 0
    for sentence in sentences:
        count = len(sentence.split())
        result.append({'from':offset + math.floor(words[cursor]['startSeconds'] * fps),
                       'to':offset + math.ceil(words[cursor + count - 1]['endSeconds'] * fps), 'text':sentence})
        cursor += count
    for cue, following in zip(result, result[1:]):
        cue['to'] = min(cue['to'], following['from'])
    return result


def assemble_implementation(manifest, config, sources):
    """Insert once after the substantive recap, before unchanged channel closing."""
    result = copy.deepcopy(manifest)
    if any(c['chapterId'] == POLICY['chapterId'] for c in result['chapters']):
        raise ValueError('Implementation already exists; use its existing revision checkpoint')
    variants = config['variants']
    if len(variants) != POLICY['variantCount']:
        raise ValueError('Exactly three implementation variants required')
    fps = result['fps']
    index = next(i for i, s in enumerate(result['segments']) if s['kind'] == 'QUICKFLOW_INTRO')
    start = result['segments'][index]['from']
    inserted, captions, cursor = [], [], start
    for variant in variants:
        source = sources[variant['sceneId']]
        if source['voice'] != result['voice'] or source['text'] != variant['ttsText']:
            raise ValueError('Implementation requires matching fixed narrator and text')
        duration = max(round(POLICY['minimumVariantSeconds'] * fps), 12 + math.ceil(source['audioDurationSeconds'] * fps) + round(POLICY['postNarrationHoldSeconds'] * fps))
        inserted.append(dict(id=variant['sceneId'], chapter=0, chapterId=POLICY['chapterId'], kind='MAIN',
            durationInFrames=duration, audioFrom=cursor+12, audioDurationSeconds=source['audioDurationSeconds'], asset=source['asset'], sha256=source['sha256'],
            cues=[dict(index=0, action='hold', source=None, target=None, startFrame=12, endFrame=duration-1, details='Show this complete language prompt once.')], **{'from':cursor}))
        captions.extend(sentence_captions(source, cursor+12, fps, variant['sentences']))
        cursor += duration
    delta = cursor-start
    for segment in result['segments'][index:]:
        segment['from'] += delta
        if segment['audioFrom'] is not None:
            segment['audioFrom'] += delta
    for cue in result['captions']:
        if cue['from'] >= start:
            cue['from'] += delta
            cue['to'] += delta
    chapter_index = next(i for i,c in enumerate(result['chapters']) if c['kind'] == 'QUICKFLOW_INTRO')
    for chapter in result['chapters'][chapter_index:]:
        chapter['from'] += delta
    result['chapters'].insert(chapter_index,dict(chapterId=POLICY['chapterId'], title=POLICY['chapterTitle'], kind='MAIN', **{'from':start}))
    result['segments'][index:index] = inserted
    indices = {c['chapterId']: i for i,c in enumerate(result['chapters'])}
    for segment in result['segments']:
        segment['chapter'] = indices[segment['chapterId']]
    result['captions'] = sorted(result['captions']+captions,key=lambda c:c['from'])
    result['durationInFrames'] += delta
    return result
