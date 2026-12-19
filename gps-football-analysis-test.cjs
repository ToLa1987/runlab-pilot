const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ctx={globalThis:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync('gps-football-analysis.js','utf8'),ctx);const A=ctx.globalThis.FitnessGpsAnalysis;assert(A);
const r=[];let m=0;for(let t=0;t<=360;t+=2){let kmh=t>=60&&t<80?27:t>=120&&t<150?21.6:10.8;m+=t?kmh/3.6*2:0;r.push({lat:48.7+t/1e6,lon:9.2,m,active:t,accuracy:5,segment:0});}
const x=A.analyze(r,360,m);assert.equal(x.schema,1);assert(x.events.sprintCount>=1);assert(x.events.hsrCount>=2);assert(x.intensity.sprintMeters>0);assert(x.peaks.oneMinute&&x.peaks.threeMinutes&&x.peaks.fiveMinutes);assert(x.spatial.samples.length>0);assert.equal(x.spatial.normalizedPitch,null);
const bad=A.analyze([{lat:1,lon:1,m:0,active:0,accuracy:50,segment:0},{lat:1,lon:1,m:100,active:1,accuracy:50,segment:0}],1,100);assert.equal(bad.events.sprintCount,0);assert.equal(bad.quality.acceptedSegments,0);
console.log('gps-football-analysis PASS');
