"""Keep established subtitle translations and publication metadata in sync."""
import hashlib
import json
import math
import re
import textwrap
from pathlib import Path
from captions import srt_text


def _blocks(text):
    return [block.splitlines() for block in text.strip().split('\n\n')]


def _milliseconds(stamp):
    h, m, s, ms = map(int, re.split('[:,]', stamp))
    return ((h * 60 + m) * 60 + s) * 1000 + ms


def publication_chapters(manifest):
    """Hook + the authoritative content sequence + one Closing entry."""
    hook = manifest['chapters'][0]
    closing = next(c for c in manifest['chapters'] if c['kind'] == 'QUICKFLOW_INTRO')
    return [(hook['from'], hook['title'])] + [(c['from'], c['title']) for c in manifest['navigation']] + [(closing['from'], 'Closing')]


def deliver_roadmap(root, episode, old, manifest, config):
    fps = manifest['fps']
    folder = root / 'docs' / episode
    display_path = root / 'src' / episode / 'caption-display.json'
    display = json.loads(display_path.read_text(encoding='utf-8')) if display_path.exists() else {}
    cleaned = []
    for cue in manifest['captions']:
        text = cue['text']
        for spoken, written in display.items():
            text = text.replace(spoken, written)
        cleaned.append({**cue, 'text': text})
    english = srt_text(cleaned, fps, manifest['durationInFrames'], display_map=display)
    new_blocks = _blocks(english)
    old_blocks = _blocks((folder / f'{episode}.en.srt').read_text(encoding='utf-8'))
    old_roadmap = next((s for s in old['segments'] if s['kind'] == 'ROADMAP'), None)
    def in_window(block, window):
        start = _milliseconds(block[1].split(' --> ')[0])
        return window and window['from'] * 1000 / fps <= start < (window['from'] + window['durationInFrames']) * 1000 / fps
    kept = [i for i, block in enumerate(old_blocks) if not in_window(block, old_roadmap)]
    new_roadmap = manifest['roadmap']
    inserted = [i for i, block in enumerate(new_blocks) if in_window(block, new_roadmap)]
    retained = [i for i in range(len(new_blocks)) if i not in inserted]
    if len(retained) != len(kept):
        raise ValueError('Existing subtitle cue structure changed; preserve completed translations')
    for new_i, old_i in zip(retained, kept):
        if ' '.join(new_blocks[new_i][2:]) != ' '.join(old_blocks[old_i][2:]):
            raise ValueError('Existing subtitle text changed unexpectedly')
    languages = json.loads((root / 'config/captions.json').read_text())['deliveryLanguages']
    prepared = {'en': english}
    for language in languages:
        if language == 'en':
            continue
        previous = _blocks((folder / f'{episode}.{language}.srt').read_text(encoding='utf-8'))
        translations = config['captionTranslations'][language]
        if len(previous) != len(old_blocks) or len(translations) != len(inserted):
            raise ValueError(f'Incomplete {language} translation checkpoint')
        content = {new_i: previous[old_i][2:] for new_i, old_i in zip(retained, kept)}
        for i, text in zip(inserted, translations):
            lines = textwrap.wrap(text, 42, break_long_words=False, break_on_hyphens=False)
            if len(lines) > 2:
                raise ValueError(f'Roadmap {language} subtitle needs a concise translation')
            content[i] = lines
        prepared[language] = '\n\n'.join('\n'.join(block[:2] + content[i]) for i, block in enumerate(new_blocks)) + '\n'
    write_caption_delivery(root, episode, old, manifest, prepared)


def write_caption_delivery(root, episode, old, manifest, prepared):
    """Write a prevalidated language set and refresh the existing delivery bindings."""
    folder = root / "docs" / episode
    fps = manifest["fps"]
    languages = json.loads((root / "config/captions.json").read_text())["deliveryLanguages"]
    if set(prepared) != set(languages):
        raise ValueError("Incomplete configured caption language set")
    english = prepared["en"]
    new_blocks = _blocks(english)
    previous_end = 0
    for index, block in enumerate(new_blocks, 1):
        start, end = map(_milliseconds, block[1].split(" --> "))
        if int(block[0]) != index or not previous_end <= start < end <= manifest["durationInFrames"] * 1000 / fps:
            raise ValueError("Invalid caption order or timing")
        previous_end = end
    for language, content in prepared.items():
        blocks = _blocks(content)
        if len(blocks) != len(new_blocks) or any(a[:2] != b[:2] or not " ".join(b[2:]).strip() for a, b in zip(new_blocks, blocks)):
            raise ValueError(f"Caption structure/timing mismatch: {language}")
    for language, text in prepared.items():
        (folder / f'{episode}.{language}.srt').write_text(text, encoding='utf-8')
    subtitle_manifest = dict(
        sourceEnglishSha256=hashlib.sha256((folder / f'{episode}.en.srt').read_bytes()).hexdigest(),
        sourceTextSha256=hashlib.sha256(json.dumps([' '.join(block[2:]) for block in new_blocks], ensure_ascii=False, separators=(',', ':')).encode('utf-8')).hexdigest(),
        languages=languages, cueCount=len(new_blocks),
        files={language: f'{episode}.{language}.srt' for language in languages},
        sha256={language: hashlib.sha256((folder / f'{episode}.{language}.srt').read_bytes()).hexdigest() for language in languages})
    (folder / 'subtitles.manifest.json').write_text(json.dumps(subtitle_manifest, indent=2)+'\n', encoding='utf-8')
    (root / 'out' / f'{episode}-Captions.en.srt').write_text(english, encoding='utf-8')
    vietnamese = _blocks(prepared['vi'])
    review = {'sourceEnglishSha256': hashlib.sha256((folder / f'{episode}.en.srt').read_bytes()).hexdigest(), 'cues': []}
    for en, vi in zip(new_blocks, vietnamese):
        start, end = en[1].split(' --> ')
        review['cues'].append(dict(fromMs=_milliseconds(start), toMs=_milliseconds(end), en=' '.join(en[2:]), vi=' '.join(vi[2:])))
    target = root / 'src' / episode
    (target / 'review-captions.generated.json').write_text(json.dumps(review, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    (target / 'review-vi.json').write_text(json.dumps([' '.join(b[2:]) for b in vietnamese], ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    for language in languages:
        if language not in ('en', 'vi'):
            (target / f'subtitles.{language}.json').write_text(json.dumps([' '.join(b[2:]) for b in _blocks(prepared[language])], ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    package = root / 'out' / f'{episode}-YouTube-Package.md'
    if package.exists():
        text = package.read_text(encoding='utf-8')
        def stamp(frame):
            seconds = frame // fps
            return f'{seconds // 60:02}:{seconds % 60:02}'
        old_by_id = {c['chapterId']: c for c in old['chapters']}
        replacements = {}
        for chapter in manifest['chapters']:
            old_chapter = old_by_id.get(chapter['chapterId'])
            if old_chapter is None:
                continue
            replacements[stamp(old_chapter['from'])] = stamp(chapter['from'])
            replacements[f"{old_chapter['from']:,}"] = f"{chapter['from']:,}"
        text = re.sub('|'.join(re.escape(k) for k in sorted(replacements, key=len, reverse=True)), lambda m: replacements[m[0]], text)
        listing = '\n'.join(f'- {stamp(frame)} {title}' for frame, title in publication_chapters(manifest))
        text = re.sub(r'(### Chapters\n\n).*?(\n\n### )', lambda m: m[1] + listing + m[2], text, flags=re.S)
        total = manifest['durationInFrames']
        text = re.sub(r'- \*\*Measured Duration:\*\*.*', f'- **Measured Duration:** {stamp(total)} (`{total/fps:.3f}s`, `{total:,} frames` @ `{fps} fps`, including the roadmap and unchanged closing sequence)', text)
        text = re.sub(r'\d+ Cues Each', f'{len(new_blocks)} Cues Each', text)
        package.write_text(text, encoding='utf-8')
