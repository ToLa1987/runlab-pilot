// Completed daily sessions, not calendar weekdays, advance the rotation.
exports.history = n => Array.from({length:n},(_,i)=>({kind:'daily',date:`2026-11-${String(i+1).padStart(2,'0')}`,finishedPlan:true,done:1,total:1,answers:[]}));
