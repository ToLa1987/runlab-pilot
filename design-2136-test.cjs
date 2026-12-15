const A=require('node:assert/strict'),fs=require('node:fs');
const css=fs.readFileSync('training-mode.css','utf8'),html=fs.readFileSync('index.html','utf8');
A.ok(fs.readFileSync('fitnesslab.css','utf8').indexOf('Source: training-mode.css')>fs.readFileSync('fitnesslab.css','utf8').indexOf('Source: clean.css'));
A.match(css,/#adaptive-home button\.local-quiet:not\(:disabled\),\s*\.training-dialog button\.local-quiet:not\(:disabled\)\{background:#fff;color:#174c80;border:1px solid #174c80;min-height:44px/);
A.match(css,/\.training-dialog button:focus-visible\{outline:3px solid #2783c5/);
console.log('Secondary control stylesheet contract passed');
