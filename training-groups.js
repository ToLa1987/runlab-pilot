'use strict';
const TrainingGroups=(()=>{function recipients(members,teams,groups,a){return members.filter(m=>m.active&&m.role==='player'&&(a==='all'||a==='p:'+m.user_id||teams.some(l=>l.user_id===m.user_id&&a==='t:'+l.team_id)||groups.some(l=>l.user_id===m.user_id&&a==='g:'+l.group_id)))}return {recipients}})();
if(typeof module!=='undefined')module.exports=TrainingGroups;
