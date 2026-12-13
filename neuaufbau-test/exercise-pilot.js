(function(root){
 const steps=['Setze dich auf den Boden. Stelle beide Füße etwas breiter als hüftbreit auf und beuge die Knie. Stütze dich bei Bedarf mit den Händen hinter dir ab.','Lass beide Knie langsam nach links sinken. Die Füße dürfen sich mitdrehen.','Führe beide Knie über die Mitte nach rechts. Bewege dich nur so weit, wie es ohne Schmerzen möglich ist.'];
 const get=id=>id==='FIT-015'?{steps:[...steps],count:'Jeder Wechsel auf die andere Seite zählt einmal. Wechsle links und rechts ab.',cue:'Langsam wechseln, nicht mit den Händen auf die Knie drücken.',benefit:'Eine bewegliche Hüfte unterstützt kontrollierte Richtungswechsel.',media:null}:null;
 const narration=(p,n)=>p.steps.join(' ')+' '+p.count+' Insgesamt '+n+' Wiederholungen. '+p.cue;
 const api={get,narration};root.ExercisePilot=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
