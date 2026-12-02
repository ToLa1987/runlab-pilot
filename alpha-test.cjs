const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,'duplicate IDs');
const assets=[...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m=>m[1]).filter(x=>!x.includes(':'));
for(const a of assets){assert(fs.existsSync(a),a);assert(sw.includes("'./"+a+"'"),a+' not cached');}
for(const m of sw.matchAll(/'\.\/([^']+)'/g))assert(fs.existsSync(m[1]),m[1]);
assert(/runlab-v\d+/.test(sw));assert(html.includes('<meta name="fitnesslab-version" content="2.04.0-live-test01">'));console.log('Alpha static integration checks passed');
