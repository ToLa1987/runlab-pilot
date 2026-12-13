'use strict';

const AdaptiveRequirements = (() => {
  const matchingTests = {'FIT-002': 'squat', 'FIT-003': 'plank'};
  const dayMs = 86400000;

  function apply(plan, rows, now, diagnostics, adaptive) {
    if ((plan.context && plan.context !== 'normal') || plan.regionalAdjusted) return plan;
    const targets = {...plan.targets};
    let adjusted = false;

    for (const id of plan.ids) {
      const testId = matchingTests[id];
      if (!testId || !Number.isInteger(targets[id])) continue;
      const measurements = new Map();
      for (const row of Array.isArray(rows) ? rows : []) {
        if (row?.id !== testId || row.protocol !== 2 || row.method !== 'manual' ||
            row.variant !== 'standard') continue;
        const time = Date.parse(row.date);
        if (!Number.isFinite(time) || time > now || now - time >= 28 * dayMs) continue;
        try {
          diagnostics.record(testId, row.value, row.variant, row.date);
        } catch {
          continue;
        }
        const day = new Date(time).toISOString().slice(0, 10);
        const previous = measurements.get(day);
        measurements.set(day, Math.max(previous ?? 0, row.value));
      }
      const recent = [...measurements.keys()].sort().slice(-2).map(day => measurements.get(day));
      if (recent.length < 2 || recent.some(value => value >= targets[id])) continue;

      const rule = adaptive.rule(id);
      const target = Math.max(1, targets[id] - (rule.timed ? 2 : 1));
      adjusted ||= target < targets[id];
      targets[id] = target;
    }

    if (!adjusted) return plan;
    const seconds = plan.ids.reduce((sum, id) => sum + adaptive.estimate(adaptive.rule(id), targets[id]), 0);
    return {...plan, targets, seconds, cooldown: plan.cooldown + plan.seconds - seconds, profileAdjusted: true};
  }

  return {apply};
})();
if (typeof module !== 'undefined') module.exports = AdaptiveRequirements;
