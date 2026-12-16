"""Synthesize a 10.0s Iron-Man suit-up / mechanical armor assembly soundtrack synced to QuickFlowIntro."""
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
    """Motorized titanium servo whirr + pneumatic slide + subtle electric crackle."""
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
        env = math.sin(math.pi * p) ** 1.1
        freq = f0 + (f1 - f0) * (p ** 1.3)
        phase += 2 * math.pi * freq / RATE
        noise = rng.uniform(-1, 1)
        smooth = 0.87 * smooth + 0.13 * noise
        motor = math.sin(phase) * 0.36 + math.sin(phase * 2.0) * 0.24 + math.sin(phase * 3.0) * 0.14
        hiss = (noise - smooth) * 0.50
        buf[idx] += (motor + hiss) * env * amp


def add_armor_clack(buf: list[float], t0: float, base_hz: float, weight: float = 1.0) -> None:
    """Heavy Iron-Man titanium plate snap/latch with metallic resonance and sub punch."""
    start = round(t0 * RATE)
    dur = round(0.45 * RATE)
    rng = random.Random(round(t0 * 4099))
    for i in range(dur):
        idx = start + i
        if idx >= SAMPLES:
            break
        dt = i / RATE
        t1 = rng.uniform(-1, 1) * math.exp(-dt * 210) * 0.65
        t2 = (rng.uniform(-1, 1) * math.exp(-max(0.0, dt - 0.026) * 190) * 0.78) if dt >= 0.026 else 0.0
        ring = (
            math.sin(2 * math.pi * base_hz * dt) * 0.40
            + math.sin(2 * math.pi * base_hz * 1.414 * dt) * 0.30
            + math.sin(2 * math.pi * base_hz * 2.236 * dt) * 0.20
            + math.sin(2 * math.pi * base_hz * 3.16 * dt) * 0.12
        ) * math.exp(-dt * 20)
        punch = math.sin(2 * math.pi * (145 * math.exp(-dt * 22) + 44) * dt) * math.exp(-dt * 16) * 0.78
        buf[idx] += (t1 + t2 + ring + punch) * 0.46 * weight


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

    # 1. Arc Reactor sub-bass bed + post-lock heroic reactor sustain (synced to 5.16s lock-in)
    for i in range(SAMPLES):
        t = i / RATE
        swell = min(1.0, t / 0.5) * min(1.0, (SECONDS - t) / 1.2)
        sub = (math.sin(2 * math.pi * 55 * t) * 0.6 + math.sin(2 * math.pi * 110 * t) * 0.25) * 0.15 * swell

        pad_env = 0.0
        if t >= 5.15:
            pad_env = min(1.0, (t - 5.15) / 0.35) * min(1.0, (SECONDS - t) / 1.5)
        pad = (
            math.sin(2 * math.pi * 110 * t) * 0.28
            + math.sin(2 * math.pi * 164.81 * t) * 0.24
            + math.sin(2 * math.pi * 220 * t) * 0.24
            + math.sin(2 * math.pi * 277.18 * t) * 0.16
        ) * 0.22 * pad_env
        buf[i] += sub + pad

    # 2. 0.0s - 1.8s: HUD boot chirps + outward circuit servo draw + reactor ignition
    add_hud_chirp(buf, 0.08, 1480, 0.05, 0.13)
    add_hud_chirp(buf, 0.16, 1960, 0.06, 0.14)
    add_servo_slide(buf, 0.20, 0.85, 240, 520, 0.20)
    add_servo_slide(buf, 0.72, 0.85, 310, 680, 0.20)
    add_repulsor_charge(buf, 1.00, 0.90, 220, 780, 0.19)

    # 3. 1.83s - 5.16s: Continuous 3-shard fly-in, spin & convergence servo sweeps + ratchet clacks
    add_servo_slide(buf, 1.83, 1.10, 260, 740, 0.24)   # Left shard launch
    add_servo_slide(buf, 2.00, 1.10, 310, 860, 0.24)   # Right shard launch
    add_servo_slide(buf, 2.17, 1.15, 360, 980, 0.25)   # Center shard launch
    add_armor_clack(buf, 3.25, 820, 0.75)              # Mid-flight gyro lock
    add_armor_clack(buf, 3.95, 960, 0.82)              # Pre-lock ratchet
    add_servo_slide(buf, 4.15, 1.02, 460, 1420, 0.30)  # Final high-speed convergence pull

    # 4. 5.16s (frame 155): Heavy Iron-Man Chest-Plate Lock-In Slam + Repulsor Surge!
    add_armor_clack(buf, 5.16, 420, 1.55)
    add_repulsor_charge(buf, 5.18, 1.25, 360, 1960, 0.24)

    # 5. 5.27s & 5.67s: Crisp HUD visor lock clicks for LZX - QUICKFLOW + slogan
    add_armor_clack(buf, 5.30, 1320, 0.72)
    add_hud_chirp(buf, 5.65, 1760, 0.07, 0.14)
    add_armor_clack(buf, 5.75, 1480, 0.68)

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
