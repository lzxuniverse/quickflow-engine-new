"""Generate the shared ~10s engine outro voiceover asset using the fixed Edge TTS voice."""
import asyncio
import hashlib
import json
import subprocess
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
CONFIG = json.loads((ROOT / "config/audio.json").read_text(encoding="utf-8"))
TARGET = ROOT / "public/audio/engine/outro-thanks.mp3"
META = ROOT / "config/outro.json"
FPS = 30
TARGET_FRAMES = 300  # 10 seconds at 30 fps
TEXT = (
    "Thanks for watching. If this helped you understand the flow, "
    "please like, subscribe, and share it with your team. "
    "See you in the next QuickFlow."
)


def probe(path: Path) -> float:
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", str(path)],
        check=True,
        capture_output=True,
        text=True,
    )
    return float(json.loads(result.stdout)["format"]["duration"])


async def main() -> None:
    TARGET.parent.mkdir(parents=True, exist_ok=True)
    partial = TARGET.with_suffix(".mp3.part")
    voice = CONFIG["englishVoice"]
    words = []
    communicate = edge_tts.Communicate(
        TEXT,
        voice,
        rate=CONFIG["rate"],
        volume=CONFIG["volume"],
        pitch=CONFIG["pitch"],
        boundary="WordBoundary",
    )
    with partial.open("wb") as audio:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start = chunk["offset"] / 10_000_000
                words.append(
                    {
                        "text": chunk["text"],
                        "startSeconds": round(start, 3),
                        "endSeconds": round(start + chunk["duration"] / 10_000_000, 3),
                    }
                )
    partial.replace(TARGET)
    duration = probe(TARGET)
    duration_in_frames = max(TARGET_FRAMES, round((duration + 0.5) * FPS))
    payload = {
        "id": "outro-thanks",
        "title": "Thanks for Watching",
        "asset": "audio/engine/outro-thanks.mp3",
        "voice": voice,
        "fps": FPS,
        "audioDurationSeconds": round(duration, 3),
        "durationInFrames": duration_in_frames,
        "narration": TEXT,
        "sha256": hashlib.sha256(TARGET.read_bytes()).hexdigest(),
        "words": words,
    }
    META.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(f"Generated {TARGET.relative_to(ROOT)}: {duration:.2f}s ({duration_in_frames} frames @ {FPS}fps)")


if __name__ == "__main__":
    asyncio.run(main())
