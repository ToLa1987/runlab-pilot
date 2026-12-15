const assert=require('node:assert/strict'),create=require('./speech-coordinator');
let spoken=[];const synth={speak(u){spoken.push(u)},cancel(){}};const c=create(synth);
const nested={};c.speak({onend(){c.speak(nested)}});assert.equal(c.speak({}),false);assert.equal(spoken.length,2);assert.equal(spoken[1],nested);nested.onend();assert(!c.busy());
c.speak({onend(){c.setMuted(true)}});assert.equal(c.speak({}),false);assert(c.isMuted());assert(!c.busy());console.log('Reentrant speech and mute checks passed');
