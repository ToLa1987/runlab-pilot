const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
const assets=[...sw.split('self.addEventListener')[0].matchAll(/'\.\/([^']*)'/g)].map(m=>m[1]);
assert.equal(new Set(assets).size,assets.length);
for(const a of assets) assert(fs.existsSync(a||'.'),a);
for(const [,a] of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) if(!/^(https?:|data:|#)/.test(a)) assert(assets.includes(a),a);
for(let i=1;i<=120;i++){const id=String(i).padStart(3,'0');assert(assets.includes(`fitness/FIT-${id}${i<=40?'.webp':'-blank.svg'}`),id);}
console.log('Offline asset integrity and 120 image slots OK');
