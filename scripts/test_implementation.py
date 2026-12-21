import copy
import json
import tempfile
import unittest
from pathlib import Path
from captions import srt_text
from implementation_timeline import POLICY, assemble_implementation, validate_implementation_package, sentence_captions
from implementation_delivery import implementation_caption_delivery
from roadmap_timeline import assemble_roadmap
from test_roadmap import fixture


def implementation_fixture():
    config=dict(chapterId=POLICY['chapterId'], variants=[])
    sources={}
    for index,language in enumerate(POLICY['defaultLanguages']):
        sid=f'build-it-with-ai.{index}'
        text='Build a demo.'
        config['variants'].append(dict(sceneId=sid,language=language,prompt=f'Build and test a working demo in {language}.',ttsText=text,sentences=[text],translations={'vi':['Tạo một demo.']}))
        sources[sid]=dict(text=text,voice='en-US-GuyNeural',asset=f'{index}.mp3',sha256=str(index),audioDurationSeconds=2,
                          words=[dict(text=t,startSeconds=i*.5,endSeconds=i*.5+.4) for i,t in enumerate(text.split())])
    return config,sources


class ImplementationTests(unittest.TestCase):
    def test_chapter_inserts_three_pages_before_closing_and_preserves_story(self):
        before,roadmap,roadmap_source=fixture(1)
        config,sources=implementation_fixture()
        snapshot=copy.deepcopy(before)
        added=assemble_implementation(before,config,sources)
        self.assertEqual(before,snapshot)
        pages=[s for s in added['segments'] if s['chapterId']==POLICY['chapterId']]
        self.assertEqual(len(pages),3)
        self.assertTrue(all(s['durationInFrames']>=POLICY['minimumVariantSeconds']*30 for s in pages))
        self.assertEqual(added['segments'][:2],before['segments'][:2])
        self.assertEqual(pages[-1]['from']+pages[-1]['durationInFrames'],added['segments'][-1]['from'])
        self.assertEqual(added['segments'][-1]['durationInFrames'],before['segments'][-1]['durationInFrames'])
        self.assertEqual(added['durationInFrames']-before['durationInFrames'],sum(s['durationInFrames'] for s in pages))
        roadmap['outcomes'][POLICY['chapterId']]='Build the workflow with an agent'
        finalized=assemble_roadmap(added,roadmap,roadmap_source)
        self.assertEqual(finalized['navigation'][-1]['id'],POLICY['chapterId'])
        self.assertEqual(finalized['roadmap']['durationInFrames'],12+180+90)
        with self.assertRaisesRegex(ValueError,'already exists'):
            assemble_implementation(added,config,sources)
        bad=copy.deepcopy(config);bad['variants'].pop()
        with self.assertRaisesRegex(ValueError,'Exactly three'):
            assemble_implementation(before,bad,sources)

    def test_package_cannot_waive_or_omit_required_prompts(self):
        config,_=implementation_fixture()
        with tempfile.TemporaryDirectory() as folder:
            root=Path(folder);package=root/'docs/qf9/input/qf9-input';(package/'publishing').mkdir(parents=True)
            manifest=dict(implementationPromptApplicability='NOT APPLICABLE',chapters=['chapter.json'])
            (package/'production-manifest.json').write_text(json.dumps(manifest))
            with self.assertRaisesRegex(ValueError,'Every new/revised'):
                validate_implementation_package(root,'qf9',config)
            manifest['implementationPromptApplicability']='APPLICABLE'
            (package/'production-manifest.json').write_text(json.dumps(manifest))
            with self.assertRaisesRegex(ValueError,'Missing complete'):
                validate_implementation_package(root,'qf9',config)
            (package/'publishing/IMPLEMENTATION_PROMPT.md').write_text('\n'.join(v['prompt'] for v in config['variants']))
            (package/'chapter.json').write_text(json.dumps(dict(chapterId=POLICY['chapterId'],scenes=[dict(sceneId=v['sceneId'],ttsText=v['ttsText'],onScreenText=[v['prompt']]) for v in config['variants']])))
            validate_implementation_package(root,'qf9',config)
            bad=copy.deepcopy(config);bad['variants'][2]['language']=bad['variants'][0]['language'].lower()
            with self.assertRaisesRegex(ValueError,'Exactly three'):
                validate_implementation_package(root,'qf9',bad)
            manifest['chapters']=[];(package/'production-manifest.json').write_text(json.dumps(manifest))
            with self.assertRaisesRegex(ValueError,'Manifest must include'):
                validate_implementation_package(root,'qf9',config)

    def test_additive_delivery_preserves_existing_translations_by_segment(self):
        before,roadmap,roadmap_source=fixture(1)
        roadmap_source['words'][-1]['endSeconds']=1
        config,sources=implementation_fixture()
        added=assemble_implementation(before,config,sources)
        roadmap['outcomes'][POLICY['chapterId']]='Build the workflow'
        roadmap['captionTranslations']={'vi':['Hành trình của ta.']}
        finalized=assemble_roadmap(added,roadmap,roadmap_source)
        old_en=srt_text(before['captions'],30,before['durationInFrames'])
        old_vi=old_en.replace('Original','Bản gốc')
        delivery=implementation_caption_delivery(before,finalized,config,roadmap,{'en':old_en,'vi':old_vi})
        self.assertEqual(delivery['vi'].count('Bản gốc'),old_vi.count('Bản gốc'))
        self.assertEqual(delivery['vi'].count('Tạo một demo.'),3)
        en=delivery['en'].strip().split('\n\n');vi=delivery['vi'].strip().split('\n\n')
        self.assertEqual([b.splitlines()[:2] for b in en],[b.splitlines()[:2] for b in vi])
        bad=copy.deepcopy(config);bad['variants'][0]['translations']['vi']=[]
        with self.assertRaisesRegex(ValueError,'measured semantic translations'):
            implementation_caption_delivery(before,finalized,bad,roadmap,{'en':old_en,'vi':old_vi})

    def test_narration_sentence_mismatch_fails_before_delivery(self):
        config,sources=implementation_fixture()
        source=sources[config['variants'][0]['sceneId']]
        self.assertEqual(len(sentence_captions(source,12,30,['Build a demo.'])),1)
        with self.assertRaisesRegex(ValueError,'do not match'):
            sentence_captions(source,12,30,['Build something else.'])
