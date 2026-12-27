const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm');
const read=f=>fs.readFileSync(f,'utf8');
const media=require('./exercise-media.js');for(let i=1;i<=120;i++){const id='FIT-'+String(i).padStart(3,'0');assert(fs.existsSync(media.get(id)));}
const css=read('fitnesslab.css');assert(css.includes('minmax(0,7rem)'));assert(css.includes('.fa-kind-option:has(input:checked)'));
assert(read('own-training-ui.js').includes('window.openFitnessPlanExercise?.(exercise,text)'));assert(read('adaptive-ui.js').includes('window.openFitnessPlanExercise=showPlanExercise'));
assert(read('circuit-ui.js').includes('if(id===circuitMediaId)return'));assert(read('circuit-ui.js').includes('window.ExerciseMedia?.mount(host,id,img,null)'));
assert(read('live-route.js').includes('if(shortSprint){root.hidden=true;status.hidden=true;paceLegend.hidden=true;vector.stop()'));assert(read('app.js').includes('!record.guided?.sprintTraining&&typeof RouteMap'));
assert(read('reaction-programs.js').includes('3 Schritte ansehen'));require('./version-contract-test-helper.cjs').checkVersion();
console.log('RC60.9 static wiring, 120 media files, version contract PASS');
