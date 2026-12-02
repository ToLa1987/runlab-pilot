"""Import explicitly approved square WebP cards; run from app directory with Pillow."""
import argparse, csv, re, shutil
from pathlib import Path
from PIL import Image
p=argparse.ArgumentParser(); p.add_argument('source',type=Path); p.add_argument('--approved',required=True,type=Path,help='Text file: one visually approved FIT-ID per line'); a=p.parse_args()
ids=a.approved.read_text().split(); assert ids and len(ids)==len(set(ids)), 'Empty or duplicate approvals'
root=Path(__file__).resolve().parent
for i in ids:
    if not re.fullmatch(r'FIT-\d{3}',i) or not 1<=int(i[4:])<=120: raise ValueError(i)
    f=a.source/(i+'.webp')
    with Image.open(f) as im:
        if im.format!='WEBP' or im.size not in {(1024,1024),(1500,1500)} or getattr(im,'is_animated',False): raise ValueError(f'Invalid image: {f}')
        im.load()
    if f.stat().st_size>1500000: raise ValueError(f'Image exceeds 1.5 MB: {f}')
# Validate all inputs and configuration before changing files.
f=root/'fitness.js'; s=f.read_text(); m=re.search(r'const approvedIllustrations=new Set\(\[([^]]*)\]',s); import json
approved=set(json.loads('['+m[1]+']'))|set(ids); s=s[:m.start(1)]+json.dumps(sorted(approved))[1:-1]+s[m.end(1):]
fitness_file=f; fitness_text=s
f=root/'sw.js'; s=f.read_text(); old=re.search(r"const cache='runlab-v(\d+)(?:-img(\d+))?-'",s)
if not old: raise ValueError('Unknown cache format')
s=s[:old.start()]+"const cache='runlab-v"+old[1]+'-img'+str(int(old[2] or 0)+1)+"-'"+s[old.end():]
for i in ids:
    path="'./fitness/"+i+".webp'"
    if path not in s: s=s.replace("const assets=[", "const assets=["+path+",")
for i in ids: shutil.copyfile(a.source/(i+'.webp'),root/'fitness'/(i+'.webp'))
fitness_file.write_text(fitness_text)
f.write_text(s)
print('Imported',len(ids),'approved cards. Run all tests and review release version before deployment.')
