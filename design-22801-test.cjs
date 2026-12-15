const fs=require('node:fs'),assert=require('node:assert/strict');
const css=fs.readFileSync('fitnesslab.css','utf8');
for(const selector of ['#extra-goals','.run-goal-grid','#fitnessLibrary .library-goals','#development .evaluation-group .redesign-menu','#adaptive-home .home-tiles','#development .hp-eval-main','#profile .redesign-menu']){
 const rules=[...css.matchAll(/([^{}]+)\{([^{}]+)\}/g)].filter(m=>m[1].replace(/\/\*[\s\S]*?\*\//g,'').trim()===selector && m[2].includes('grid-template-columns:'));
 assert(rules.length,selector);for(const r of rules)assert(!r[2].includes('repeat(2,'),selector);
}
assert(css.includes('#adaptive-home[data-screen=finish] .shared-result-metrics,#run-finish-card .shared-result-metrics{grid-template-columns:repeat(2'));
console.log('Navigation grids single column; result metrics retained');
