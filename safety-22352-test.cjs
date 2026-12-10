const fs=require('fs'),assert=require('assert');
const ui=fs.readFileSync('clean-run-ui.js','utf8');
assert(ui.includes('Nur verkehrsfrei starten. Bei Schmerzen, Schwindel oder Erschöpfung nicht starten. Keine Maximalsprints.'));
assert(ui.includes('card.insertBefore(safety,start)'));
console.log('Direct run start safety text present before start');
