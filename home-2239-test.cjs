const fs=require('fs'),assert=require('node:assert/strict');
const home=fs.readFileSync('adaptive-ui.js','utf8'),run=fs.readFileSync('clean-run-ui.js','utf8'),nav=fs.readFileSync('redesign-nav.js','utf8');
for(const x of ['Körperfitness','Lauftraining','Kombitraining','Leistung messen','Leistungstests'])assert(home.includes(x));
assert(home.includes('window.openLocalCombo?.()'));assert(home.includes('window.openLocalTests?.()'));assert(nav.includes("window.openLocalTests=()=>{origin='home';show(groups[3])}"));assert(run.includes('groups.filter(g=>comboMode?g[2][0]===9:g[2][0]!==9)'));assert(run.includes('window.openLocalCombo=()=>{comboMode=true;renderLanding()}'));assert(!home.includes('✓ Aktivität · × keine Aktivität'));console.log('Home structure checks passed');
