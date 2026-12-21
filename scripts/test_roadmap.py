import copy
import math
import unittest
from unittest.mock import patch
from roadmap_timeline import assemble_roadmap, roadmap_emphasis_frames, POST_AUDIO_HOLD_SECONDS
from roadmap_delivery import publication_chapters


def fixture(count=6):
    chapters = [dict(chapterId='hook', title='Question', kind='PROLOGUE', **{'from': 0})]
    chapters += [dict(chapterId=f'c{i}', title=f'Topic {i}', kind='MAIN', **{'from': (i+1)*300}) for i in range(count)]
    chapters += [dict(chapterId='close', title='Branding', kind='QUICKFLOW_INTRO', **{'from': (count+1)*300})]
    segments = [dict(id=c['chapterId'], chapter=i, chapterId=c['chapterId'], kind=c['kind'],
                     durationInFrames=300, audioFrom=c['from']+12, audioDurationSeconds=1,
                     asset='original.mp3', sha256='original', cues=[dict(startFrame=12, endFrame=30)], **{'from': c['from']}) for i,c in enumerate(chapters)]
    manifest = dict(fps=30, voice='en-US-GuyNeural', chapters=chapters, segments=segments,
                    durationInFrames=len(segments)*300,
                    captions=[dict(text='Original', to=s['from']+42, **{'from': s['from']+12}) for s in segments])
    config = dict(hookChapterId='hook', ttsText='Our journey.', outcomes={f'c{i}': 'Understand the topic' for i in range(count)})
    source = dict(text='Our journey.', voice='en-US-GuyNeural', asset='roadmap.mp3', sha256='new', audioDurationSeconds=6,
                  words=[dict(text='Our', startSeconds=0, endSeconds=.4), dict(text='journey', startSeconds=.5, endSeconds=6)])
    return manifest, config, source


class RoadmapTimelineTests(unittest.TestCase):
    def test_insertion_preserves_content_and_is_idempotent(self):
        old, config, source = fixture()
        snapshot = copy.deepcopy(old)
        new = assemble_roadmap(old, config, source)
        self.assertEqual(old, snapshot)
        self.assertEqual(assemble_roadmap(new, config, source), new)
        delta = new['roadmap']['durationInFrames']
        self.assertEqual(new['durationInFrames'], old['durationInFrames']+delta)
        for before in old['segments']:
            after = next(s for s in new['segments'] if s['id'] == before['id'])
            shift = 0 if before['chapterId'] == 'hook' else delta
            self.assertEqual(after, {**before, 'from': before['from']+shift, 'audioFrom': before['audioFrom']+shift})
        old_captions = [c for c in new['captions'] if c['text'] == 'Original']
        for before, after in zip(old['captions'], old_captions):
            shift = 0 if before['from'] < 300 else delta
            self.assertEqual(after, {**before, 'from':before['from']+shift, 'to':before['to']+shift})

    def test_actual_counts_titles_and_publication(self):
        for count in (1, 6, 7, 13):
            old, config, source = fixture(count)
            new = assemble_roadmap(old, config, source)
            self.assertEqual(len(new['navigation']), count)
            self.assertEqual(len(new['chapters']), len(old['chapters']))
            self.assertEqual([c['title'] for c in new['navigation']], [f'Topic {i}' for i in range(count)])
            self.assertEqual(publication_chapters(new)[1:-1], [(c['from'], c['title']) for c in new['navigation']])
            reveals = new['roadmap']['revealFrames']
            self.assertEqual(len(reveals), count)
            self.assertEqual(reveals, sorted(reveals))
            audio_end = 12 + math.ceil(source['audioDurationSeconds'] * new['fps'])
            self.assertEqual(new['roadmap']['durationInFrames']-audio_end, 3*30)
            self.assertLessEqual(reveals[-1]+12, audio_end)
            self.assertEqual(reveals,roadmap_emphasis_frames(count,12+math.ceil(source['words'][-1]['endSeconds']*30)))

    def test_hold_is_fixed_across_fps_copy_density_and_existing_timeline_resize(self):
        self.assertEqual(POST_AUDIO_HOLD_SECONDS, 3)
        for fps in (24, 30, 60):
            old, config, source = fixture()
            old['fps'] = fps
            source['audioDurationSeconds'] = 6.123
            config['outcomes'] = {key: 'A concise outcome ' * 30 for key in config['outcomes']}
            new = assemble_roadmap(old, config, source)
            self.assertEqual(new['roadmap']['durationInFrames'], 12+math.ceil(6.123*fps)+3*fps)
        old, config, source = fixture()
        with patch('roadmap_timeline.POST_AUDIO_HOLD_SECONDS', 5):
            previous = assemble_roadmap(old, config, source)
        revised = assemble_roadmap(previous, config, source)
        self.assertEqual(revised['durationInFrames'], previous['durationInFrames']-60)
        self.assertEqual(assemble_roadmap(revised, config, source), revised)
        for before, after in zip(previous['segments'], revised['segments']):
            if before['kind'] == 'ROADMAP':
                self.assertEqual(after['durationInFrames'], before['durationInFrames']-60)
                continue
            shift = 0 if before['chapterId'] == 'hook' else -60
            self.assertEqual(after, {**before, 'from': before['from']+shift, 'audioFrom': before['audioFrom']+shift})

    def test_single_overview_does_not_require_per_page_waits_or_pad_silence(self):
        old, config, source = fixture(13)
        source['audioDurationSeconds'] = 1
        source['words'][-1]['endSeconds'] = 1
        new=assemble_roadmap(old, config, source)
        self.assertEqual(new['roadmap']['durationInFrames'],12+30+90)
        self.assertEqual(len(new['roadmap']['revealFrames']),13)
        old, config, source = fixture(1)
        source['audioDurationSeconds'] = .2
        source['words'] = [dict(text='Our', startSeconds=0, endSeconds=.1), dict(text='journey.', startSeconds=.1, endSeconds=.2)]
        with self.assertRaisesRegex(ValueError, 'too short'):
            assemble_roadmap(old, config, source)

    def test_missing_outcome_stale_script_or_wrong_voice_fails(self):
        old, config, source = fixture()
        del config['outcomes']['c0']
        with self.assertRaises(ValueError):
            assemble_roadmap(old, config, source)
        old, config, source = fixture()
        source['voice'] = 'another-voice'
        with self.assertRaises(ValueError):
            assemble_roadmap(old, config, source)
        source['voice'] = old['voice']
        source['text'] = 'Stale script'
        with self.assertRaises(ValueError):
            assemble_roadmap(old, config, source)


if __name__ == '__main__':
    unittest.main()
