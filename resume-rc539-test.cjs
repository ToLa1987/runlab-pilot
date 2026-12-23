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
      const button = [...parent.descendants()].find(child => child.tag === 'button' && (child.textContent === label || child.children.some(n => n.className === 'effort-label' && n.textContent === label)));
      assert.ok(button, label);
      button.click();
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

const draft=()=>JSON.parse(storage.get(key)).draft;
const adaptive=require('./adaptive.js');
const timedPlan={...plan,ids:['FIT-006','FIT-003'],warmup:0,cooldown:0};
const load=()=>loadApp(timedPlan,adaptive.rule);
let app=load();
app.click('Training starten');
app.click('Ja · direkt starten');
app.click('Übung starten');
app.advance(2100);app.event('pagehide');
assert.equal(draft().timer.remainingMs,5900);
app=load();app.click('Training fortsetzen');app.click('Fortsetzen');app.advance(5900);
assert.equal(draft().timer.side,2);
app.advance(3250);app.event('pagehide');
assert.equal(draft().timer.remainingMs,4750);
app=load();app.click('Training fortsetzen');assert.ok(app.contains('Zweite Seite'));app.advance(9000);assert.equal(draft().timer.remainingMs,4750);
app.click('Fortsetzen');app.advance(4750);assert.equal(draft().timer.remainingMs,0);app.click('Übung geschafft');assert.equal(draft().done,1);assert.equal(draft().index,1);
console.log('Timed automatic side switch and reload PASS');
storage.clear();
const repPlan={...timedPlan,ids:['FIT-004']};const loadRep=()=>loadApp(repPlan,adaptive.rule);
app=loadRep();app.click('Training starten');app.click('Ja · direkt starten');app.click('Starten');
for(let i=0;i<8;i++)app.advance(4000);
assert.equal(draft().repProgress.side,2);assert.equal(draft().repProgress.rep,0);
app.advance(4000);app.event('pagehide');assert.equal(draft().repProgress.rep,1);
app=loadRep();app.click('Training fortsetzen');assert.ok(app.contains('1 / 8 Wdh. · Seite 2'));app.click('Fortsetzen');for(let i=0;i<7;i++)app.advance(4000);app.click('Übung geschafft');assert.equal(draft(),null);console.log('Repetition automatic side switch and reload PASS');
