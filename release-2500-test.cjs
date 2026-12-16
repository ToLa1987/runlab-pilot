const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
const assets=[...sw.split('self.addEventListener')[0].matchAll(/'\.\/([^']*)'/g)].map(m=>m[1]);
for(const a of assets)assert(fs.existsSync(a||'.'),`Missing cache asset: ${a}`);
for(const m of html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|png|json))"/g))assert(assets.includes(m[1]),`Uncached resource: ${m[1]}`);
assert(html.includes('content="2.31.00-RC8"'));assert(sw.includes('runlab-v23100-rc8-'));
console.log('Release assets and cache version verified');
