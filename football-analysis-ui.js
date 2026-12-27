(()=>{
 const training=document.getElementById('training'); if(!training)return;
 const panel=document.createElement('section'); panel.className='football-analysis-setup redesign-menu'; panel.hidden=true;
 panel.innerHTML=`<p class="eyebrow">SPIEL & ANALYSE</p><h2>Fußball aufzeichnen</h2><p>Wähle deinen Einsatz und starte die Aufzeichnung.</p><fieldset class="fa-choice"><legend>Was steht an?</legend><label class="fa-select-label">Einsatzart<select id="fa-kind"><option value="match">Spiel</option><option value="training" selected>Mannschaftstraining</option><option value="small-sided">Spielform</option><option value="other">Sonstiges</option></select></label><div class="fa-kind-grid" role="group" aria-label="Einsatzart"></div></fieldset><label>Position (optional)<select id="fa-position"><option value="">Keine Angabe</option><option>Torwart</option><option>Innenverteidigung</option><option>Außenverteidigung</option><option>Defensives Mittelfeld</option><option>Zentrales/offensives Mittelfeld</option><option>Außen</option><option>Sturm</option></select></label><details class="fa-info"><summary>Was wird gemessen?</summary><p>Spielzeit, Strecke, Geschwindigkeit und Bewegungsprofil. GPS-Werte sind Schätzungen. Bei gesperrtem Bildschirm kann die Aufzeichnung unterbrochen werden.</p><p>Im Spiel nur ein sicher befestigtes und ausdrücklich erlaubtes Gerät verwenden. Kein Smartphone lose am Körper tragen.</p></details><div class="rp-start-bar"><button type="button" class="rp-back" id="fa-back">Zurück</button><button type="button" id="fa-start">Aufzeichnung starten</button></div>`;
 training.prepend(panel);
 const kind=panel.querySelector('#fa-kind'), grid=panel.querySelector('.fa-kind-grid');
 const choices=[['match','Spiel'],['training','Mannschaftstraining'],['small-sided','Spielform'],['other','Sonstiges']];
 function syncKind(){for(const b of grid.children){const input=b.querySelector('input');input.checked=input.value===kind.value;}}
 for(const [value,label] of choices){const b=document.createElement('label');b.className='fa-kind-option';const input=document.createElement('input');input.type='radio';input.name='fa-kind-choice';input.value=value;const text=document.createElement('span');text.textContent=label;if(value==='training'){text.replaceChildren(document.createTextNode('Mannschafts'),document.createElement('wbr'),document.createTextNode('training'));}input.addEventListener('change',()=>{if(input.checked){kind.value=value;syncKind()}});b.append(input,text);grid.append(b)}
 kind.addEventListener('change',syncKind);syncKind();panel.querySelector('.fa-select-label').hidden=true;

 function hideOthers(){for(const c of [...training.children])if(c!==panel)c.hidden=true;panel.hidden=false;training.classList.remove('clean-run-landing','clean-free','clean-guided-preview');window.scrollTo?.(0,0)}
 function home(){panel.hidden=true;document.querySelector('[data-tab="home"]')?.click()}
 window.openFootballAnalysis=()=>{if(window.fitnessBusy?.())return;document.querySelector('[data-tab="training"]')?.click();hideOthers()};
 panel.querySelector('#fa-back').onclick=home;
 panel.querySelector('#fa-start').onclick=()=>{const context={kind:panel.querySelector('#fa-kind').value,position:panel.querySelector('#fa-position').value};panel.hidden=true;window.openFootballAnalysisRecorder?.();window.startFootballAnalysisRun?.(context)};
})();
