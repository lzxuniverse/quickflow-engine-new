"""Shared word-timed English captions and standalone SRT text delivery. No renderer."""
import math
import re
import textwrap

def normalize_token(token: str) -> str:
    return re.sub(r"[^a-z0-9']", "", token.lower().replace("\u2019", "'"))


def find_phrase_occurrence(words, text: str, occurrence: int = 1):
    wanted = [normalize_token(w) for w in text.split() if normalize_token(w)]
    tokens = [normalize_token(w["text"]) for w in words]
    seen = 0
    for i in range(len(tokens) - len(wanted) + 1):
        if tokens[i : i + len(wanted)] == wanted:
            seen += 1
            if seen == occurrence:
                return {
                    "startSeconds": words[i]["startSeconds"],
                    "endSeconds": words[i + len(wanted) - 1]["endSeconds"],
                }
    raise RuntimeError(f"Spoken cue not found in Edge word metadata (occ={occurrence}): {text!r}")


def captions(words, offset, narration):
    # Edge boundaries omit punctuation. Restore it from the exact spoken script,
    # retaining the provider's measured word times rather than guessing durations.
    tokens = narration.split()
    if [normalize_token(t) for t in tokens] != [normalize_token(w["text"]) for w in words]:
        raise RuntimeError("Caption/script token alignment changed; inspect the measured word metadata")
    words = [{**w, "text": t} for w, t in zip(words, tokens)]
    groups, group = [], []
    for word in words:
        if group and (len(" ".join(w["text"] for w in group + [word])) > 68 or word["endSeconds"]-group[0]["startSeconds"] > 3.6):
            groups.append(group)
            group = []
        group.append(word)
        if word["text"].endswith((".", "?", "!")):
            groups.append(group)
            group = []
    if group:
        groups.append(group)
    result = [{"from": offset + math.floor(g[0]["startSeconds"]*30), "to": offset + math.ceil(g[-1]["endSeconds"]*30), "text": " ".join(w["text"] for w in g)} for g in groups]
    for current, following in zip(result, result[1:]):
        # Quantization must not leave two caption groups claiming the same frame.
        current["to"] = min(current["to"], following["from"])
    return result

def srt_text(cues, fps, duration_in_frames, display_map=None):
    if fps <= 0:
        raise ValueError("Caption FPS must be positive")
    def stamp(frame):
        ms = math.floor(frame * 1000 / fps + 0.5)
        hours, ms = divmod(ms, 3_600_000)
        minutes, ms = divmod(ms, 60_000)
        seconds, ms = divmod(ms, 1000)
        return f"{hours:02}:{minutes:02}:{seconds:02},{ms:03}"
    # Rejoin a short sentence tail split only by the original overlay's width
    # limit, without changing word timing or merging separate sentences.
    phrases = []
    for cue in cues:
        if phrases and len(cue["text"].split()) <= 2 and not phrases[-1]["text"].endswith((".", "?", "!")):
            previous = phrases[-1]
            combined = previous["text"] + " " + cue["text"]
            wrapped = textwrap.wrap(combined, width=42, break_long_words=False, break_on_hyphens=False)
            if 0 <= cue["from"]-previous["to"] <= fps*0.3 and cue["to"]-previous["from"] <= fps*5 and len(wrapped) <= 2:
                phrases[-1] = {**previous, "to":cue["to"], "text":combined}
                continue
        phrases.append(dict(cue))
    blocks, previous_end = [], 0
    for index, cue in enumerate(phrases, 1):
        if not previous_end <= cue["from"] < cue["to"] <= duration_in_frames:
            raise ValueError(f"Invalid or overlapping caption cue {index}")
        display_text = cue["text"]
        # Resolve spoken spelling after short tails have joined their owner cue.
        for spoken, written in (display_map or {}).items():
            display_text = display_text.replace(spoken, written)
        lines = textwrap.wrap(display_text, width=42, break_long_words=False, break_on_hyphens=False)
        if len(lines) > 2 or any(len(line) > 42 for line in lines):
            raise ValueError(f"Caption cue {index} needs a more readable phrase break")
        blocks.append(f'{index}\n{stamp(cue["from"])} --> {stamp(cue["to"])}\n'+ "\n".join(lines))
        previous_end = cue["to"]
    return "\n\n".join(blocks) + "\n"


YOUTUBE_TITLE_LIMIT = 100
YOUTUBE_DESCRIPTION_LIMIT = 5000


def validate_youtube_translations(translations, languages):
    """Ensure every configured subtitle language has YouTube-safe title and description metadata."""
    missing = [lang for lang in languages if lang not in translations]
    if missing:
        raise ValueError(f"Missing YouTube title/description translations for: {', '.join(missing)}")
    for lang in languages:
        entry = translations[lang]
        title = (entry.get("title") or "").strip()
        description = (entry.get("description") or "").strip()
        if not title:
            raise ValueError(f"YouTube title for {lang} must be non-empty")
        if len(title) > YOUTUBE_TITLE_LIMIT:
            raise ValueError(f"YouTube title for {lang} exceeds {YOUTUBE_TITLE_LIMIT} characters ({len(title)})")
        if "<" in title or ">" in title:
            raise ValueError(f"YouTube title for {lang} contains forbidden '<' or '>' characters")
        if not description:
            raise ValueError(f"YouTube description for {lang} must be non-empty")
        if len(description) > YOUTUBE_DESCRIPTION_LIMIT:
            raise ValueError(f"YouTube description for {lang} exceeds {YOUTUBE_DESCRIPTION_LIMIT} characters ({len(description)})")
        if "<" in description or ">" in description:
            raise ValueError(f"YouTube description for {lang} contains forbidden '<' or '>' characters")


def format_subtitle_upload_entries(episode, languages, translations, subtitle_dir=None):
    """Pair each configured .srt file with its validated YouTube Title and Description."""
    validate_youtube_translations(translations, languages)
    base = subtitle_dir or f"docs/{episode}"
    return [
        {
            "language": lang,
            "srt": f"{base}/{episode}.{lang}.srt",
            "title": translations[lang]["title"].strip(),
            "description": translations[lang]["description"].strip(),
        }
        for lang in languages
    ]


def _normalize_sentence(text):
    text = re.sub(r"\bM\s+C\s+P\b", "MCP", text)
    text = re.sub(r"\bA\s+P\s+I\b", "API", text)
    return re.sub(r"\s+", " ", text).strip().lower()


def find_duplicate_narration_sentences(text):
    """Return any consecutive repeated 1..4-sentence blocks (ignoring spaced-acronym TTS variants)."""
    sents = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text or "") if s.strip()]
    normed = [_normalize_sentence(s) for s in sents]
    dups = []
    for width in (1, 2, 3, 4):
        for i in range(len(normed) - 2 * width + 1):
            if normed[i:i + width] == normed[i + width:i + 2 * width]:
                dups.append(" ".join(sents[i:i + width]))
    return dups


def assert_no_duplicate_narration_sentences(text, label=""):
    dups = find_duplicate_narration_sentences(text)
    if dups:
        prefix = f"{label}: " if label else ""
        raise ValueError(f"{prefix}duplicate consecutive narration sentences: {dups[0]}")


def _parse_srt_cues(srt_content):
    blocks = [b.strip().splitlines() for b in (srt_content or "").strip().split("\n\n") if b.strip()]
    return [" ".join(b[2:]).strip() for b in blocks if len(b) >= 3]


def assert_no_duplicate_srt_cues(srt_content, label="", reference_srt_content=None):
    cues = _parse_srt_cues(srt_content)
    normed = [_normalize_sentence(c) for c in cues]
    ref_normed = [_normalize_sentence(c) for c in _parse_srt_cues(reference_srt_content)] if reference_srt_content else None
    prefix = f"{label}: " if label else ""
    if ref_normed is not None and len(ref_normed) == len(normed):
        seen = {}
        for i, val in enumerate(normed):
            if val in seen:
                prev = seen[val]
                if ref_normed[prev] != ref_normed[i]:
                    raise ValueError(f"{prefix}duplicate/shifted SRT cue #{i + 1} (repeats #{prev + 1}): {cues[i]}")
            else:
                seen[val] = i
    else:
        for i in range(len(normed)):
            for j in range(i + 1, min(len(normed), i + 16)):
                if normed[i] == normed[j]:
                    raise ValueError(f"{prefix}duplicate SRT cue #{j + 1} (repeats #{i + 1}): {cues[j]}")
    return len(cues)
