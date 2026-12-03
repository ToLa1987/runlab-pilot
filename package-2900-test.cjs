const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
const assets=vm.runInNewContext(sw.match(/const assets=(\[[^\n]+\]);/)[1]);
assert.equal(new Set(assets).size,assets.length,'duplicate cache paths');
for(const a of assets) assert(fs.existsSync(a),`missing ${a}`);
for(const m of html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"]+)"/g)) assert(assets.includes('./'+m[1]),`uncached ${m[1]}`);
const media=require('./exercise-media');
for(let i=1;i<=120;i++){const p=media.get('FIT-'+String(i).padStart(3,'0'));if(p){assert(fs.statSync(p).size>0);assert(assets.includes('./'+p));}}
console.log(`${assets.length} cache entries and all HTML script/link references verified`);
