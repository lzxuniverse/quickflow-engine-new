"""Standalone qf4 voice assets, captions and measured timeline. No composition export."""
import asyncio
import importlib.util
import json
import math
import os
import sys
from pathlib import Path

from captions import assert_no_duplicate_narration_sentences, captions, srt_text, normalize_token, find_phrase_occurrence
from closing_timeline import POLICY, finalize_closing_timeline
from roadmap_timeline import assemble_roadmap
from implementation_timeline import POLICY as IMPLEMENTATION_POLICY, sentence_captions

ROOT = Path(__file__).resolve().parents[1]
if ROOT != Path(r"E:\Media\quickflow-engine-new").resolve() or Path.cwd().resolve() != ROOT:
    raise RuntimeError("Wrong qf4 workspace")

spec = importlib.util.spec_from_file_location("channel_audio", ROOT / "scripts/generate-narration.py")
audio = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audio)

if os.environ.get("SSL_CERT_FILE") and Path(os.environ["SSL_CERT_FILE"]).exists():
    import edge_tts.communicate as _edge_comm
    import edge_tts.voices as _edge_voices

    _edge_voices._SSL_CTX.load_verify_locations(cafile=os.environ["SSL_CERT_FILE"])
    _edge_comm._SSL_CTX.load_verify_locations(cafile=os.environ["SSL_CERT_FILE"])

INPUT_ROOT = ROOT / "docs/qf4/input/qf4-input"
PACKAGE_MANIFEST = json.loads((INPUT_ROOT / "production-manifest.json").read_text(encoding="utf-8"))
audio.ASSETS = ROOT / "public/audio/qf4"
audio.MANIFEST = ROOT / "src/qf4/narration.sources.json"
TIMELINE_PATH = ROOT / "src/qf4/timeline.generated.json"
DISPLAY_MAP_PATH = ROOT / "src/qf4/caption-display.json"
CHAPTER_TITLES = json.loads((ROOT / "src/qf4/chapter-titles.json").read_text(encoding="utf-8"))
OUTRO_CONFIG_PATH = ROOT / "config/outro.json"
END_SCREEN_FRAMES = round(POLICY["youtube"]["defaultSeconds"] * 30)
QUICKFLOW_INTRO_FRAMES = 300  # Exact 10.000s at 30 fps


def load_package_scenes():
    implementation = json.loads((ROOT / "src/qf4/implementation-prompts.json").read_text(encoding="utf-8"))
    variants = implementation.get("variants", [])
    if len(variants) != IMPLEMENTATION_POLICY["variantCount"]:
        raise ValueError("Exactly three distinct language prompts are required")

    chapters = []
    scenes = []
    raw_chapters = [json.loads((INPUT_ROOT / ch_rel).read_text(encoding="utf-8")) for ch_rel in PACKAGE_MANIFEST["chapters"]]
    end_screen_chapters = [ch for ch in raw_chapters if ch["kind"] == "END_SCREEN"]
    content_chapters = [ch for ch in raw_chapters if ch["kind"] != "END_SCREEN"]

    for ch_index, ch in enumerate(content_chapters):
        chapters.append(
            {
                "chapterId": ch["chapterId"],
                "title": CHAPTER_TITLES.get(ch["chapterId"], ch["title"]),
                "kind": ch["kind"],
            }
        )
        for sc in ch["scenes"]:
            scenes.append({**sc, "chapterIndex": ch_index, "chapterId": ch["chapterId"], "chapterKind": ch["kind"]})

    impl_index = len(chapters)
    chapters.append(
        {
            "chapterId": IMPLEMENTATION_POLICY["chapterId"],
            "title": IMPLEMENTATION_POLICY["chapterTitle"],
            "kind": "MAIN",
        }
    )
    for variant in variants:
        scenes.append(
            {
                "sceneId": variant["sceneId"],
                "purpose": f"Build It With AI ({variant['language']})",
                "narrationText": variant["ttsText"],
                "ttsText": variant["ttsText"],
                "onScreenText": [variant["prompt"]],
                "visualAnchors": [],
                "visualMode": "A",
                "preferredComponents": ["ImplementationChapter", "CompletePrompt"],
                "actors": [],
                "motionCues": [],
                "chapterIndex": impl_index,
                "chapterId": IMPLEMENTATION_POLICY["chapterId"],
                "chapterKind": "MAIN",
            }
        )

    for ch in end_screen_chapters:
        ch_index = len(chapters)
        chapters.append(
            {
                "chapterId": ch["chapterId"],
                "title": CHAPTER_TITLES.get(ch["chapterId"], ch["title"]),
                "kind": ch["kind"],
            }
        )
        for sc in ch["scenes"]:
            scenes.append({**sc, "chapterIndex": ch_index, "chapterId": ch["chapterId"], "chapterKind": ch["kind"]})

    return chapters, scenes


def apply_display_spelling(text: str, display_map: dict) -> str:
    for spoken, written in display_map.items():
        text = text.replace(spoken, written)
    return text


def deliver_captions(manifest):
    display = json.loads(DISPLAY_MAP_PATH.read_text(encoding="utf-8"))
    cleaned_cues = [
        {**cue, "text": apply_display_spelling(cue["text"], display)}
        for cue in manifest["captions"]
    ]
    text = srt_text(cleaned_cues, manifest["fps"], manifest["durationInFrames"], display_map=display)
    docs_dir = ROOT / "docs/qf4"
    docs_dir.mkdir(parents=True, exist_ok=True)
    delivery = docs_dir / "qf4.en.srt"
    delivery.write_text(text, encoding="utf-8")
    out_dir = ROOT / "out"
    out_dir.mkdir(parents=True, exist_ok=True)
    out_delivery = out_dir / "qf4-Captions.en.srt"
    out_delivery.write_text(text, encoding="utf-8")
    print(f"Standalone English captions: {delivery} and {out_delivery}", flush=True)


def deliver_activation_events(manifest, sources):
    """Measured actor introductions supplement creative cues; no speech inference."""
    by_id = {source["id"]: source for source in sources}
    patterns = {
        "guest": [("guest",)],
        "host": [("a", "i", "app"), ("app",), ("apps",)],
        "adapter": [("adapter",), ("adapters",)],
        "client": [("client",), ("m", "c", "p", "client")],
        "server": [("server",), ("m", "c", "p", "server")],
        "api": [("a", "p", "i"), ("a", "p", "is")],
        "hotel": [("hotel", "system"), ("booking", "system"), ("hotel",)],
        "apps": [("three", "apps")],
        "services": [("three", "services")],
        "gate": [("permission",), ("permissions",), ("access", "controls")],
    }
    events = []
    for segment in manifest["segments"]:
        source = by_id.get(segment["id"])
        if not source or segment["audioFrom"] is None:
            continue
        words = source["words"]
        tokens = [normalize_token(word["text"]) for word in words]
        for actor, phrases in patterns.items():
            for index, word in enumerate(words):
                if any(tuple(tokens[index:index + len(phrase)]) == phrase for phrase in phrases):
                    events.append(
                        {
                            "chapterId": segment["chapterId"],
                            "frame": segment["audioFrom"] + math.floor(word["startSeconds"] * 30 + 0.5),
                            "ids": [actor],
                        }
                    )
    (ROOT / "src/qf4/activation.generated.json").write_text(
        json.dumps(events, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )


async def main():
    if audio.CONFIG["englishVoice"] != "en-US-GuyNeural":
        raise RuntimeError("qf4 requires the shared en-US-GuyNeural setting; no substitute")
    if not any(v["ShortName"] == "en-US-GuyNeural" for v in await audio.edge_tts.list_voices()):
        raise RuntimeError("en-US-GuyNeural unavailable; no substitute")

    chapters_meta, scenes = load_package_scenes()
    audio.ASSETS.mkdir(parents=True, exist_ok=True)
    cached = json.loads(audio.MANIFEST.read_text(encoding="utf-8")) if audio.MANIFEST.exists() else {"segments": []}

    results_by_id = {}
    ordered_sources = []
    for sc in scenes:
        if sc["chapterKind"] == "END_SCREEN":
            continue
        assert_no_duplicate_narration_sentences(sc.get("narrationText", ""), f"{sc['sceneId']}.narrationText")
        assert_no_duplicate_narration_sentences(sc.get("ttsText", ""), f"{sc['sceneId']}.ttsText")
        source_req = {
            "id": sc["sceneId"],
            "text": sc["ttsText"],
            "startFrame": 0,
            "windowFrames": 3000,
        }
        result = await audio.synthesize(source_req)
        result["asset"] = f"audio/qf4/{sc['sceneId']}.mp3"
        results_by_id[sc["sceneId"]] = result
        ordered_sources.append(result)
        cached["segments"] = ordered_sources + [
            s for s in cached["segments"] if s["id"] not in {r["id"] for r in ordered_sources}
        ]
        audio.MANIFEST.write_text(json.dumps(cached, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    cursor = 0
    segments = []
    all_captions = []

    for sc in scenes:
        sid = sc["sceneId"]
        if sc["chapterKind"] == "END_SCREEN":
            duration = END_SCREEN_FRAMES
            segments.append(
                {
                    "id": sid,
                    "chapter": sc["chapterIndex"],
                    "chapterId": sc["chapterId"],
                    "kind": "END_SCREEN",
                    "from": cursor,
                    "durationInFrames": duration,
                    "audioFrom": None,
                    "audioDurationSeconds": 0.0,
                    "asset": None,
                    "sha256": None,
                    "cues": [
                        {
                            "index": 0,
                            "action": "hold",
                            "source": None,
                            "target": None,
                            "startFrame": 0,
                            "endFrame": duration,
                            "details": sc["motionCues"][0]["details"] if sc["motionCues"] else "Hold 9 seconds.",
                        }
                    ],
                }
            )
            cursor += duration
            continue

        source = results_by_id[sid]
        words = source["words"]
        duration = 12 + math.ceil(source["audioDurationSeconds"] * 30) + 15
        if sc["chapterId"] == IMPLEMENTATION_POLICY["chapterId"]:
            duration = max(
                round(IMPLEMENTATION_POLICY["minimumVariantSeconds"] * 30),
                12 + math.ceil(source["audioDurationSeconds"] * 30) + round(IMPLEMENTATION_POLICY["postNarrationHoldSeconds"] * 30),
            )
        offset = cursor + 12

        measured_cues = []
        for idx, cue in enumerate(sc["motionCues"]):
            tp = cue["triggerPhrase"]
            if tp is None:
                start_f, end_f = 12, duration - 15
            else:
                span = find_phrase_occurrence(words, tp, cue.get("occurrence", 1))
                start_f = 12 + math.floor(span["startSeconds"] * 30 + 0.5)
                end_f = min(duration - 1, 12 + math.ceil(span["endSeconds"] * 30))
            measured_cues.append(
                {
                    "index": idx,
                    "action": cue["action"],
                    "source": cue["source"],
                    "target": cue["target"],
                    "startFrame": start_f,
                    "endFrame": max(start_f + 1, end_f),
                    "details": cue["details"],
                }
            )

        segments.append(
            {
                "id": sid,
                "chapter": sc["chapterIndex"],
                "chapterId": sc["chapterId"],
                "kind": sc["chapterKind"],
                "from": cursor,
                "durationInFrames": duration,
                "audioFrom": offset,
                "audioDurationSeconds": source["audioDurationSeconds"],
                "asset": source["asset"],
                "sha256": source["sha256"],
                "cues": measured_cues,
            }
        )
        if sc["chapterId"] == IMPLEMENTATION_POLICY["chapterId"]:
            variant = next(
                v
                for v in json.loads((ROOT / "src/qf4/implementation-prompts.json").read_text(encoding="utf-8"))["variants"]
                if v["sceneId"] == sid
            )
            all_captions.extend(sentence_captions(source, offset, 30, variant["sentences"]))
        else:
            all_captions.extend(captions(words, offset, sc["ttsText"]))
        cursor += duration

    chapters = [
        {**ch, "from": next(s["from"] for s in segments if s["chapter"] == i)}
        for i, ch in enumerate(chapters_meta)
    ]

    outro = json.loads(OUTRO_CONFIG_PATH.read_text(encoding="utf-8"))
    outro_chapter_idx = len(chapters)
    chapters.append({"chapterId": "thanks-for-watching", "title": outro["title"], "kind": "OUTRO_THANKS", "from": cursor})
    segments.append(
        {
            "id": "thanks-for-watching",
            "chapter": outro_chapter_idx,
            "chapterId": "thanks-for-watching",
            "kind": "OUTRO_THANKS",
            "from": cursor,
            "durationInFrames": outro["durationInFrames"],
            "audioFrom": cursor,
            "audioDurationSeconds": outro["audioDurationSeconds"],
            "asset": outro["asset"],
            "sha256": outro["sha256"],
            "cues": [],
        }
    )
    all_captions.extend(captions(outro["words"], cursor, outro["narration"]))
    cursor += outro["durationInFrames"]

    intro_chapter_idx = len(chapters)
    chapters.append({"chapterId": "quickflowintro", "title": "QuickFlow Intro", "kind": "QUICKFLOW_INTRO", "from": cursor})
    segments.append(
        {
            "id": "quickflowintro",
            "chapter": intro_chapter_idx,
            "chapterId": "quickflowintro",
            "kind": "QUICKFLOW_INTRO",
            "from": cursor,
            "durationInFrames": QUICKFLOW_INTRO_FRAMES,
            "audioFrom": None,
            "audioDurationSeconds": 0.0,
            "asset": None,
            "sha256": None,
            "cues": [],
        }
    )
    cursor += QUICKFLOW_INTRO_FRAMES

    manifest = {
        "id": "qf4",
        "title": PACKAGE_MANIFEST["title"],
        "width": 1920,
        "height": 1080,
        "fps": 30,
        "durationInFrames": cursor,
        "voice": audio.CONFIG["englishVoice"],
        "chapters": chapters,
        "segments": segments,
        "captions": all_captions,
    }
    intro = json.loads((ROOT / "config/intro-narration.json").read_text(encoding="utf-8"))
    intro_segment = next(s for s in manifest["segments"] if s["kind"] == "QUICKFLOW_INTRO")
    intro_segment.update(
        audioFrom=intro_segment["from"] + intro["startFrame"],
        audioDurationSeconds=intro["audioDurationSeconds"],
        asset=intro["asset"],
        sha256=intro["sha256"],
    )
    manifest["captions"].extend(captions(intro["words"], intro_segment["audioFrom"], intro["narration"]))
    manifest = finalize_closing_timeline(manifest)

    roadmap_config = ROOT / "src/qf4/roadmap.json"
    config = json.loads(roadmap_config.read_text(encoding="utf-8"))
    checkpoint = ROOT / "src/qf4/roadmap-narration.generated.json"
    if not checkpoint.exists():
        raise RuntimeError("Prepare roadmap narration first: python scripts/prepare-roadmap.py --episode qf4")
    source = json.loads(checkpoint.read_text(encoding="utf-8"))["segments"][0]
    if source["text"] != config["ttsText"]:
        raise RuntimeError("Roadmap script changed; refresh its narration checkpoint")
    manifest = assemble_roadmap(manifest, config, source)
    cursor = manifest["durationInFrames"]

    TIMELINE_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    deliver_captions(manifest)
    deliver_activation_events(manifest, ordered_sources)
    print(f"qf4 measured timeline: {cursor} frames / 30 = {cursor / 30:.3f}s", flush=True)
    if cursor < 18000:
        raise RuntimeError(f"Substantive script expansion required: final qf4 is below 600 seconds ({cursor / 30:.3f}s)")
    print("Standalone source audio only. Remotion exports: NO", flush=True)


if __name__ == "__main__":
    if "--activation-only" in sys.argv:
        manifest = json.loads(TIMELINE_PATH.read_text(encoding="utf-8"))
        cached_sources = json.loads(audio.MANIFEST.read_text(encoding="utf-8"))["segments"]
        deliver_activation_events(manifest, cached_sources)
    elif "--captions-only" in sys.argv:
        manifest = json.loads(TIMELINE_PATH.read_text(encoding="utf-8"))
        deliver_captions(manifest)
    else:
        asyncio.run(main())
