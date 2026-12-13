const assert=require('node:assert/strict');const fs=require('node:fs');const s=fs.readFileSync('adaptive-ui.js','utf8');const f=s.slice(s.indexOf('function finish(){'),s.indexOf('setInterval(()=>{if(session&&activeSince'));
assert.ok(f.indexOf('const before=new Set')<f.indexOf('db.sessions.unshift'));
assert.ok(f.indexOf('if(!ok)')<f.indexOf('Neue Meilensteine'));
assert.ok(f.includes('!before.has(a.id)'));assert.ok(f.includes('formatTrainingClock(db.sessions[0].seconds)'));assert.ok(!f.includes('offerExtension(s.date)'));assert.ok(f.includes("btn('Zur Startseite',goHome)"));assert.ok(f.includes('SessionFeedback.mount'));console.log('Finish wiring passed');
