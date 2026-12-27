const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const key = 'fitnesslab-adaptive-v1';
const storage = new Map();
let failWrites = false;
const plan = {
  ids: ['FIT-001', 'FIT-002'], seconds: 100, warmup: 180, cooldown: 120
};

function loadApp(trainingPlan = plan, rule = () => ({rest: 30})) {
  let now = 0;
  let reducedMotion = true;
  let nextInterval = 0;
  const intervals = new Map();
  const events = {};
  const elements = {};
  class Element {
    constructor() {
      this.children = [];
      this.dataset = {};
      this.style = {};
      this.classList = {add: (...names) => {this.className = [...new Set([...(this.className || "").split(/\s+/).filter(Boolean), ...names])].join(" ");}};
    }
    append(...children) { for(const child of children){this.children = this.children.filter(x=>x!==child); this.children.push(child);} }
    prepend(child) { this.children = this.children.filter(x=>x!==child); this.children.unshift(child); }
    replaceChildren() { this.children = []; }
    click() { if (!this.disabled) this.onclick?.(); }
    setAttribute(name, value) { this[name] = value; }
    addEventListener(name, callback) { this[name==='close'?'closeListener':name] = callback; }
    focus() {}
    showModal() { this.open = true; }
    close() { this.open = false; this.closeListener?.(); }
    remove() { for (const node of elements.home.descendants()) node.children = node.children.filter(child => child !== this); }
    get isConnected() { return [...elements.home.descendants()].includes(this); }
    querySelector(selector) {
      if(selector==="h3")return [...this.descendants()].find(child=>child.tag==="h3");
      if(selector===".exercise-alternatives")return [...this.descendants()].find(child=>child.className==="exercise-alternatives");
      assert.equal(selector, "button:disabled");
      return [...this.descendants()].find(child => child.tag === "button" && child.disabled);
    }
    *descendants() {
      for (const child of this.children) {
        yield child;
        yield* child.descendants();
      }
    }
  }
  const document = {
    hidden: false,
    body: elements.home ??= new Element(),
    createElement(tag) { return Object.assign(new Element(), { tag }); },
    getElementById(id) { return elements[id] ??= new Element(); },
    querySelector() { return new Element(); },
    addEventListener(name, callback) { events[name] = callback; }
  };
  let downloaded;
  let reloaded = false;
  const localStorage = {
    getItem: k => storage.get(k) ?? null,
    setItem(k, v) {
      if (failWrites) throw new Error('QuotaExceededError');
      storage.set(k, v);
    }
  };
  const ctx = vm.createContext({
    document, localStorage,
    FitnessBackup: require('./backup.js'),
    Blob: class Blob { constructor(parts) { this.text = parts.join(''); } },
    URL: { createObjectURL(blob) { downloaded = blob.text; return 'blob:test'; }, revokeObjectURL() {} },
    setTimeout() {},
    confirm: () => true,
    location: { reload() { reloaded = true; } },
    Event: class Event {},
    window: { matchMedia: () => ({ matches: reducedMotion }), dispatchEvent() {}, addEventListener(name, callback) { events[name] = callback; } },
    performance: { now: () => now },
    setInterval(callback) { intervals.set(++nextInterval, callback); return nextInterval; },
    clearInterval(id) { intervals.delete(id); },
    state: 'idle',
    tab() {},
    Date: class TestDate extends Date {
      constructor(...args) { super(...(args.length?args:['2026-12-02T12:00:00Z'])); }
    },
    DailyPlan: { ...require('./daily.js'), key: date => date.toISOString().slice(0,10) },
    Adaptive: { ...require('./adaptive.js'), select: p => p, weeklyPlan: () => ({...trainingPlan,focus:'Testschwerpunkt',weekday:2}), weekFocus:require('./adaptive.js').weekFocus, extension: () => ({...trainingPlan,ids:[trainingPlan.ids[0]],warmup:0,cooldown:0}), rule, value: () => 8, next: () => ({}) },
    Achievements: require('./achievements.js'),
    CleanEvaluation: require('./clean-evaluation.js'),
    CleanRun: require('./clean-run.js'), PersonalDailyCoach: require('./personal-daily-coach.js'),
    CleanContent: { motivation: () => '', knowledge: () => '' },
    PersonalMotivation: require('./personal-motivation.js'),
    SmartVoice: { create: () => ({ reset() {}, say() {} }), cues: () => [] },
    ExerciseCoaching: { profile: () => ({ technique:'Kurzer Technikhinweis', execution:'Ausführliche Anleitung' }), technique: () => '', intro: () => '', spokenIntro: () => '' },
    setFitnessImage() {},
    mountAnatomyLegend() {},
    fitnessExercises: trainingPlan.ids.map(id => [id, id]),
    crypto: { randomUUID: () => 'test-session' }
  });
  for (const file of ['backup-ui.js', 'guided-timer.js', 'session-feedback.js', 'training-knowledge.js', 'feature-help.js', 'challenges.js', 'result-ui.js', 'adaptive-ui.js']) {
    vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
    if(file==='feature-help.js')ctx.FeatureHelp=ctx.window.FeatureHelp;
  }
  const root = elements.home.children[0];
  return {
    click(label, parent = elements.home) {
      const button = [...parent.descendants()].find(child => child.tag === 'button' && (child.textContent === label || child.children.some(n => (n.className === 'effort-label' || n.className === 'plan-name-copy') && n.textContent === label)));
      assert.ok(button, label);
      button.click();
    },
    start(warmup=0,parent=elements.home) {
      this.click('Training starten',parent);
      assert.ok(this.contains('Bist du bereits aufgewärmt?'));
      assert.ok(!storage.get(key)||!JSON.parse(storage.get(key)).draft,'no draft before warmup choice');
      if(warmup){this.click('Nein');this.click('Ordentlich · 3 Min.');}
      else this.click('Ja · direkt starten');
    },
    enableAnimation() { reducedMotion = false; },
    finishAnimation() {
      const emblem = [...elements.home.descendants()].find(node => node.animationend);
      assert.ok(emblem);
      emblem.animationend();
    },
    advance(ms) { now += ms; for (const tick of [...intervals.values()]) tick(); },
    event(name, hidden = true) {
      if (name === 'visibilitychange') document.hidden = hidden;
      events[name]();
    },
    async importBackup(text) {
      elements['backup-file'] = { files: [{ size: text.length, text: async () => text }] };
      await elements['backup-import'].onclick();
      assert.equal(reloaded, true, elements['backup-status'].textContent);
    },
    get download() { return downloaded; },
    openExercise(id) { ctx.window.openFitnessExercise(id); },
    get choices() { return root.children.find(child => child.className === 'clean-choices'); },
    contains(label) { return [...elements.home.descendants()].some(child => child.textContent === label); },
    get nodes() { return [...root.descendants()]; },
    get display() { return [...root.descendants()].find(child => child.role === 'timer')?.textContent; }
  };
}

const draft = () => JSON.parse(storage.get(key)).draft;
let app = loadApp();
assert.ok(app.contains('Deine Trainingswoche'));
assert.equal(app.contains('Laufen'),true);
assert.ok(app.contains('Was trainierst du heute?'));
app.click('Körperfitness');
assert.ok(!storage.get(key)||!draft());
app.start(180);
assert.ok(app.contains('Das steht heute an'));
assert.ok(app.contains('FIT-001') && app.contains('8 Wdh.'));
assert.ok(app.contains('FIT-002') && app.contains('8 Wdh.'));
assert.equal(app.nodes.find(node=>node.tag==='details').open,false);
app.advance(12450);
app.event('pagehide');
assert.equal(draft().timer.remainingMs, 167550);
assert.equal(draft().activeMs, 12450);

app = loadApp();
app.click('Training fortsetzen');
assert.equal(app.display, '2:48');
assert.ok(app.contains('FIT-001') && app.contains('8 Wdh.'));
app.advance(30000);
assert.equal(app.display, '2:48');
app.click('Fortsetzen');
app.advance(1000);
app.click('Pause');
assert.equal(draft().timer.remainingMs, 166550);
app.click('Überspringen');
assert.equal(draft().timer, undefined);
app.click('Starten');
app.click('Übung geschafft');
assert.equal(draft().phase,'exercise');
for(let i=0;i<8;i++)app.advance(4000);
app.click('Übung geschafft');
app.advance(4500);
app.event('visibilitychange');
assert.equal(draft().timer.remainingMs, 25500);

app = loadApp();
app.click('Training fortsetzen');
assert.equal(app.display, '0:26');
app.click('Fortsetzen');
app.advance(25500);
assert.equal(draft().phase, 'exercise');
assert.equal(draft().index, 1);
assert.equal(draft().timer, undefined);

// Legacy saved plans still include a cooldown; restore that explicit old snapshot.
const oldCooldown=JSON.parse(storage.get(key));oldCooldown.draft.cooldown=120;
storage.set(key,JSON.stringify(oldCooldown));app=loadApp();app.click('Training fortsetzen');
app.click('Starten');
app.click('Übung geschafft');
assert.equal(draft().phase,'exercise');
for(let i=0;i<8;i++)app.advance(4000);
app.click('Übung geschafft');
app.advance(1100);
app.event('pagehide');
assert.equal(draft().timer.remainingMs, 118900);
app = loadApp();
app.click('Training fortsetzen');
assert.equal(app.display, '1:59');

const legacy = JSON.parse(storage.get(key));
delete legacy.draft.timer;
storage.set(key, JSON.stringify(legacy));
app = loadApp();
app.click('Training fortsetzen');
assert.equal(app.display, '2:00');
app.click('Timer starten');
assert.equal(draft().timer.remainingMs, 120000);
app.advance(5100);
assert.equal(draft().timer.remainingMs, 114900);
app = loadApp();
app.click('Training fortsetzen');
assert.equal(app.display, '1:55');

failWrites = true;
app.click('Training abschließen');
assert.equal(JSON.parse(storage.get(key)).sessions.length, 0);
failWrites = false;
app.enableAnimation();
app.click('Erneut speichern');
const saved = JSON.parse(storage.get(key));
assert.equal(saved.draft, null);
assert.equal(saved.sessions.length, 1);
assert.equal(saved.sessions[0].done, 2);
assert.equal(saved.sessions[0].finishedPlan, true);
assert.equal(saved.sessions[0].total, 2);
assert.equal(saved.sessions[0].answers.length, 2);
assert.ok(!app.contains('Training geschafft!'));
app.finishAnimation();
assert.ok(app.contains('Training geschafft!'));
assert.ok(app.contains('Ergebnis gespeichert.'));
assert.ok(!app.contains('Wie anstrengend war dein Training?'));
const resultGrid = app.nodes.find(node => (node.className || '').split(' ').includes('shared-result-metrics'));
assert.ok(resultGrid, 'Gemeinsames Kennzahlenfeld fehlt');
function resultMetric(label) {
  const cell = resultGrid.children.find(node => node.children[0].children.some(child => child.tag === 'span' && child.textContent === label));
  assert.ok(cell, 'Kennzahl fehlt: ' + label);
  return String(cell.children[0].children.find(child => child.tag === 'strong')?.textContent);
}
assert.equal(resultMetric('Übungen'), '2');
assert.equal(resultMetric('Abschlussquote'), '100 %');
assert.ok(app.contains('Aktive Trainingszeit'));
app.click('Zur Startseite');
app.click('Genau richtig');
assert.equal(JSON.parse(storage.get(key)).sessions[0].sessionEffort, undefined);
app.click('Weiter');
assert.equal(JSON.parse(storage.get(key)).sessions[0].sessionEffort,3);
app = loadApp();
assert.equal(JSON.parse(storage.get(key)).sessions.length, 1);
assert.equal(draft(), null);
assert.ok(app.contains('Deine Trainingswoche'));
console.log('Adaptive UI: phased timer persistence across reloads passed');

// Use the production rules for a two-sided hold and a one-sided hold.
const adaptive = require('./adaptive.js');
const timedPlan = { ...plan, ids: ['FIT-006', 'FIT-003'], warmup: 0, cooldown: 0 };
const loadTimed = () => loadApp(timedPlan, adaptive.rule);
storage.clear();
app = loadTimed();
app.start();
assert.ok(app.contains('Erste Seite'));
app.click('Übung geschafft');
assert.equal(draft().done, 0);
app.click('Starten');
app.advance(2100);
app.click('Pause');
assert.equal(draft().timer.remainingMs, 5900);
app = loadTimed();
app.click('Training fortsetzen');
assert.ok(app.contains('Erste Seite'));
assert.equal(app.display, '0:06');
app.click('Fortsetzen');
app.advance(5900);
assert.deepEqual(draft().timer, {phase: 'exercise', index: 0, side: 2, remainingMs: 8000});

app = loadTimed();
app.click('Training fortsetzen');
assert.ok(app.contains('Zweite Seite'));
app.click('Starten');
app.advance(3250);
app.event('visibilitychange');
assert.equal(draft().timer.remainingMs, 4750);
assert.ok(app.contains('Fortsetzen'));
assert.equal(app.display, '0:05');
app.event('visibilitychange', false);
app.advance(9000);
assert.equal(app.display, '0:05');
assert.equal(draft().timer.remainingMs, 4750);

app = loadTimed();
app.click('Training fortsetzen');
assert.ok(app.contains('Zweite Seite'));
assert.equal(app.display, '0:05');
app.advance(20000);
assert.equal(app.display, '0:05');
assert.equal(draft().activeMs, 11250);
app.click('Fortsetzen');
app.advance(4750);
assert.equal(draft().timer.remainingMs, 0);
assert.equal(draft().done, 0);

app = loadTimed();
app.click('Training fortsetzen');
assert.ok(app.contains('Zweite Seite'));
assert.ok(app.contains('Zeit abgelaufen. Bestätige deinen Abschluss.'));
assert.equal(app.display, undefined);
app.click('Übung geschafft');
assert.equal(draft().done, 1);
assert.equal(draft().index, 1);
assert.equal(draft().timer.phase, 'rest');
app.advance(adaptive.rule('FIT-006').rest * 1000);

app.click('Starten');
app.advance(1200);
app.event('pagehide');
app = loadTimed();
app.click('Training fortsetzen');
assert.equal(app.display, '0:07');
app.click('Fortsetzen');
app.advance(6800);
app = loadTimed();
app.click('Training fortsetzen');
assert.ok(app.contains('Zeit abgelaufen. Bestätige deinen Abschluss.'));
app.click('Übung geschafft');
const timedSaved = JSON.parse(storage.get(key));
assert.equal(timedSaved.draft, null);
assert.equal(timedSaved.sessions.length, 1);
assert.deepEqual(timedSaved.sessions[0].answers.map(answer => answer.id), timedPlan.ids);

storage.clear();
app = loadTimed();
app.start();
app.click('Starten');
app.advance(1300);
app.click('Überspringen');
assert.equal(draft().index, 1);
assert.equal(draft().timer, undefined);
app = loadTimed();
app.click('Training fortsetzen');
assert.equal(app.display, '0:08');
assert.ok(app.contains('Starten'));
app.click('Starten');
app.advance(5250);
assert.deepEqual(draft().timer, {phase: 'exercise', index: 1, side: 1, remainingMs: 2750});
app = loadTimed();
app.click('Training fortsetzen');
assert.equal(app.display, '0:03');
assert.ok(app.contains('Fortsetzen'));
console.log('Adaptive UI: timed sides, reload, completion and skip passed');

// Export via the adaptive UI and import into a separate empty test store.
storage.clear();
app = loadTimed();
app.start();
app.click('Starten');
app.advance(8000);
assert.equal(draft().timer.side,2);
app.advance(3250);
app.click('Pause');
app = loadTimed();
assert.ok(app.contains('Unterbrochenes Training'));
app.click('Datensicherung herunterladen');
const backup = app.download;
assert.equal(JSON.parse(JSON.parse(backup).data[key]).draft.timer.remainingMs, 4750);
storage.clear();
async function verifyImportedBackup(){
  await loadTimed().importBackup(backup);
  app = loadTimed();
  app.click('Training fortsetzen');
  assert.ok(app.contains('Zweite Seite'));
  assert.equal(app.display, '0:05');
  app.click('Fortsetzen');
  app.advance(4750);
  assert.ok(app.contains('Zeit abgelaufen. Bestätige deinen Abschluss.'));
  console.log('Adaptive UI: download and restore of a paused second side passed');

  storage.clear();
  app = loadTimed();
  app.openExercise('FIT-003');
  assert.equal(draft(),null);
  assert.ok(app.contains('Zurück') && app.contains('Starten'));
  app.click('Zurück');assert.equal(draft(),null);
  app.openExercise('FIT-003');app.click('Starten');
  assert.equal(draft().kind,'single');
  assert.ok(app.contains('Ausführliche Anleitung'));
  assert.equal(app.nodes.find(node=>node.textContent==='Übung geschafft').hidden,true);
  assert.deepEqual(draft().ids,['FIT-003']);
  app.advance(8000);
  assert.equal(app.nodes.find(node=>node.textContent==='Übung geschafft').hidden,false);
  app.click('Übung geschafft');
  assert.equal(JSON.parse(storage.get(key)).sessions[0].kind,'single');

  app = loadTimed();
  app.start();
  app.click('Überspringen');
  app.click('Starten');
  app.advance(8000);
  app.click('Übung geschafft');
  app.click('Zur Startseite');
  app.click('Überspringen');
  app.click('Weitere 5 Minuten');
  app.click('Zusatzübungen starten');app.click('Ja · direkt starten');
  assert.equal(draft().kind,'extension');
  assert.equal(draft().ids.length,1);
  app.click('Starten');
  app.advance(8000);
  app.click("Übung geschafft");
  assert.equal(draft().timer.side,2);
  app.advance(8000);
  app.click("Übung geschafft");
  app.click('Zur Startseite');
  app.click('Überspringen');
  app = loadTimed();
  assert.ok(app.contains('Hast du noch Lust weiterzutrainieren?'));
  app.click('Weitere 15 Minuten');
  app.click('Zusatzübungen starten');app.click('Ja · direkt starten');
  assert.equal(draft().kind,'extension');
  console.log('Adaptive UI: free exercise and daily extension passed');

  storage.clear();
  const answer=value=>({id:'FIT-003',feedback:'right',confirmed:true,value});
  storage.set(key,JSON.stringify({levels:{},sessions:[
    {date:'2026-12-02',done:1,finishedPlan:true,answers:[answer(12)]},
    {date:'2026-12-01',done:1,finishedPlan:false,answers:[]},
    {date:'2026-11-29',done:1,answers:[answer(10)]}
  ]}));
  storage.set('runlab-history',JSON.stringify([{started:'2026-11-30T12:00:00Z',seconds:120}]));
  storage.set('athletilab-fitness-history',JSON.stringify([{started:'2026-12-01T12:00:00Z',status:'completed'}]));
  app=loadApp(timedPlan,id=>({...adaptive.rule(id),eligible:true}));
  assert.ok(app.nodes.some(n=>typeof n.textContent==='string'&&n.textContent.endsWith('2 aktive Tage · 0 Läufe')));
  assert.ok(!app.contains('Bestätigte Übungsvorgabe: FIT-003: 10 → 12 Sek.'));
  assert.equal(app.contains('Laufen'),true);
  console.log('Adaptive UI: compact weekly progress and personal improvement passed');

  storage.clear();
  storage.set('fitnesslab-daily-settings',JSON.stringify(['free','free','rest','free','free','free','free']));
  storage.set('fitnesslab-daily-overrides',JSON.stringify({'2026-12-02':'match'}));
  app=loadTimed();
  assert.ok(!app.contains('7-Tage-Plan'));
  assert.ok(!app.contains('Mittwoch · Beweglichkeit und Regeneration'));
  assert.ok(app.contains('Training starten'));
  assert.equal(app.contains('Ruhetag'),false);
  app.start();
  assert.ok(!app.contains('Vorgabe zu schwer'));
  app.click('Überspringen');
  assert.equal(draft().done,0);
  assert.equal(draft().answers[0].feedback,'skip');
  assert.equal(draft().phase,'exercise');
  console.log('Adaptive UI: fixed weekly plan remains available regardless of calendar settings');
}
verifyImportedBackup().then(()=>{
// Home hierarchy: direct start, visible scope, secondary actions collapsed.
storage.clear();
app=loadApp();
assert.ok(app.nodes.some(n=>n.className==='plan-visual daily-timeline'));
for(const label of ['Aufwärmen','Hauptteil','Abschluss']){
  const preview=app.nodes.find(n=>n.tag==='details'&&n.children.some(c=>c.tag==='summary'&&c.children.some(item=>item.textContent===label)));
  assert.ok(preview,label);
  assert.notEqual(preview.open,true,label);
}
assert.ok(app.contains('Training starten'));
assert.ok(app.contains('Deine Trainingswoche'));
assert.equal(app.nodes.find(n=>n.className==='today-plan').hidden,true);
app.click('Körperfitness');
assert.equal(app.nodes.find(n=>n.className==='today-plan').hidden,false);
app.start();
app=loadApp();
assert.ok(app.contains('Training fortsetzen'));
const options=app.nodes.find(n=>n.tag==='details'&&n.children.some(c=>c.textContent==='Weitere Optionen'));
assert.ok(options&&!options.open);
assert.ok([...options.descendants()].some(n=>n.textContent==='Training beenden'));
assert.ok([...options.descendants()].some(n=>n.textContent==='Datensicherung herunterladen'));
console.log('Home hierarchy checks passed');
storage.clear();
app=loadApp({...plan,ids:['FIT-001','FIT-001'],warmup:0});
app.start();
const oldSkip=app.nodes.find(n=>n.textContent==='Überspringen');
oldSkip.click();
assert.equal(draft().index,1);
oldSkip.click();
assert.equal(draft().index,1);
console.log('Stale confirmation cannot advance repeated exercise');
storage.clear();
app=loadApp({...plan,warmup:0});
app.start();
app.click('Starten');
app.advance(2000);
app.event('visibilitychange');
assert.equal(draft().activeMs,2000);
app.event('visibilitychange',false);
app.advance(30000);
app.click('Übung geschafft');
assert.equal(draft().done,0);
app.click('Fortsetzen');
for(let i=0;i<8;i++)app.advance(4000);
app.click('Übung geschafft');
assert.equal(draft().done,1);
assert.equal(draft().activeMs,34000);
console.log('Repetition exercise explicit restart passed');

storage.clear();
app=loadApp({...plan,warmup:0});
app.start();
app.click('Starten');
app.click('Übung geschafft');
assert.equal(draft().phase,'exercise');
for(let i=0;i<8;i++)app.advance(4000);
app.click('Übung geschafft');
assert.equal(draft().phase,'rest');
const oldRest=app.nodes.find(n=>n.textContent==='Überspringen');
oldRest.click();
assert.equal(draft().phase,'exercise');
app.click('Starten');
oldRest.click();
assert.equal(draft().index,1);
assert.ok(app.contains('Pause'));assert.equal(draft().repProgress.index,1);
console.log('Stale rest skip cannot restart active exercise');

storage.clear();
app=loadApp({...plan,warmup:0});
app.start();
app.click('Starten');
app.advance(4000);
assert.ok(app.contains('1 / 8 Wdh.'));
app.click('Pause');
app.advance(20000);
assert.ok(app.contains('1 / 8 Wdh.'));
app.click('Fortsetzen');
for(let i=0;i<7;i++)app.advance(4000);
app.click('Übung geschafft');
assert.equal(draft().done,1);
assert.equal(draft().activeMs,32000);
console.log('Manual pause and resume preserve repetitions and active time');

storage.clear();
app=loadApp({...plan,warmup:0});
app.start();
app.click('Starten');
app.advance(4000);
app.click('Pause');
assert.equal(draft().repProgress.rep,1);
app=loadApp({...plan,warmup:0});
app.click('Training fortsetzen');
assert.ok(app.contains('1 / 8 Wdh.'));
app.click('Fortsetzen');
for(let i=0;i<7;i++)app.advance(4000);
app.click('Übung geschafft');
assert.equal(draft().done,1);
assert.equal(draft().activeMs,32000);
console.log('Repetition progress survives full reload');

storage.clear();
app=loadApp();
app.click('Körperfitness');
const dailyCard=app.nodes.find(n=>n.className==='today-plan');
app.click('FIT-001',dailyCard);
assert.ok(app.nodes.some(n=>n.tag==='dialog'&&n.open));
app.click('Zurück zum Trainingsplan');
assert.equal(app.nodes.some(n=>n.tag==='dialog'),false);
assert.equal(dailyCard.hidden,false);
app.start(180,dailyCard);
assert.equal(draft().phase,'warmup');
console.log('Plan preview returns to the same plan and preserves its Start action');




}).catch(error=>{
  console.error(error);
  process.exitCode = 1;
});


