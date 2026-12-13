"""Generate standalone Edge TTS assets only. Never invokes Remotion or exports a composition."""
import asyncio
import hashlib
import json
import math
from pathlib import Path
import re
import subprocess

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
AUTHORIZED_ROOT = Path(r"E:\Media\quickflow-engine-new").resolve()
if ROOT != AUTHORIZED_ROOT or Path.cwd().resolve() != AUTHORIZED_ROOT:
    raise RuntimeError(f"Wrong project root: {ROOT}; expected {AUTHORIZED_ROOT}")

CONFIG = json.loads((ROOT / "config/audio.json").read_text(encoding="utf-8"))
SCRIPT = json.loads((ROOT / "src/pilot/narration.script.json").read_text(encoding="utf-8"))
ASSETS = ROOT / "public/audio/pilot"
MANIFEST = ROOT / "src/pilot/narration.generated.json"

def probe(path):
    result = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", str(path)], check=True, capture_output=True, text=True)
    return float(json.loads(result.stdout)["format"]["duration"])

def phrase(words, text):
    normalize = lambda s: re.sub(r"[^a-z0-9']", "", s.lower().replace("’", "'"))
    wanted = [normalize(w) for w in text.split()]
    tokens = [normalize(w["text"]) for w in words]
    for i in range(len(tokens) - len(wanted) + 1):
        if tokens[i:i+len(wanted)] == wanted:
            return {"startSeconds": words[i]["startSeconds"], "endSeconds": words[i+len(wanted)-1]["endSeconds"]}
    raise RuntimeError(f"Spoken cue not found in Edge word metadata: {text}")

async def synthesize(segment):
    voice = CONFIG["englishVoice"]
    target = ASSETS / f"{segment['id']}.mp3"
    partial = target.with_suffix(".mp3.part")
    limit = segment["windowFrames"] / SCRIPT["fps"] - 0.2
    if MANIFEST.exists() and target.exists():
        previous = json.loads(MANIFEST.read_text(encoding="utf-8"))
        cached = next((s for s in previous["segments"] if s["id"] == segment["id"]), None)
        settings_match = cached and cached.get("inputSettings", {**CONFIG, "rate": cached["rate"]}) == CONFIG
        if settings_match and all(cached.get(k) == segment[k] for k in ("text", "startFrame", "windowFrames")) and cached["voice"] == voice and cached["sha256"] == hashlib.sha256(target.read_bytes()).hexdigest() and probe(target) <= limit:
            print(f"{segment['id']}: reusing verified {voice} standalone asset", flush=True)
            return {**cached, "inputSettings": CONFIG}
    rate = int(CONFIG["rate"].replace("%", ""))
    for attempt in range(4):
        words = []
        communicate = edge_tts.Communicate(segment["text"], voice, rate=f"{rate:+d}%", volume=CONFIG["volume"], pitch=CONFIG["pitch"], boundary="WordBoundary")
        with partial.open("wb") as audio:
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    audio.write(chunk["data"])
                elif chunk["type"] == "WordBoundary":
                    start = chunk["offset"] / 10_000_000
                    words.append({"text": chunk["text"], "startSeconds": start, "endSeconds": start + chunk["duration"] / 10_000_000})
        duration = probe(partial)
        if duration <= limit:
            partial.replace(target)
            subprocess.run(["ffmpeg", "-v", "error", "-i", str(target), "-f", "null", "-"], check=True, capture_output=True)
            result = {**segment, "asset": f"audio/pilot/{target.name}", "voice": voice, "rate": f"{rate:+d}%", "inputSettings": CONFIG, "audioDurationSeconds": duration, "sha256": hashlib.sha256(target.read_bytes()).hexdigest(), "words": words}
            print(f"{segment['id']}: {voice}, {rate:+d}%, {duration:.3f}s / {limit + 0.2:.1f}s scene", flush=True)
            return result
        rate = math.ceil((1 + rate / 100) * duration / limit * 100 - 100) + 2
        print(f"{segment['id']}: fitting {duration:.3f}s to window; retry at {rate:+d}%", flush=True)
    raise RuntimeError(f"Cannot fit {segment['id']} in its scene; selected voice remains {voice}")

async def main():
    voice = CONFIG["englishVoice"]
    voices = await edge_tts.list_voices()
    if not any(v["ShortName"] == voice for v in voices):
        raise RuntimeError(f"Required voice unavailable: {voice}. No substitute selected.")
    ASSETS.mkdir(parents=True, exist_ok=True)
    segments = []
    for segment in SCRIPT["segments"]:
        segments.append(await synthesize(segment))
    fps = SCRIPT["fps"]
    sig, out = segments[2], segments[3]
    match, mismatch = phrase(sig["words"], "A matches"), phrase(sig["words"], "B doesn't")
    movement, arrival, reject = phrase(out["words"], "moves on"), phrase(out["words"], "booking validation"), phrase(out["words"], "B stops here")
    to_frame = lambda seconds: math.floor(seconds * fps + 0.5)
    cues = {
        "context": {"send": to_frame(phrase(segments[0]["words"], "sends")["startSeconds"])},
        "routes": {"startA": to_frame(phrase(segments[1]["words"], "Two")["startSeconds"]), "startB": to_frame(phrase(segments[1]["words"], "different sources")["startSeconds"]), "arrivalA": to_frame(phrase(segments[1]["words"], "reach")["startSeconds"]), "arrivalB": to_frame(phrase(segments[1]["words"], "entry point")["endSeconds"])},
        "signature": {"compareStart": to_frame(phrase(sig["words"], "It compares")["startSeconds"]), "match": to_frame(phrase(sig["words"], "matches")["startSeconds"]), "mismatch": to_frame(phrase(sig["words"], "doesn't")["startSeconds"]), "processEnd": to_frame(mismatch["endSeconds"]), "settled": min(sig["windowFrames"]-1, to_frame(mismatch["endSeconds"])+12)},
        "outcomes": {"move": to_frame(movement["startSeconds"]), "arrival": to_frame(arrival["endSeconds"]), "reject": to_frame(phrase(out["words"], "stops")["startSeconds"])}
    }
    if not 24 <= cues["outcomes"]["move"] < cues["outcomes"]["arrival"] < cues["outcomes"]["reject"] < 450:
        raise RuntimeError(f"Unexpected spoken cue ordering: {cues['outcomes']}")
    data = {"compositionId": SCRIPT["compositionId"], "voice": voice, "fps": fps, "captions": False, "segments": segments, "cues": cues}
    MANIFEST.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print("Spoken local-frame cues:", json.dumps(cues), flush=True)
    print("Standalone narration assets complete. Remotion composition export executed: NO", flush=True)

if __name__ == "__main__":
    asyncio.run(main())
