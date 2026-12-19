const fs=require('fs'),vm=require('vm');
const code=fs.readFileSync('football-spatial.js','utf8');
const sandbox={window:{devicePixelRatio:1},document:{},Number,Array,Math};sandbox.window.window=sandbox.window;vm.createContext(sandbox);vm.runInContext(code,sandbox);
const F=sandbox.window.FootballSpatial;if(!F)throw Error('missing API');
const rec={runData:{football:{spatial:{samples:[{lat:48.1,lon:9.1,kmh:8,t:0},{lat:48.1001,lon:9.1001,kmh:21,t:2},{lat:48.1002,lon:9.1002,kmh:27,t:4}]}}}};
if(F.samples(rec).length!==3)throw Error('samples');
if(F.samples({}).length!==0)throw Error('empty');console.log('football-spatial PASS');