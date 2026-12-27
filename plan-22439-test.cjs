const assert=require('node:assert/strict'),fs=require('fs'),A=require('./adaptive.js');
const src=fs.readFileSync('adaptive-ui.js','utf8');
assert(src.includes("['Hauptteil',plan.seconds,'work']"));assert(src.includes("targets[id]+(rule.timed?' Sek.':' Wdh.')"));assert(!src.includes("FeatureHelp.create('daily')"));assert(!src.includes("FeatureHelp.create('load')"));assert(src.includes("'Trainingsoptionen',options);options.open=false"));
for(let i=1;i<=28;i++){const p=A.weeklyPlan('2026-12-'+String(i).padStart(2,'0'));assert.equal(p.ids.reduce((s,id)=>s+A.estimate(A.rule(id),p.targets[id]),0),p.seconds);assert(p.seconds>0&&p.warmup+p.seconds+p.cooldown<=900);}
console.log('Plan timing and preview checks passed');
