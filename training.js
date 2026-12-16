const workouts=[
['free','Freier Lauf','Individuelles Lauftraining ohne festes Ziel.',0,'time'],
['base','Grundlagenausdauer','Gleichmäßig und locker laufen; Unterhaltung sollte möglich bleiben.',15,'time'],
['recovery','Regenerationslauf','Sehr locker bewegen, ohne zusätzliche Ermüdung.',10,'time'],
['tempo','Tempolauf','Kontrolliert zügig laufen, nicht maximal; vorher aufwärmen.',8,'time'],
['fartlek','Fahrtspiel','Lockere und zügige Abschnitte nach Gefühl wechseln.',12,'time'],
['interval','Intervalltraining','Kurze zügige Abschnitte mit lockeren Erholungsphasen abwechseln.',12,'time'],
['football','Fußball-Tempowechsel','Spieltypische Wechsel zwischen Gehen, Traben und kontrolliert zügigem Laufen.',12,'time'],
['distance','Distanzziel','Eine selbst gewählte Strecke in angenehmem Tempo absolvieren.',2,'distance']];
function goalProgress(w,value,seconds,meters){return !w||value<=0?null:Math.max(0,Math.min(100,100*(w[4]==='time'?seconds/60:meters/1000)/value))}
if(typeof module!=='undefined')module.exports={workouts,goalProgress};

function recordedCombination(r){const c=r?.guided?.combination;return c&&[c.runSeconds,c.fitnessSeconds].every(x=>Number.isFinite(x)&&x>=0)&&Math.abs(c.runSeconds+c.fitnessSeconds-r.seconds)<0.01?c:null;}
function recordedRunSeconds(r){return recordedCombination(r)?.runSeconds??r.seconds;}
