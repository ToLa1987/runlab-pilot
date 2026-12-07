const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('adaptive-ui.js','utf8');const ctx={};vm.createContext(ctx);vm.runInContext(src.slice(src.indexOf('function activityDayStatus('),src.indexOf('function showProgress(')),ctx);
const today='2026-12-03',days=['2026-12-01','2026-12-03','2026-12-04'];
for(const [date,status] of [['2026-11-30','open'],['2026-12-01','done'],['2026-12-02','open'],[today,'done'],['2026-12-04','future']])assert.equal(ctx.activityDayStatus(date,today,days),status);
assert.equal(ctx.activityDayStatus(today,today,[]),'today');assert(src.includes('preview.open=duringWarmup;'));console.log('Activity status checks passed');
