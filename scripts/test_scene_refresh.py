import copy
import json
import tempfile
import unittest
from pathlib import Path
from captions import srt_text, find_phrase_occurrence
from example_config import BOOKING_EXAMPLE, booking_room_label, booking_room_spoken
from scene_refresh import refresh_timeline, refresh_caption_delivery, validate_word_topology, validate_revision_text
from roadmap_delivery import write_caption_delivery


def fixture():
    old_text, new_text = 'Room four oh two is free.', 'Room one oh one is free.'
    def source(text, step):
        return dict(id='scene', text=text, words=[dict(text=t, startSeconds=i*step, endSeconds=i*step+.3) for i, t in enumerate(text.split())],
                    audioDurationSeconds=round(step*6, 3), asset='audio/scene.mp3', sha256=text)
    before, after = source(old_text, .4), source(new_text, .8)
    original = dict(id='scene', chapterId='one', kind='MAIN', durationInFrames=120, audioFrom=12, audioDurationSeconds=2.4, asset='audio/scene.mp3', sha256=old_text,
                    cues=[dict(index=0, startFrame=12, endFrame=21, details='Old')], **{'from': 0})
    second = dict(id='other', chapterId='two', kind='MAIN', durationInFrames=120, audioFrom=132, cues=[], **{'from': 120})
    raw = [dict(text='Room four oh two', to=57, **{'from':12}), dict(text='is free.', to=81, **{'from':60}), dict(text='Unchanged.', to=150, **{'from':132})]
    old = dict(fps=30, durationInFrames=240, segments=[original, second], chapters=[dict(chapterId='one', **{'from':0}), dict(chapterId='two', **{'from':120})],
               navigation=[dict(id='one', to=120, **{'from':0}), dict(id='two', to=240, **{'from':120})], roadmap=dict(durationInFrames=120, **{'from':120}), captions=raw)
    creative = {'scene': {'motionCues': [dict(triggerPhrase='Room', details='New')]}}
    return old, before, after, creative


class SceneRefreshTests(unittest.TestCase):
    def test_shared_measured_phrase_lookup_and_default_refresh(self):
        words = [dict(text=text, startSeconds=index*.5, endSeconds=index*.5+.3)
                 for index, text in enumerate(['Check', 'status.', 'Check', 'STATUS!'])]
        self.assertEqual(find_phrase_occurrence(words, 'check status', 2),
                         dict(startSeconds=1.0, endSeconds=1.8))
        with self.assertRaisesRegex(RuntimeError, 'occ=3'):
            find_phrase_occurrence(words, 'check status', 3)
        old, before, after, creative = fixture()
        refreshed = refresh_timeline(old, {'scene':before}, {'scene':after}, creative, {'scene'})
        self.assertEqual(refreshed['segments'][0]['cues'][0]['startFrame'], 12)
        self.assertEqual(refreshed['segments'][0]['cues'][0]['endFrame'], 21)

    def assemble(self, old, before, after, creative):
        return refresh_timeline(old, {'scene':before}, {'scene':after}, creative, {'scene'}, lambda words, phrase, occurrence: words[0])

    def test_canonical_config_is_shared_and_string_typed(self):
        self.assertEqual(BOOKING_EXAMPLE['number'], '101')
        self.assertEqual(booking_room_label(), 'Room 101')
        self.assertEqual(booking_room_spoken(), 'Room one oh one')
        validate_revision_text('Room four oh two', 'Room one oh one', {'four oh two':'one oh one'})
        with self.assertRaisesRegex(ValueError, 'Undeclared'):
            validate_revision_text('Room four oh two is free', 'Room one oh one is booked', {'four oh two':'one oh one'})

    def test_measured_refresh_extends_only_needed_window_and_shifts_dependents(self):
        old, before, after, creative = fixture()
        snapshot = copy.deepcopy(old)
        new = self.assemble(old, before, after, creative)
        self.assertEqual(old, snapshot)
        self.assertEqual(new['segments'][0]['durationInFrames'], 171)
        self.assertEqual(new['segments'][1], {**old['segments'][1], 'from':171, 'audioFrom':183})
        self.assertEqual(new['navigation'][0]['to'], 171)
        self.assertEqual(new['navigation'][1]['to'], 291)
        self.assertEqual(new['roadmap']['from'], 171)
        self.assertEqual(new['roadmap']['durationInFrames'], 120)
        self.assertEqual(new['captions'][0]['text'], 'Room one oh one')
        self.assertEqual(new['captions'][2]['from'], 183)
        short = self.assemble(old, before, before, creative)
        self.assertEqual(short['segments'][0]['durationInFrames'], 120, 'shorter speech does not shrink accepted scenes')

    def test_translations_follow_word_spans_and_keep_authored_groups(self):
        old, before, after, creative = fixture()
        new = self.assemble(old, before, after, creative)
        en = srt_text(old['captions'], 30, 240)
        # Explicit original groups are not reassigned just because the new speech is slower.
        vi = en.replace('Room four oh two', 'Phòng 402').replace('is free.', 'còn trống.').replace('Unchanged.', 'Giữ nguyên.')
        delivery = refresh_caption_delivery(old, new, {'scene':before}, {'scene':after}, {'scene'}, {'en':en, 'vi':vi}, {'one oh one':'101'}, {'402':'101'})
        self.assertIn('Room 101', delivery['en'])
        self.assertIn('Phòng 101', delivery['vi'])
        self.assertEqual([b.splitlines()[:2] for b in delivery['en'].strip().split('\n\n')], [b.splitlines()[:2] for b in delivery['vi'].strip().split('\n\n')])
        self.assertEqual(len(delivery['en'].strip().split('\n\n')), len(en.strip().split('\n\n')))
        with self.assertRaisesRegex(ValueError, 'semantic boundary'):
            refresh_caption_delivery(old, new, {'scene':before}, {'scene':after}, {'scene'}, {'en':en.replace('Room', 'Unrelated'), 'vi':vi}, {}, {})
        invalid = copy.deepcopy(after)
        invalid['text'] += ' Extra.'
        invalid['words'].append(dict(text='Extra.', startSeconds=5, endSeconds=5.3))
        with self.assertRaisesRegex(ValueError, 'word count'):
            validate_word_topology(before, invalid)

    def test_delivery_rejects_mismatched_language_before_writing(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root/'config').mkdir()
            (root/'config/captions.json').write_text(json.dumps(dict(deliveryLanguages=['en','vi'])))
            en = srt_text([dict(text='Room 101', to=60, **{'from':0})], 30, 120)
            with self.assertRaisesRegex(ValueError, 'structure/timing'):
                write_caption_delivery(root, 'qf9', {}, dict(fps=30, durationInFrames=120), {'en':en,'vi':en.replace('00:00:02,000','00:00:03,000')})
            self.assertFalse((root/'docs/qf9').exists())
