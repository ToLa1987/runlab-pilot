const {history:rotationHistory}=require('./rotation-fixture.cjs');
const assert=require('node:assert/strict'),A=require('./adaptive');
const p=A.weeklyPlan('2026-12-08',rotationHistory(1));assert(p.ids.includes('FIT-033'));assert(!p.ids.includes('FIT-005'));assert(A.rule('FIT-033').timed);assert.equal(p.targets['FIT-033'],20);assert(A.weeklyPlan('2026-12-11',rotationHistory(4)).ids.includes('FIT-054'));assert(A.rule('FIT-005').eligible);
console.log('Tuesday heel press and Friday hip extension, original exercise remains eligible');
