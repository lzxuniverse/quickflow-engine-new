"""Opt-in legacy fixture shared with TypeScript; current INPUT owns new-video content."""
import json
from pathlib import Path

BOOKING_EXAMPLE = json.loads((Path(__file__).resolve().parents[1] / 'config/examples.json').read_text(encoding='utf-8'))['hotelRoom']


def booking_room_label():
    return f"Room {BOOKING_EXAMPLE['number']}"


def booking_room_spoken():
    return f"Room {BOOKING_EXAMPLE['spokenNumber']}"
