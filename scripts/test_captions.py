"""Unit tests for shared YouTube multilingual subtitle metadata helpers."""
import json
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import captions


class YouTubeTranslationsTest(unittest.TestCase):
    def test_display_spelling_resolves_acronym_split_across_joined_cues(self):
        cues = [
            {"from": 0, "to": 30, "text": "The adapter executes the A P"},
            {"from": 30, "to": 40, "text": "I request."},
        ]
        result = captions.srt_text(cues, 30, 60, display_map={"A P I": "API"})
        self.assertIn("The adapter executes the API request.", result)
        self.assertIn("00:00:00,000 --> 00:00:01,333", result)
        self.assertNotIn("A P I", result)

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

    def test_detects_duplicate_consecutive_narration_sentences(self):
        dup = "Here we focus on tools; M C P also supports resources and prompts. Here we focus on tools; MCP also supports resources and prompts."
        self.assertEqual(len(captions.find_duplicate_narration_sentences(dup)), 1)
        with self.assertRaises(ValueError):
            captions.assert_no_duplicate_narration_sentences(dup, "CH03-S01")
        clean = "Here we focus on tools; MCP also supports resources and prompts. Next sentence."
        captions.assert_no_duplicate_narration_sentences(clean, "CH03-S01")

    def test_rejects_duplicate_srt_cues_and_validates_all_episode_audio_and_srts(self):
        bad_srt = "1\n00:00:00,000 --> 00:00:01,000\nSame line.\n\n2\n00:00:01,000 --> 00:00:02,000\nSame line.\n"
        with self.assertRaises(ValueError):
            captions.assert_no_duplicate_srt_cues(bad_srt, "bad.srt")
        root = pathlib.Path(__file__).resolve().parents[1]
        for ep_dir in sorted((root / "docs").glob("qf*")):
            if not ep_dir.is_dir():
                continue
            ep = ep_dir.name
            narration_path = root / "src" / ep / "narration.sources.json"
            if narration_path.exists():
                sources = json.loads(narration_path.read_text(encoding="utf-8"))
                for seg in sources.get("segments", []):
                    captions.assert_no_duplicate_narration_sentences(seg.get("text", ""), f"{ep}/{seg.get('id')}")
            srts = sorted(ep_dir.glob(f"{ep}.*.srt"))
            if srts:
                en_srt = ep_dir / f"{ep}.en.srt"
                en_content = en_srt.read_text(encoding="utf-8") if en_srt.exists() else None
                counts = set()
                for srt in srts:
                    ref = en_content if en_content and srt != en_srt else None
                    counts.add(captions.assert_no_duplicate_srt_cues(srt.read_text(encoding="utf-8"), srt.name, ref))
                self.assertEqual(len(counts), 1, f"All {ep} SRTs must share exact cue count, got {counts}")


if __name__ == "__main__":
    unittest.main()
