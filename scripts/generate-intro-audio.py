"""Synthesize a 10.0s Iron-Man suit-up / mechanical armor assembly soundtrack for QuickFlowIntro."""
import array
import math
import random
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "public/audio/engine/intro-ironman.wav"
RATE = 48000
SECONDS = 10.0
SAMPLES = round(RATE * SECONDS)


def clamp(v: float) -> float:
    return max(-1.0, min(1.0, v))


def add_hud_chirp(buf: list[float], t0: float, freq: float, dur_s: float = 0.06, amp: float = 0.14) -> None:
    """Crisp JARVIS/HUD boot telemetry chirp."""
    start = round(t0 * RATE)
    dur = round(dur_s * RATE)
    for i in range(dur):
        idx = start + i
        if idx >= SAMPLES:
            break
        dt = i / RATE
        env = math.sin(math.pi * (i / dur)) ** 0.7
        buf[idx] += (math.sin(2 * math.pi * freq * dt) + 0.3 * math.sin(2 * math.pi * freq * 2 * dt)) * env * amp


def add_servo_slide(buf: list[float], t0: float, dur_s: float, f0: float, f1: float, amp: float = 0.24) -> None:
    """Motorized titanium servo whirr + pneumatic slide."""
    start = round(t0 * RATE)
    dur = round(dur_s * RATE)
    rng = random.Random(round(t0 * 2111))
    smooth = 0.0
    phase = 0.0
    for i in range(dur):
        idx = start + i
        if idx >= SAMPLES:
            break
        p = i / dur
        env = math.sin(math.pi * p) ** 1.15
        freq = f0 + (f1 - f0) * p
        phase += 2 * math.pi * freq / RATE
        noise = rng.uniform(-1, 1)
        smooth = 0.88 * smooth + 0.12 * noise
        # Motor gear whine + hydraulic air hiss
        motor = math.sin(phase) * 0.36 + math.sin(phase * 2.0) * 0.24 + math.sin(phase * 3.0) * 0.14
        hiss = (noise - smooth) * 0.48
        buf[idx] += (motor + hiss) * env * amp


def add_armor_clack(buf: list[float], t0: float, base_hz: float, weight: float = 1.0) -> None:
    """Heavy Iron-Man titanium plate snap/latch with metallic resonance and sub punch."""
    start = round(t0 * RATE)
    dur = round(0.38 * RATE)
    rng = random.Random(round(t0 * 4099))
    for i in range(dur):
        idx = start + i
        if idx >= SAMPLES:
            break
        dt = i / RATE
        # Double-transient mechanical latch ("ka-clack!")
        t1 = rng.uniform(-1, 1) * math.exp(-dt * 210) * 0.65
        t2 = (rng.uniform(-1, 1) * math.exp(-max(0.0, dt - 0.028) * 190) * 0.75) if dt >= 0.028 else 0.0
        # Titanium plate modal ring
        ring = (
            math.sin(2 * math.pi * base_hz * dt) * 0.40
            + math.sin(2 * math.pi * base_hz * 1.414 * dt) * 0.30
            + math.sin(2 * math.pi * base_hz * 2.236 * dt) * 0.20
            + math.sin(2 * math.pi * base_hz * 3.16 * dt) * 0.12
        ) * math.exp(-dt * 22)
        punch = math.sin(2 * math.pi * (140 * math.exp(-dt * 24) + 46) * dt) * math.exp(-dt * 18) * 0.70
        buf[idx] += (t1 + t2 + ring + punch) * 0.45 * weight


def add_repulsor_charge(buf: list[float], t0: float, dur_s: float, f0: float, f1: float, amp: float = 0.28) -> None:
    """Signature Iron-Man Arc Reactor / Repulsor turbine power-up whine."""
    start = round(t0 * RATE)
    dur = round(dur_s * RATE)
    phase = 0.0
    for i in range(dur):
        idx = start + i
        if idx >= SAMPLES:
            break
        p = i / dur
        env = math.sin(math.pi * p) ** 0.9
        freq = f0 + (f1 - f0) * (p ** 1.7)
        phase += 2 * math.pi * freq / RATE
        tone = math.sin(phase) * 0.45 + math.sin(phase * 1.5) * 0.25 + math.sin(phase * 2.0) * 0.15
        buf[idx] += tone * env * amp


def main() -> None:
    buf = [0.0] * SAMPLES

    # 1. Arc Reactor sub-bass bed + post-lock heroic reactor hum
    for i in range(SAMPLES):
        t = i / RATE
        swell = min(1.0, t / 0.5) * min(1.0, (SECONDS - t) / 1.2)
        sub = (math.sin(2 * math.pi * 55 * t) * 0.6 + math.sin(2 * math.pi * 110 * t) * 0.25) * 0.15 * swell

        pad_env = 0.0
        if t >= 6.15:
            pad_env = min(1.0, (t - 6.15) / 0.35) * min(1.0, (SECONDS - t) / 1.3)
        pad = (
            math.sin(2 * math.pi * 110 * t) * 0.28
            + math.sin(2 * math.pi * 164.81 * t) * 0.24
            + math.sin(2 * math.pi * 220 * t) * 0.24
            + math.sin(2 * math.pi * 277.18 * t) * 0.16
        ) * 0.22 * pad_env
        buf[i] += sub + pad

    # 2. 0.0s - 2.0s: HUD boot chirps + circuit servo draw + reactor power-up
    add_hud_chirp(buf, 0.10, 1480, 0.05, 0.13)
    add_hud_chirp(buf, 0.18, 1960, 0.06, 0.14)
    add_servo_slide(buf, 0.22, 0.95, 240, 520, 0.20)
    add_servo_slide(buf, 0.78, 0.95, 310, 680, 0.20)
    add_repulsor_charge(buf, 1.05, 1.05, 220, 760, 0.18)

    # 3. 2.2s - 6.1s: Rapid mechanical suit-up servo slides + titanium plate latches
    add_servo_slide(buf, 2.20, 0.45, 280, 620, 0.22)
    add_armor_clack(buf, 2.65, 740, 0.85)
    add_servo_slide(buf, 2.95, 0.42, 340, 760, 0.24)
    add_armor_clack(buf, 3.38, 860, 0.92)
    add_servo_slide(buf, 3.70, 0.48, 380, 880, 0.25)
    add_armor_clack(buf, 4.18, 980, 0.95)
    add_servo_slide(buf, 4.55, 0.55, 420, 1040, 0.26)
    add_armor_clack(buf, 5.10, 1120, 1.00)
    add_servo_slide(buf, 5.35, 0.78, 480, 1350, 0.28)

    # 4. 6.18s: Heavy Chest-Plate / Core Lock-In Slam + Repulsor Surge!
    add_armor_clack(buf, 6.16, 460, 1.45)
    add_repulsor_charge(buf, 6.18, 1.15, 360, 1880, 0.22)

    # 5. 6.3s - 7.2s: Visor HUD text lock-in clicks
    add_armor_clack(buf, 6.45, 1320, 0.70)
    add_hud_chirp(buf, 6.80, 1760, 0.07, 0.14)
    add_armor_clack(buf, 6.95, 1480, 0.65)

    peak = max(abs(v) for v in buf) or 1.0
    pcm = array.array("h", (round(clamp(v / peak * 0.88) * 32767) for v in buf))
    TARGET.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(TARGET), "wb") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(RATE)
        f.writeframes(pcm.tobytes())
    print(f"Generated {TARGET.relative_to(ROOT)}: {SECONDS:.1f}s ({round(SECONDS * 30)} frames @ 30fps)")


if __name__ == "__main__":
    main()
