"""The same editorial example values consumed by TypeScript. No episode state."""
import json
from pathlib import Path

BOOKING_EXAMPLE = json.loads((Path(__file__).resolve().parents[1] / 'config/examples.json').read_text(encoding='utf-8'))['hotelRoom']


def booking_room_label():
    return f"Room {BOOKING_EXAMPLE['number']}"


def booking_room_spoken():
    return f"Room {BOOKING_EXAMPLE['spokenNumber']}"
