(()=>{
 const training=document.getElementById('training'); if(!training)return;
 const panel=document.createElement('section'); panel.className='football-analysis-setup redesign-menu'; panel.hidden=true;
 panel.innerHTML=`<p class="eyebrow">SPIEL & ANALYSE</p><h2>Fußball aufzeichnen</h2><p>Zeichne dein Spiel oder Training auf und erhalte anschließend deine Fußballanalyse.</p><label>Einsatzart<select id="fa-kind"><option value="match">Spiel</option><option value="training" selected>Mannschaftstraining</option><option value="small-sided">Spielform</option><option value="other">Sonstiges</option></select></label><label>Position (optional)<select id="fa-position"><option value="">Keine Angabe</option><option>Torwart</option><option>Innenverteidigung</option><option>Außenverteidigung</option><option>Defensives Mittelfeld</option><option>Zentrales/offensives Mittelfeld</option><option>Außen</option><option>Sturm</option></select></label><div class="rp-start-bar"><button type="button" class="rp-back" id="fa-back">Zurück</button><button type="button" id="fa-start">Aufzeichnung starten</button></div>`;
 training.prepend(panel);
 function hideOthers(){for(const c of [...training.children])if(c!==panel)c.hidden=true;panel.hidden=false;training.classList.remove('clean-run-landing','clean-free','clean-guided-preview');window.scrollTo?.(0,0)}
 function home(){panel.hidden=true;document.querySelector('[data-tab="home"]')?.click()}
 window.openFootballAnalysis=()=>{if(window.fitnessBusy?.())return;document.querySelector('[data-tab="training"]')?.click();hideOthers()};
 panel.querySelector('#fa-back').onclick=home;
 panel.querySelector('#fa-start').onclick=()=>{const context={kind:panel.querySelector('#fa-kind').value,position:panel.querySelector('#fa-position').value};panel.hidden=true;window.openFootballAnalysisRecorder?.();window.startFootballAnalysisRun?.(context)};
})();
