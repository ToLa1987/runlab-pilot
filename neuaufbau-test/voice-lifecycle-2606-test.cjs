const assert=require('node:assert/strict'),fs=require('node:fs');
const a=fs.readFileSync('adaptive-ui.js','utf8'),r=fs.readFileSync('app.js','utf8'),p=fs.readFileSync('pilot-ui.js','utf8');
assert.match(a,/function suspendTraining\(\)[\s\S]*?else activeStop\(\);\s*coach.reset\(\)/);
assert.match(a,/if\(!resuming\)speak\("Erholungspause. Als Nächstes: "/);
assert.match(a,/speak\("Noch fünf Sekunden.","medium"\)/);
assert.match(r,/function suspend\(\)\{try\{[^}]*SpeechCoordinator\.cancel\(\)[^}]*window.speechSynthesis\?\.cancel\(\)/);
assert.match(p,/function say\(text,signal=true\)\{if\(!el\('pilotAudio'\).checked\)return false/);
console.log('Voice lifecycle integration checks passed');
