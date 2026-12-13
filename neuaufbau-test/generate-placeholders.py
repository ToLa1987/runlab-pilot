"""Generate offline-safe blank cards from the existing exercise catalogue."""
import json, subprocess, textwrap
from pathlib import Path
from xml.sax.saxutils import escape
root=Path(__file__).resolve().parent
rows=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm'); console.log(JSON.stringify(vm.runInNewContext(fs.readFileSync('fitness.js','utf8').split('(()=>')[0]+'\\nfitnessExercises.map(e=>e.slice(0,3))')))"],cwd=root))
for id,name,cat in rows[40:]:
    lines=textwrap.wrap(name, width=28,break_long_words=True)
    size=min(36, int(610/(max(map(len,lines))*0.57)))
    title=''.join(f'<text x="365" y="{74+(i-(len(lines)-1)/2)*size*1.1}" font-size="{size}" font-weight="bold">{escape(line)}</text>' for i,line in enumerate(lines))
    svg=f'''<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1500" viewBox="0 0 1000 1000"><rect x="5" y="5" width="990" height="990" rx="48" fill="white" stroke="#087cb9" stroke-width="9"/><rect x="13" y="13" width="974" height="140" rx="38" fill="#b5e5f7"/><g font-family="Arial,sans-serif" fill="#10274a"><rect x="35" y="37" width="280" height="94" rx="15" fill="#10274a"/><text x="175" y="96" text-anchor="middle" fill="white" font-size="49" font-weight="bold">{id}</text><path d="M340 38V130M665 180V970" stroke="#087cb9" stroke-width="6"/>{title}<rect x="690" y="180" width="280" height="64" rx="15" fill="#b5e5f7"/><text x="830" y="220" text-anchor="middle" font-size="25" font-weight="bold">Anatomie</text><text x="335" y="550" text-anchor="middle" fill="#687b8d" font-size="32">Illustration folgt</text></g></svg>'''
    (root/'fitness'/f'{id}-blank.svg').write_text(svg,encoding='utf-8')
