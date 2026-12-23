"""Unit tests for shared YouTube multilingual subtitle metadata helpers."""
import json
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import captions


class YouTubeTranslationsTest(unittest.TestCase):
    def test_pairs_all_configured_languages_with_srt_title_and_description(self):
        config = json.loads((pathlib.Path(__file__).resolve().parents[1] / "config" / "captions.json").read_text(encoding="utf-8"))
        languages = config["deliveryLanguages"]
        sample = {
            lang: {"title": f"Title ({lang})", "description": f"Description ({lang})"}
            for lang in languages
        }
        entries = captions.format_subtitle_upload_entries("qf99", languages, sample)
        self.assertEqual([e["language"] for e in entries], languages)
        self.assertEqual(entries[0]["srt"], "docs/qf99/qf99.en.srt")

    def test_rejects_angle_brackets_missing_languages_and_oversized_copy(self):
        with self.assertRaises(ValueError):
            captions.validate_youtube_translations({"en": {"title": "OK", "description": "OK"}}, ["en", "vi"])
        with self.assertRaises(ValueError):
            captions.validate_youtube_translations({"en": {"title": "OK", "description": "check_in < check_out"}}, ["en"])
        with self.assertRaises(ValueError):
            captions.validate_youtube_translations({"en": {"title": "x" * 101, "description": "OK"}}, ["en"])
        with self.assertRaises(ValueError):
            captions.validate_youtube_translations({"en": {"title": "OK", "description": "x" * 5001}}, ["en"])


if __name__ == "__main__":
    unittest.main()
