const A=require('node:assert/strict'),C=require('./clean-run'),R=require('./run-programs'),S=require('./running-coach');
for(const p of R.list){A.ok(C.description(p.id).length>30);A.ok(S.start([], '',p.id).endsWith(C.explanation(p.id)[2]));}
A.equal(C.phaseGuide({unit:'seconds',speech:'Gehen und erholen; bei Müdigkeit Antritt auslassen'}).tone,'walk');
A.equal(C.phaseGuide({unit:'seconds',speech:'Kontrolliert beschleunigen'}).tone,'fast');
console.log('18 Texte und Startansagen geprüft');
