"""Package an explicitly requested reviewer translation for Studio; no media work."""
import argparse
import hashlib
import json
import re
from pathlib import Path

parser=argparse.ArgumentParser()
parser.add_argument('--episode',required=True)
args=parser.parse_args()
if not re.fullmatch(r'qf[1-9][0-9]*',args.episode):
    raise ValueError('Invalid episode ID')
root=Path(__file__).resolve().parents[1]
if Path.cwd().resolve()!=root:
    raise RuntimeError('Run from assigned worktree')
source=root/'docs'/args.episode/f'{args.episode}.en.srt'
english=source.read_text(encoding='utf-8')
translations=json.loads((root/'src'/args.episode/'review-vi.json').read_text(encoding='utf-8'))
blocks=english.strip().split('\n\n')
assert len(blocks)==len(translations),'Missing or extra translation cues'
def ms(stamp):
    h,m,s,millis=map(int,re.split('[:,]',stamp))
    return ((h*60+m)*60+s)*1000+millis
cues=[]
for i,(block,translation) in enumerate(zip(blocks,translations),1):
    identifier,times,*text=block.splitlines()
    assert int(identifier)==i and translation.strip()
    start,end=map(ms,times.split(' --> '))
    assert 0<=start<end and (not cues or start>=cues[-1]['toMs'])
    cues.append({'fromMs':start,'toMs':end,'en':' '.join(text),'vi':translation})
output={'sourceEnglishSha256':hashlib.sha256(source.read_bytes()).hexdigest(),'cues':cues}
(root/'src'/args.episode/'review-captions.generated.json').write_text(json.dumps(output,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f'Prepared {len(cues)} English/Vietnamese Studio review cues; original SRT/timing/audio unchanged.')
