"""Shared word-timed English captions and standalone SRT text delivery. No renderer."""
import math
import re
import textwrap

def captions(words, offset, narration):
    # Edge boundaries omit punctuation. Restore it from the exact spoken script,
    # retaining the provider's measured word times rather than guessing durations.
    tokens = narration.split()
    normalize = lambda t: re.sub(r"[^a-z0-9']", "", t.lower().replace("’", "'"))
    if [normalize(t) for t in tokens] != [normalize(w["text"]) for w in words]:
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

def srt_text(cues, fps, duration_in_frames):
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
        lines = textwrap.wrap(cue["text"], width=42, break_long_words=False, break_on_hyphens=False)
        if len(lines) > 2 or any(len(line) > 42 for line in lines):
            raise ValueError(f"Caption cue {index} needs a more readable phrase break")
        blocks.append(f'{index}\n{stamp(cue["from"])} --> {stamp(cue["to"])}\n'+ "\n".join(lines))
        previous_end = cue["to"]
    return "\n\n".join(blocks) + "\n"
