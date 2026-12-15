const assert = require('node:assert/strict');
const Adaptive = require('./adaptive.js');
const Achievements = require('./achievements.js');
const AdaptiveProgress = require('./adaptive-progress.js');
const Backup = require('./backup.js');

const revised = 'FIT-029';
const renamed = 'FIT-028';
const rule = Adaptive.rule(revised);
const legacy = {value:12,streak:2};
const current = {...legacy,movementRevision:1};
const getDose = level => Adaptive.value(rule,{[revised]:level});
assert.equal(getDose(legacy),rule.initial);
assert.equal(getDose(current),12);
assert.equal(Adaptive.next(rule,legacy,'right').movementRevision,1);
assert.equal(Adaptive.value(Adaptive.rule(renamed),{[renamed]:legacy}),12);

const legacyAnswer = {id:revised,value:12,confirmed:true,feedback:'right'};
const currentAnswer = {...legacyAnswer,value:6,movementRevision:1};
const history = {date:'2026-11-28',kind:'daily',extra:false,done:1,total:1,seconds:30,answers:[legacyAnswer]};
const currentSession = {...history,date:'2026-12-01',answers:[currentAnswer]};
const sessions = [currentSession,history];
assert.equal(Adaptive.weeklyPlan('2026-12-05',[history,...Array.from({length:5},(_,i)=>({kind:'daily',date:'2026-10-0'+(i+1),finishedPlan:true,done:1,total:1}))],{[revised]:legacy}).targets[revised],rule.initial);
assert.equal(Adaptive.weeklyPlan('2026-12-05',[...sessions,...Array.from({length:5},(_,i)=>({kind:'daily',date:'2026-10-0'+(i+1),finishedPlan:true,done:1,total:1}))],{[revised]:legacy}).targets[revised],rule.initial);
assert.deepEqual(Achievements.records(sessions,()=>true),{[revised]:6});
const overview = AdaptiveProgress.summarize({sessions},28,new Date(2026,11,5));
assert.equal(overview.rows.length,2);
assert.equal(overview.exercises[revised].length,1);
assert.equal(overview.exercises[revised][0].value,6);

const draft = {ids:[revised,renamed],index:0,answers:[],phase:'exercise',targets:{[revised]:12,[renamed]:9},timer:{remainingMs:1000}};
const updated = Adaptive.revisedDraft(draft);
assert.deepEqual(updated.targets,{[revised]:rule.initial,[renamed]:9});
assert.equal(updated.timer,undefined);
assert.equal(Adaptive.revisedDraft(updated),updated);
assert.equal(Adaptive.revisedDraft({...draft,phase:'rest'}).timer,draft.timer);
assert.equal(draft.targets[revised],12);

const key = 'fitnesslab-adaptive-v1';
const store = data => ({
  getItem: key => data[key] ?? null,
  setItem: (key, value) => { data[key] = value; },
  removeItem: key => { delete data[key]; }
});
const backup = Backup.exportData(store({[key]:JSON.stringify({levels:{[revised]:current},sessions})}));
const target = store({[key]:JSON.stringify({levels:{[revised]:legacy},sessions:[history]})});
Backup.restore(target,backup);
const validated = JSON.parse(target.getItem(key));
assert.equal(validated.levels[revised].movementRevision,1);
assert.deepEqual(validated.sessions.map(session=>session.answers[0]),[currentAnswer,legacyAnswer]);
console.log('Bewegungsrevision, Fortschritt, Entwürfe und Backup geprüft');
