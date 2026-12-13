const assert = require('node:assert/strict');
const fs = require('node:fs');
const {icons} = require('./manifest.json');
const html = fs.readFileSync('index.html','utf8');
const css = fs.readFileSync('performance.css','utf8');
const sw = fs.readFileSync('sw.js','utf8');
for(const {src,sizes,type} of icons){
  const buffer=fs.readFileSync(src);
  assert.equal(buffer.subarray(12,16).toString(),'IHDR');
  assert.equal(buffer.readUInt32BE(16)+'x'+buffer.readUInt32BE(20),sizes);
  assert.equal(type,'image/png');
  assert.ok(sw.includes("'./"+src+"'"));
}
assert.match(html,/href="icon192\.png" rel="apple-touch-icon"/);
assert.match(html,/href="icon192\.png" rel="icon" sizes="192x192" type="image\/png"/);
assert.match(css,/@media \(max-width:360px\)\{#adaptive-home \.today-plan \.plan-dose\{max-width:6\.25rem\}\}/);
