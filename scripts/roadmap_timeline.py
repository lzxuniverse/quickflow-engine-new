"""Reusable, idempotent roadmap insertion. Pure timeline operations; no exports."""
import copy
import math
from captions import captions


def assemble_roadmap(manifest, config, source):
    result = copy.deepcopy(manifest)
    original = result['segments']
    retained = [s for s in original if s.get('kind') != 'ROADMAP']
    hook = config['hookChapterId']
    if len({c['chapterId'] for c in result['chapters']}) != len(result['chapters']):
        raise ValueError('Chapter IDs must be unique')
    closing_kinds = {'END_SCREEN', 'OUTRO_THANKS', 'QUICKFLOW_INTRO'}
    content = [c for c in result['chapters'] if c['chapterId'] != hook and c['kind'] not in closing_kinds]
    if not content or set(config['outcomes']) != {c['chapterId'] for c in content}:
        raise ValueError('Roadmap outcomes must cover exactly the actual content chapters')
    if any(not c['title'].strip() or not config['outcomes'][c['chapterId']].strip() for c in content):
        raise ValueError('Chapter titles and learning outcomes cannot be empty')
    if not retained or retained[0]['chapterId'] != hook:
        raise ValueError('Roadmap requires an opening hook')
    first_content = next(i for i, s in enumerate(retained) if s['chapterId'] != hook)
    if any(s['chapterId'] == hook for s in retained[first_content:]):
        raise ValueError('Hook must be contiguous')
    fps = result['fps']
    words = source['words']
    if source['voice'] != result['voice'] or not words or source['text'] != config['ttsText']:
        raise ValueError('Roadmap requires matching voice and measured word timings')
    audio_end = 12 + math.ceil(source['audioDurationSeconds'] * fps)
    # Each page gets a full reading hold. Longer lists extend, never shrink type.
    pages = math.ceil(len(content) / 6)
    reading_words = sum(len((c['title'] + ' ' + config['outcomes'][c['chapterId']]).split()) for c in content)
    duration = max(8 * fps, audio_end + 5 * fps, math.ceil(reading_words / 5 * fps), pages * 7 * fps)
    sid = 'video-roadmap'
    if any(s['id'] == sid for s in retained):
        raise ValueError('Reserved roadmap segment ID already in use')
    roadmap = dict(id=sid, chapter=0, chapterId=hook, kind='ROADMAP',
                   durationInFrames=duration, audioFrom=12,
                   audioDurationSeconds=source['audioDurationSeconds'], asset=source['asset'],
                   sha256=source['sha256'], cues=[])
    ordered = retained[:first_content] + [roadmap] + retained[first_content:]
    offsets, cursor = {}, 0
    for segment in ordered:
        old_from = segment.get('from', 0)
        offsets[segment['id']] = cursor - old_from
        segment['from'] = cursor
        if segment['audioFrom'] is not None:
            segment['audioFrom'] += offsets[segment['id']]
        cursor += segment['durationInFrames']
    # Caption ownership is determined before moving segments, using input manifest.
    shifted = []
    for cue in manifest['captions']:
        owner = next((s for s in manifest['segments'] if s['from'] <= cue['from'] < cue['to'] <= s['from'] + s['durationInFrames']), None)
        if owner is None:
            raise ValueError('Caption has no segment owner')
        if owner['kind'] != 'ROADMAP':
            delta = offsets[owner['id']]
            shifted.append({**cue, 'from': cue['from'] + delta, 'to': cue['to'] + delta})
    shifted.extend(captions(words, roadmap['audioFrom'], source['text']))
    result.update(segments=ordered, durationInFrames=cursor, captions=sorted(shifted, key=lambda c: c['from']))
    for chapter in result['chapters']:
        chapter['from'] = next(s['from'] for s in ordered if s['chapterId'] == chapter['chapterId'])
    result['navigation'] = [dict(id=c['chapterId'], title=c['title'], outcome=config['outcomes'][c['chapterId']],
                                 **{'from': c['from']}) for c in result['chapters'] if c['chapterId'] in config['outcomes']]
    for entry in result['navigation']:
        chapter_index = next(j for j, c in enumerate(result['chapters']) if c['chapterId'] == entry['id'])
        entry['to'] = result['chapters'][chapter_index + 1]['from'] if chapter_index + 1 < len(result['chapters']) else cursor
    # Reveal pages during measured narration, then hold the last page to read.
    narration_end = 12 + math.ceil(words[-1]['endSeconds'] * fps)
    result['roadmap'] = dict(segmentId=sid, durationInFrames=duration,
                             revealFrames=[12 + round((narration_end - 12) * i / max(1, len(content))) for i in range(len(content))])
    result['roadmap']['from'] = roadmap['from']
    if pages > 1:
        # Page changes follow the same reveal schedule; each page gets >=5 seconds.
        page_duration = math.ceil(duration / pages)
        result['roadmap']['revealFrames'] = [(i // 6) * page_duration + 12 + (i % 6) * round(fps * .35) for i in range(len(content))]
    return result
