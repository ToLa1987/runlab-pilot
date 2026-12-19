const assert=require('node:assert/strict'),fs=require('node:fs');
const src=fs.readFileSync('pilot-ui.js','utf8');
assert.match(src,/readGuidedCheckpoint=.*ift:isIFT\(\)&&ift\?\{\.\.\.ift\}:null/);
assert.match(src,/ift=id==='RL-P023'&&snapshot\.ift/);
assert.match(src,/30-15 IFT wiederhergestellt/);
assert.match(src,/sprintInfo\(\)\?' Nutze eine verkehrsfreie Sprintstrecke/);
assert.match(src,/Keine Maximalsprints/); // remains for non-sprint guided running
console.log('RC48 IFT restore and sprint safety contract passed');
