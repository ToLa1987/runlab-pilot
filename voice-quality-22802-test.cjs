const assert=require('node:assert/strict'),create=require('./voice-preferences');
let raw;const storage={getItem:()=>raw,setItem:(k,v)=>raw=v};
const basic={name:'Anna Standard',lang:'de-DE',voiceURI:'a',localService:true},premium={name:'Markus Premium',lang:'de-DE',voiceURI:'b',localService:true},online={name:'Natural',lang:'de-DE',voiceURI:'c',localService:false};let list=[basic,online,premium];const p=create(storage,{getVoices:()=>list});
assert.equal(p.apply({}).voice,undefined);
p.save({uri:p.localAuto,rate:.95,pitch:1});assert.equal(p.apply({}).voice,premium);
p.save({uri:'a',rate:.95,pitch:1});assert.equal(p.apply({}).voice,basic);
list=[online,premium];assert.equal(p.apply({}).voice,undefined);assert.equal(p.read().uri,'a');
list=[basic,premium];assert.equal(p.apply({}).voice,basic);console.log('Voice quality preference OK');
