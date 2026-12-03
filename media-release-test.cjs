const assert=require('node:assert/strict'),fs=require('node:fs'),{prepare}=require('./media-release.cjs');
const src=['fitness.js','exercise-media.js','sw.js'].map(p=>fs.readFileSync(p,'utf8'));
const m=JSON.parse(fs.readFileSync('media-approval.json'));
const r=prepare(m,...src,p=>fs.existsSync(p));assert(r.media.includes('FIT-015.mp4'));assert(r.sw.includes('./fitness/animations/FIT-015.mp4'));
const next=prepare({images:['FIT-041'],animations:[{id:'FIT-041',path:'fitness/animations/FIT-041.mp4'}]},...src,()=>true);assert(next.fitness.includes('new Set(["FIT-041"])'));assert(next.sw.includes('./fitness/FIT-041.webp'));assert(next.sw.includes('./fitness/animations/FIT-041.mp4'));assert(!next.sw.includes('./fitness/animations/FIT-015.mp4'));
assert.throws(()=>prepare({images:['FIT-121'],animations:[]},...src,()=>true));assert.throws(()=>prepare({images:['FIT-041'],animations:[]},...src,()=>false));assert.throws(()=>prepare({images:[],animations:[{id:'FIT-041',path:'https://example.com/a.mp4'}]},...src,()=>true));assert.throws(()=>prepare({images:['FIT-041','FIT-041'],animations:[]},...src,()=>true));console.log('Media release checks passed');

assert.throws(()=>prepare({images:[],animations:[{id:'FIT-041',path:'fitness/animations/FIT-041.mp4'}]},...src,()=>true),/approved static image/);
assert.throws(()=>prepare({images:['FIT-041'],animations:[null]},...src,()=>true),/Invalid animation/);
