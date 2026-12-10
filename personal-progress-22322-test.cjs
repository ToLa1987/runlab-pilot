const assert=require('node:assert/strict'),A=require('./adaptive.js');
const id='FIT-001',a=(value,feedback='right',confirmed=true)=>({id,value,feedback,confirmed,movementRevision:1});
assert.deepEqual(A.confirmedHistory(id,[{answers:[a(12),a(13,'skip'),a(14,'right',false),a(999)]},{answers:[a(8)]}]).map(x=>x.value),[8,12]);
assert.deepEqual(A.confirmedHistory(id,null),[]);
assert.deepEqual(A.confirmedHistory(id,[null,{answers:[null,a(-1),a(1.5)]}]),[]);
const revised=Array.from({length:120},(_,i)=>'FIT-'+String(i+1).padStart(3,'0')).find(id=>!A.current(id)&&A.rule(id).eligible&&!A.rule(id).fixed&&[0,1,2,5].includes(A.rule(id).g));
if(revised)assert.deepEqual(A.confirmedHistory(revised,[{answers:[{id:revised,value:8,feedback:'right',confirmed:true}]}]),[]);
