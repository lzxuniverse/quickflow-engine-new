"""Canonical closing placement; no audio generation, composition exports or network calls."""
import copy
import json
from pathlib import Path

POLICY = json.loads((Path(__file__).resolve().parents[1] / "config/closing.json").read_text(encoding="utf-8"))


def finalize_closing_timeline(manifest):
    result = copy.deepcopy(manifest)
    original = manifest["segments"]
    kinds = POLICY["segmentKinds"]
    closing = []
    for kind in kinds:
        matches = [segment for segment in result["segments"] if segment["kind"] == kind]
        if len(matches) != 1:
            raise ValueError(f"Expected one {kind} closing segment, got {len(matches)}")
        closing.extend(matches)
    end_screen = closing[-1]
    fps = manifest["fps"]
    if not POLICY["youtube"]["minimumSeconds"] * fps <= end_screen["durationInFrames"] <= POLICY["youtube"]["maximumSeconds"] * fps:
        raise ValueError("End screen must occupy the final 5–20 seconds")
    ordered = [segment for segment in result["segments"] if segment["kind"] not in kinds] + closing
    chapter_data = {chapter["chapterId"]: chapter for chapter in result["chapters"]}
    chapters, indices, offsets = [], {}, {}
    cursor = 0
    for segment in ordered:
        offsets[segment["id"]] = cursor - segment["from"]
        segment["from"] = cursor
        if segment["audioFrom"] is not None:
            segment["audioFrom"] += offsets[segment["id"]]
        chapter_id = segment["chapterId"]
        if chapter_id not in indices:
            indices[chapter_id] = len(chapters)
            chapters.append({**chapter_data[chapter_id], "from": cursor})
        segment["chapter"] = indices[chapter_id]
        cursor += segment["durationInFrames"]
    if cursor != manifest["durationInFrames"]:
        raise ValueError("Closing reordering must preserve total duration")
    for cue in result["captions"]:
        owner = next((segment for segment in original if segment["from"] <= cue["from"] < cue["to"] <= segment["from"] + segment["durationInFrames"]), None)
        if owner is None:
            raise ValueError("Caption is not owned by a single timeline segment")
        cue["from"] += offsets[owner["id"]]
        cue["to"] += offsets[owner["id"]]
    result["captions"].sort(key=lambda cue: cue["from"])
    result.update(segments=ordered, chapters=chapters)
    return result
