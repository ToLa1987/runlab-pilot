const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('redesign-nav.js','utf8');
const groups=[0,1,2,3,4,5];let selected=2,origin='fitness',locked=false,libraryHandled=true,calls=[];
const busy=()=>locked,window={fitnessLibraryBack:()=>{calls.push('library');return libraryHandled},returnToFitnessMenu:()=>calls.push('fitness')};
const document={querySelector:()=>({click:()=>calls.push('home')})};
const returnHome=eval(src.match(/const returnHome=(.*?)\;\nback.onclick/s)[1]);
const back=eval(src.match(/back.onclick=(.*?)\;\ndocument.querySelector\('\[data-tab="training"\]'\)/s)[1].split('back.onclick=').at(-1));
back();assert.deepEqual(calls,['library']);calls=[];libraryHandled=false;back();assert.deepEqual(calls,['library','home','fitness']);calls=[];origin='home';selected=1;back();assert.deepEqual(calls,['home']);calls=[];locked=true;back();assert.deepEqual(calls,[]);console.log('Back navigation: library, fitness origin, home origin, active training guard passed');
