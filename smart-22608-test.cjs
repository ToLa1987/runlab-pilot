const a=require('node:assert/strict'),R=require('./clean-run'),C=require('./personal-daily-coach');
const now=Date.parse('2026-12-07T12:00:00Z'),day=x=>new Date(x).toISOString().slice(0,10),w=['team','free','free','free','free','free','free'];
a.equal(R.contextualRecommendation([],now,w,[],day).id,'RL-P002');
w[1]='match';const rec=R.contextualRecommendation([],now,w,[],day);a.equal(rec.id,'RL-P002');a.equal(R.groupRecommendation(['RL-P003','RL-P007'],[],rec,now).id,'RL-P003');a.equal(R.groupRecommendation(['RL-P008','RL-P007'],[],rec,now).id,'RL-P008');
a.equal(R.contextualRecommendation([],now,w,[],day,{date:day(now),form:'exhausted'}).id,null);
a.match(C.message({name:'Max Muster',plan:{ids:['FIT-001'],context:'dailyRecovery'}}),/^Max,.*lockere/);
