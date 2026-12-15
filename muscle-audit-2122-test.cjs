const {history:rotationHistory}=require('./rotation-fixture.cjs');
const assert=require('node:assert/strict'),A=require('./adaptive'),L=require('./exercise-load');
const days=Array.from({length:7},(_,i)=>A.weeklyPlan('2026-12-'+String(i+7).padStart(2,'0'),rotationHistory(i)).ids);
const patterns={push:['FIT-037','FIT-038'],scapula:['FIT-040','FIT-039','FIT-105'],knee:['FIT-002','FIT-007'],posterior:['FIT-033','FIT-054'],calf:['FIT-009','FIT-055'],adductor:['FIT-032'],abductor:['FIT-036'],core:['FIT-003','FIT-004','FIT-006','FIT-010'],balance:['FIT-013','FIT-025','FIT-026']};
for(const [name,ids] of Object.entries(patterns)){assert(ids.every(id=>days.flat().includes(id)),name);assert(ids.every(id=>L.map[id]?.length),name);}
for(const i of [2,6])assert(days[i].every(id=>L.map[id].every(t=>['mobility','recovery'].includes(t))));
console.log('Nine movement-pattern groups and two light days verified');
