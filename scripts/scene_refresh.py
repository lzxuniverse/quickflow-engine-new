"""Selected standalone narration revisions using measured, preserved semantic groups."""
import copy
import math
import re
from captions import srt_text
from roadmap_delivery import _blocks, _milliseconds


def normalize(text):
    return re.sub(r"[^a-z0-9']", '', text.lower().replace('\u2019', "'"))


def word_span(source, start, end, offset, fps):
    """Resolve old frame-rounded caption boundaries to their measured words."""
    words = source['words']
    first = min(range(len(words)), key=lambda i: abs(offset + math.floor(words[i]['startSeconds'] * fps) - start))
    last = min(range(first, len(words)), key=lambda i: abs(offset + math.ceil(words[i]['endSeconds'] * fps) - end))
    if abs(offset + math.floor(words[first]['startSeconds'] * fps) - start) > 1 or abs(offset + math.ceil(words[last]['endSeconds'] * fps) - end) > 1:
        raise ValueError('Caption boundary has no measured word match')
    return first, last


def validate_word_topology(before, after):
    for source in (before, after):
        if [normalize(t) for t in source['text'].split()] != [normalize(w['text']) for w in source['words']]:
            raise ValueError('Narration script and measured words differ')
    if len(before['words']) != len(after['words']):
        raise ValueError('Selected refresh requires explicit new semantic caption groups when word count changes')


def validate_revision_text(before, after, replacements):
    expected = before
    for original, replacement in replacements.items():
        expected = expected.replace(original, replacement)
    if expected != after:
        raise ValueError('Undeclared narration edit; provide explicit spoken changes and corresponding translations')


def refresh_timeline(old, before_sources, after_sources, scenes, selected, phrase_finder):
    result = copy.deepcopy(old)
    fps = old['fps']
    old_segments = {s['id']: s for s in old['segments']}
    new_segments = {}
    cursor = 0
    for segment in result['segments']:
        previous = old_segments[segment['id']]
        delta = cursor - previous['from']
        segment['from'] = cursor
        if segment['audioFrom'] is not None:
            segment['audioFrom'] += delta
        if segment['id'] in selected:
            source = after_sources[segment['id']]
            validate_word_topology(before_sources[segment['id']], source)
            segment.update(audioDurationSeconds=source['audioDurationSeconds'], sha256=source['sha256'], asset=source['asset'])
            lead = segment['audioFrom'] - cursor
            segment['durationInFrames'] = max(previous['durationInFrames'], lead + math.ceil(source['audioDurationSeconds'] * fps) + 15)
            for cue, creative in zip(segment['cues'], scenes[segment['id']]['motionCues'], strict=True):
                if creative['triggerPhrase'] is not None:
                    span = phrase_finder(source['words'], creative['triggerPhrase'], creative.get('occurrence', 1))
                    cue['startFrame'] = lead + math.floor(span['startSeconds'] * fps + .5)
                    cue['endFrame'] = max(cue['startFrame'] + 1, min(segment['durationInFrames'] - 1, lead + math.ceil(span['endSeconds'] * fps)))
                else:
                    cue['endFrame'] += segment['durationInFrames'] - previous['durationInFrames']
                cue['details'] = creative['details']
        new_segments[segment['id']] = segment
        cursor += segment['durationInFrames']
    result['durationInFrames'] = cursor

    def shifted(frame):
        if frame == old['durationInFrames']:
            return cursor
        owner = next(s for s in old['segments'] if s['from'] <= frame < s['from'] + s['durationInFrames'])
        return frame + new_segments[owner['id']]['from'] - owner['from']

    for chapter in result['chapters']:
        chapter['from'] = shifted(chapter['from'])
    for chapter in result.get('navigation', []):
        chapter.update({'from': shifted(chapter['from']), 'to': shifted(chapter['to'])})
    if 'roadmap' in result:
        result['roadmap']['from'] = shifted(result['roadmap']['from'])
    for cue in result['captions']:
        owner = next(s for s in old['segments'] if s['from'] <= cue['from'] < s['from'] + s['durationInFrames'])
        updated = new_segments[owner['id']]
        if owner['id'] in selected:
            before, after = before_sources[owner['id']], after_sources[owner['id']]
            first, last = word_span(before, cue['from'], cue['to'], owner['audioFrom'], fps)
            cue.update({'from': updated['audioFrom'] + math.floor(after['words'][first]['startSeconds'] * fps),
                        'to': updated['audioFrom'] + math.ceil(after['words'][last]['endSeconds'] * fps),
                        'text': ' '.join(after['text'].split()[first:last + 1])})
        else:
            cue.update({'from': shifted(cue['from']), 'to': shifted(cue['to'])})
    for cue, following in zip(result['captions'], result['captions'][1:]):
        cue['to'] = min(cue['to'], following['from'])
    return result


def refresh_caption_delivery(old, manifest, before_sources, after_sources, selected, previous, display, replacements):
    """Retain every translated semantic group; time it from actual new word boundaries."""
    old_blocks = _blocks(previous['en'])
    languages = {language: _blocks(content) for language, content in previous.items()}
    for language, blocks in languages.items():
        if len(blocks) != len(old_blocks) or any(a[:2] != b[:2] for a, b in zip(old_blocks, blocks)):
            raise ValueError(f'Existing translation is not bound to English: {language}')
    fps = old['fps']
    targets = {s['id']: s for s in manifest['segments']}
    prepared = {language: [] for language in previous}
    timed = []
    for index, block in enumerate(old_blocks, 1):
        start_ms, end_ms = map(_milliseconds, block[1].split(' --> '))
        start, end = round(start_ms * fps / 1000), round(end_ms * fps / 1000)
        owner = next(s for s in old['segments'] if s['from'] <= start < s['from'] + s['durationInFrames'])
        target = targets[owner['id']]
        text = ' '.join(block[2:])
        if owner['id'] in selected:
            before, after = before_sources[owner['id']], after_sources[owner['id']]
            first, last = word_span(before, start, end, owner['audioFrom'], fps)
            expected = ' '.join(before['text'].split()[first:last + 1])
            for spoken, written in display.items():
                expected = expected.replace(spoken, written)
            if expected != text:
                raise ValueError(f'Caption semantic boundary mismatch at cue {index}')
            text = ' '.join(after['text'].split()[first:last + 1])
            for spoken, written in display.items():
                text = text.replace(spoken, written)
            start = target['audioFrom'] + math.floor(after['words'][first]['startSeconds'] * fps)
            end = target['audioFrom'] + math.ceil(after['words'][last]['endSeconds'] * fps)
        else:
            shift = target['from'] - owner['from']
            start += shift
            end += shift
        timed.append({'from': start, 'to': end, 'text': text})
    for cue, following in zip(timed, timed[1:]):
        cue['to'] = min(cue['to'], following['from'])
    # Format individual groups: do not merge translations by changing timing thresholds.
    for index, cue in enumerate(timed):
        single = srt_text([cue], fps, manifest['durationInFrames']).strip().splitlines()
        single[0] = str(index + 1)
        prepared['en'].append('\n'.join(single))
        for language, blocks in languages.items():
            if language == 'en':
                continue
            lines = list(blocks[index][2:])
            for old_text, new_text in replacements.items():
                lines = [re.sub(r'\b' + re.escape(old_text) + r'(?=\b|[A-Z]\b)', lambda _: new_text, line) for line in lines]
            prepared[language].append('\n'.join(single[:2] + lines))
    return {language: '\n\n'.join(blocks) + '\n' for language, blocks in prepared.items()}
