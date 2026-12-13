const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');const home=html.slice(html.indexOf('id="home"'),html.indexOf('id="training"'));
assert(home.indexOf('id="rec-ready"')<home.indexOf('id="daily-open"'));
assert(home.indexOf('id="daily-open"')<home.indexOf('id="recovery-fields"'));
assert(home.indexOf('data-home-mode="tasks"')<home.indexOf('id="rec-goal"'));
assert(fs.readFileSync('navigation.js','utf8').includes("let mode='fitness'"));
assert(fs.readFileSync('daily-ui.js','utf8').includes("TrainingContext.choose(rec.id,'EXTRA',today.date)"));
console.log('Usability static checks passed');

assert(fs.readFileSync('daily-ui.js','utf8').includes("if(document.getElementById('adaptive-home'))return;"));
