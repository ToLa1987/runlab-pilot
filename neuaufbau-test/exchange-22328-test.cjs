const assert=require('assert'),A=require('./adaptive.js');
const s={phase:'exercise',index:0,ids:['FIT-001','FIT-037'],targets:{'FIT-001':8,'FIT-037':8}};
assert.deepStrictEqual(A.alternatives(s,'FIT-001'),[{id:'FIT-038',target:8}]);
for(const x of [{timer:{}},{readiness:'tired'},{context:'regional'},{phase:'rest'}])assert.deepStrictEqual(A.alternatives({...s,...x},'FIT-001'),[]);
assert.deepStrictEqual(A.alternatives(s,'FIT-037'),[]);
assert.deepStrictEqual(A.alternatives({...s,targets:{'FIT-001':0}},'FIT-001'),[]);
assert.deepStrictEqual(A.alternatives({...s,ids:['FIT-001','FIT-037','FIT-038']},'FIT-001'),[]);
console.log('Conservative exchange rules passed');
