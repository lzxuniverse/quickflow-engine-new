"""Standalone qf2 voice assets, captions and measured timeline. No composition export."""
import asyncio
import importlib.util
import json
import math
import sys
import hashlib
from captions import captions, srt_text
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
if ROOT != Path(r"E:\Media\quickflow-engine-new").resolve() or Path.cwd().resolve() != ROOT:
    raise RuntimeError("Wrong qf2 workspace")
spec = importlib.util.spec_from_file_location("channel_audio", ROOT / "scripts/generate-narration.py")
audio = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audio)
script = json.loads((ROOT / "src/qf2/script.json").read_text(encoding="utf-8"))
audio.ASSETS = ROOT / "public/audio/qf2"
audio.MANIFEST = ROOT / "src/qf2/narration.sources.json"


def measured_words(source):
    """Preserve validated acoustic timing across caption/pipeline reruns."""
    path = ROOT / "src/qf2/audio.alignment.json"
    if not path.exists():
        return source["words"]
    data = json.loads(path.read_text(encoding="utf-8"))
    aligned = next((s for s in data["segments"] if s["id"] == source["id"]), None)
    if aligned is None or aligned["sha256"] != source["sha256"]:
        raise RuntimeError("Audio changed; revalidate acoustic alignment before replacing measured cues")
    if [w["text"] for w in aligned["words"]] != [w["text"] for w in source["words"]]:
        raise RuntimeError("Acoustic alignment text is stale")
    return aligned["words"]


def deliver_captions(manifest):
    delivery = ROOT / "docs/qf2/qf2.en.srt"
    text = srt_text(manifest["captions"], manifest["fps"], manifest["durationInFrames"])
    # Display spelling is separate from TTS pronunciation input and measured cues.
    display = json.loads((ROOT / "src/qf2/caption-display.json").read_text(encoding="utf-8"))
    for spoken, written in display.items():
        text = text.replace(spoken, written)
    delivery.write_text(text, encoding="utf-8")
    print(f"Standalone English captions: {delivery}", flush=True)

def captions_only():
    manifest = json.loads((ROOT / "src/qf2/timeline.generated.json").read_text(encoding="utf-8"))
    sources = json.loads(audio.MANIFEST.read_text(encoding="utf-8"))
    cues = []
    for content, timing in zip(script["segments"], manifest["segments"]):
        source = next(s for s in sources["segments"] if s["id"] == content["id"])
        if source["text"] != content["narration"] or timing["id"] != content["id"]:
            raise RuntimeError("Final narration/script mismatch; do not generate stale subtitles")
        if hashlib.sha256((ROOT / "public" / timing["asset"]).read_bytes()).hexdigest() != timing["sha256"]:
            raise RuntimeError("Final narration asset changed; remeasure before generating subtitles")
        cues.extend(captions(measured_words(source), timing["audioFrom"], content["narration"]))
    if cues != manifest["captions"]:
        raise RuntimeError("Final timing metadata changed; inspect before replacing captions")
    deliver_captions(manifest)

async def main():
    if audio.CONFIG["englishVoice"] != "en-US-GuyNeural":
        raise RuntimeError("qf2 requires the shared en-US-GuyNeural setting; no substitute")
    if not any(v["ShortName"] == "en-US-GuyNeural" for v in await audio.edge_tts.list_voices()):
        raise RuntimeError("en-US-GuyNeural unavailable; no substitute")
    audio.ASSETS.mkdir(parents=True, exist_ok=True)
    cached = json.loads(audio.MANIFEST.read_text(encoding="utf-8")) if audio.MANIFEST.exists() else {"segments": []}
    results = []
    for segment in script["segments"]:
        # A generous synthesis ceiling avoids accelerating narration to fill a guessed window.
        source = {"id":segment["id"], "text":segment["narration"], "startFrame":0, "windowFrames":3000}
        result = await audio.synthesize(source)
        result["asset"] = f"audio/qf2/{segment['id']}.mp3"
        results.append(result)
        cached["segments"] = results + [s for s in cached["segments"] if s["id"] not in {r["id"] for r in results}]
        audio.MANIFEST.write_text(json.dumps(cached, indent=2, ensure_ascii=False)+"\n", encoding="utf-8")
    cursor, segments, all_captions = 0, [], []
    for content, source in zip(script["segments"], results):
        duration = 12 + math.ceil(source["audioDurationSeconds"]*30) + 15
        offset = cursor + 12
        words = measured_words(source)
        cues = {c["name"]:12 + math.floor(audio.phrase(words, c["phrase"])["startSeconds"]*30+0.5) for c in content["cues"]}
        segments.append({"id":content["id"],"chapter":content["chapter"],"from":cursor,"durationInFrames":duration,"audioFrom":offset,"audioDurationSeconds":source["audioDurationSeconds"],"asset":source["asset"],"sha256":source["sha256"],"cues":cues})
        all_captions.extend(captions(words,offset,content["narration"]))
        cursor += duration
    chapters = [{**chapter,"from":next(s["from"] for s in segments if s["chapter"]==i)} for i, chapter in enumerate(script["chapters"])]
    manifest={"id":"qf2","width":1920,"height":1080,"fps":30,"durationInFrames":cursor,"voice":audio.CONFIG["englishVoice"],"chapters":chapters,"segments":segments,"captions":all_captions}
    (ROOT/"src/qf2/timeline.generated.json").write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    deliver_captions(manifest)
    print(f"qf2 measured timeline: {cursor} frames / 30 = {cursor/30:.3f}s", flush=True)
    if cursor < 18000:
        raise RuntimeError("Substantive script expansion required: final qf2 is below 600 seconds")
    print("Standalone source audio only. Remotion exports: NO", flush=True)

if __name__ == "__main__":
    if "--captions-only" in sys.argv:
        captions_only()
    else:
        asyncio.run(main())
