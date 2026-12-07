(()=>{
const $=id=>document.getElementById(id), busy=()=>state!=='idle'||!!window.fitnessBusy?.();
function menu(panel, groups){const root=$(panel), original=[...root.children], landing=document.createElement('div'), back=document.createElement('button');landing.className='redesign-menu';back.textContent='← Übersicht';back.className='redesign-back';root.prepend(landing,back);let active=null;function open(group){if(busy())return;active=group;landing.hidden=!!group;back.hidden=!group;for(const e of original)e.hidden=!group||!group.nodes.includes(e);if(group){for(const e of group.nodes)if(e.tagName==='DETAILS')e.open=true;group.action?.()}window.scrollTo(0,0)}for(const group of groups){const b=document.createElement('button');b.textContent=group.title;b.onclick=()=>open(group);landing.append(b)}back.onclick=()=>open(null);document.querySelector(`[data-tab="${panel}"]`).addEventListener('click',()=>{if(!busy())open(null)});open(null);return open}
const tr=$('training'), picker=tr.querySelector('.modePicker');const modes=[...picker.querySelectorAll('[data-mode]')];const fitness=$('mode-fitness'), children=[...fitness.children];const library=$('fitnessLibrary');const libraryHelp=FeatureHelp.create('library');library.before(libraryHelp);const libraryNodes=[libraryHelp.previousElementSibling.previousElementSibling,libraryHelp.previousElementSibling,libraryHelp,library];children.push(libraryHelp);$('ci-setup').querySelector('h3').after(FeatureHelp.create('extra'));$('mode-diagnostics').querySelector('h2').after(FeatureHelp.create('tests'));$('mode-reaction').querySelector('h2').after(FeatureHelp.create('reaction'));const runGroup=['Fußball-Lauftraining','pilot'];
const groups=[runGroup,['Zusatztraining','fitness',[$('circuitSession')],''],['Einzelübungen','fitness',libraryNodes],['Fitnesstests','diagnostics'],['Reaktionstraining','reaction']];
const landing=document.createElement('div');landing.className='redesign-menu';tr.prepend(landing);const back=document.createElement('button');back.textContent='← Trainingsübersicht';back.className='redesign-back';tr.prepend(back);let selected=null;function show(g){if(busy())return;tr.classList.remove('clean-run-landing','clean-free');const runMenu=tr.querySelector('.clean-run-menu');if(runMenu)runMenu.hidden=true;selected=g;tr.dataset.trainingMode=g?.[1]||'';tr.querySelector('h2').textContent=g===groups[2]?'Übungen':g===groups[1]?'Zusatztraining':g===runGroup?'Lauftraining':'Tests und Training';back.textContent=g===groups[2]?'← Startseite':'← Übungen';landing.hidden=!!g;back.hidden=!g;picker.hidden=true;tr.classList.toggle('redesign-landing',!g);if(g){modes.find(b=>b.dataset.mode===g[1]).click();for(const e of children)e.hidden=g[1]==='fitness'&&!!g[2]&&!g[2].includes(e);if(g[1]==='fitness'&&g[2]?.includes($('circuitSession'))){$('pf-reset').click();$('pf-category').value=g[3]||'';$('pf-category').dispatchEvent(new Event('change')); }}window.scrollTo(0,0)}const extras=document.createElement('details');
const extrasTitle=document.createElement('summary');
extrasTitle.textContent='Tests und Reaktion';
extras.append(extrasTitle);
for(const [index,g] of groups.entries()){
  const b=document.createElement('button');
  b.textContent=g[0];
  const hint=document.createElement('small');
  hint.className='menu-hint';
  hint.textContent=['Antritt, Tempo und Ausdauer','Zusätzliche Fitnessprogramme','Übungen ansehen und lernen','Deine Leistung überprüfen','Schnell auf Signale reagieren'][index];
  b.append(hint);
  b.dataset.trainingEntry=g[1];
  b.onclick=()=>show(g);
  (index<3?landing:extras).append(b);
}
landing.append(extras);
back.onclick=()=>{if(busy())return;if(selected===groups[2])document.querySelector('[data-tab=home]').click();else show(groups[2]);};document.querySelector('[data-tab="training"]').addEventListener('click',()=>show(groups[2]));window.openLocalRun=()=>show(runGroup);window.openLocalExtra=()=>show(groups[1]);window.openLocalLibrary=()=>show(groups[2]);window.openLocalTrainingOverview=()=>show(null);show(null);
for(const e of $('development').children)e.hidden=true;
const p=$('profile'), name=$('player'), save=$('savePlayer'), goal=$('weekGoal');
const personal=document.createElement('section');personal.append(p.querySelector('.club-identity'),p.querySelector('label[for="player"]'),name,save);
const audio=$('profile-fitness-audio').closest('details');const data=$('backup-status').closest('details');const privacy=data.parentElement;const help=document.createElement('section');
help.innerHTML='<h3>Hilfe</h3><p>Trainingsdaten bleiben auf diesem Gerät. Lege regelmäßig eine Sicherung an.</p>';
const device=$('profile-device');help.append(device);const offline=data.querySelector('details');if(offline)help.append(offline);privacy.hidden=true;
for(const d of [audio,data]){const section=document.createElement('section');for(const child of [...d.children])if(child.tagName!=='SUMMARY')section.append(child);d.replaceWith(section);if(d===audio)window.cleanAudioSection=section;else window.cleanDataSection=section;}
const old=[...p.children];for(const e of old)e.hidden=true;
window.cleanAudioSection.prepend(FeatureHelp.create('audio'));window.cleanDataSection.prepend(FeatureHelp.create('backup'));p.append(personal,window.cleanAudioSection,window.cleanDataSection,help);
menu('profile',[{title:'Persönliche Daten',nodes:[personal]},{title:'Sprachführung',nodes:[window.cleanAudioSection]},{title:'Datensicherung',nodes:[window.cleanDataSection]},{title:'Hilfe',nodes:[help]}]);
const modeLabel=document.createElement('label');modeLabel.textContent='Umfang der Fitness-Ansagen';const modeSelect=document.createElement('select');for(const [value,text] of [['full','Ausführlich'],['compact','Kompakt'],['signals','Nur Zeitsignale']]){const option=document.createElement('option');option.value=value;option.textContent=text;modeSelect.append(option)}try{modeSelect.value=localStorage.getItem('fitnesslab-coach-mode')||'full'}catch{}modeSelect.onchange=()=>{try{localStorage.setItem('fitnesslab-coach-mode',modeSelect.value)}catch{}};modeLabel.append(modeSelect);window.cleanAudioSection.append(modeLabel);
const prefs=window.CoachVoicePreferences;
const voiceBox=document.createElement('section');voiceBox.innerHTML='<h3>Trainerstimme</h3><label>Deutsche Stimme<select></select></label><p class="muted"></p><label>Sprechgeschwindigkeit <output></output><input type="range" min="80" max="120" step="5"></label><label>Tonhöhe <output></output><input type="range" min="80" max="120" step="5"></label><button type="button">Stimme anhören</button><p role="status"></p>';
const vs=voiceBox.querySelector('select'), ranges=[...voiceBox.querySelectorAll('input')], outputs=[...voiceBox.querySelectorAll('output')], notes=voiceBox.querySelectorAll('p');
function refreshVoices(){const p=prefs.read();vs.replaceChildren(new Option('Automatisch (lokal bevorzugt)',''));for(const v of prefs.voices())vs.add(new Option(v.name+' · '+v.lang+(v.localService?' · lokal':' · ggf. online'),v.voiceURI));vs.value=[...vs.options].some(o=>o.value===p.uri)?p.uri:'';notes[0].textContent=vs.options.length===1?'Keine deutsche Stimme gemeldet. Die Systemstimme wird verwendet.':p.uri&&!vs.value?'Gespeicherte Stimme derzeit nicht verfügbar. Automatische Auswahl aktiv.':'Die verfügbaren Stimmen hängen vom Gerät ab.';}
const initial=prefs.read();ranges[0].value=initial.rate*100;ranges[1].value=initial.pitch*100;
function updateLabels(){ranges.forEach((r,i)=>outputs[i].textContent=r.value+' %')}
function storeVoice(){prefs.save({uri:vs.value,rate:Number(ranges[0].value)/100,pitch:Number(ranges[1].value)/100});updateLabels()}
vs.onchange=storeVoice;ranges.forEach(r=>r.oninput=storeVoice);refreshVoices();updateLabels();window.speechSynthesis?.addEventListener?.('voiceschanged',refreshVoices);
voiceBox.querySelector('button').onclick=()=>{if(busy())return;try{const synth=window.speechSynthesis;synth.cancel();const u=prefs.apply(new SpeechSynthesisUtterance('Bereit für dein Training? Heute arbeiten wir gemeinsam an deiner Entwicklung. Konzentriere dich auf die Bewegung. Du schaffst das!'));u.onend=()=>notes[1].textContent='Stimmtest beendet.';u.onerror=()=>notes[1].textContent='Sprachausgabe nicht verfügbar.';notes[1].textContent='Stimmtest gestartet.';synth.speak(u)}catch{notes[1].textContent='Sprachausgabe nicht verfügbar.'}};
const voiceSettings=document.createElement('details');const voiceSummary=document.createElement('summary');voiceSummary.textContent='Stimme und Sprechtempo';voiceSettings.append(voiceSummary,voiceBox);window.cleanAudioSection.append(voiceSettings);
const version=document.createElement('p');version.className='build-version';version.textContent='Fitness-Lab V'+document.querySelector('meta[name="fitnesslab-version"]').content;help.append(version);
})();
