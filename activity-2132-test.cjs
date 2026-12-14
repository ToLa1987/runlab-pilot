const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('adaptive-ui.js','utf8');const ctx={};vm.createContext(ctx);vm.runInContext(src.slice(src.indexOf('function activityDayStatus('),src.indexOf('function showProgress(')),ctx);
const today='2026-12-03',days=['2026-12-01','2026-12-03','2026-12-04'];
for(const [date,status] of [['2026-11-30','open'],['2026-12-01','done'],['2026-12-02','open'],[today,'done'],['2026-12-04','future']])assert.equal(ctx.activityDayStatus(date,today,days),status);
assert.equal(ctx.activityDayStatus(today,today,[]),'today');console.log('Activity status checks passed');

const planned={'2026-12-01':true,'2026-12-02':true,[today]:true,'2026-12-04':true};
assert.equal(ctx.activityDayStatus('2026-12-01',today,days,planned),'done');
assert.equal(ctx.activityDayStatus('2026-12-02',today,days,planned),'missed');
assert.equal(ctx.activityDayStatus(today,today,[],planned),'today');
assert.equal(ctx.activityDayStatus('2026-12-04',today,[],planned),'future');
assert.equal(ctx.activityDayStatus('2026-11-30',today,[],planned),'open');
