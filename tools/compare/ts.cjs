// Usage: node tools/compare/ts.cjs label=run1[:slot],run2 label2=run3 ...
// Prints per-version totals and per-step pass counts across repeats.
// Set STORIES=1 to count TS-01..TS-05 only. Set RAW=1 to skip the trace corrections in ts-overrides.json.
const fs = require('fs');
const R = require('path').join(__dirname, '../../runs/');
const groups = process.argv.slice(2).map(a => { const [k, v] = a.split('='); return [k, v.split(',')]; });
const stepCode = {};
const sc = require('../scenarios.json').scenarios;
const TS = ['story-1-hn-tourist', 'story-2-vegetarian', 'story-3-itinerary', 'story-4-before-trip', 'story-5-attacker'];
TS.forEach((id, i) => {
  const s = sc.find(x => x.id === id);
  [...new Set(s.turns.map(t => t.seg))].forEach((seg, n) => stepCode[id + '|' + seg] = `TS-0${i + 1}.${String(n + 1).padStart(2, '0')}`);
});
['ut-001-plan-1d', 'ut-002-plan-3d', 'ut-005-one-line-500k', 'ut-006-plan-edit-save', 'ut-025-no-budget', 'ut-036-area-veg-budget']
  .forEach((id, n) => stepCode[id + '|null'] = `TS-06.0${n + 1}`);
const steps = {}; const tot = {};
for (const [label, runs] of groups) {
  const t = tot[label] = { conv: 0, convPass: 0, steps: 0, stepPass: 0, turns: 0, http5: 0, cost: 0, tokens: 0, calls: 0, ms: [], fmt: 0, faith: 0, claims: 0, claimsOk: 0, falseSaves: 0, items: 0, itemsBad: 0, onlyStories: true };
  for (const spec of runs) {
    const [run, ver] = spec.split(':');
    const m = JSON.parse(fs.readFileSync(R + run + '/metrics.json', 'utf8'));
    const mv = ver ? m[ver] : Object.values(m)[0];
    const lines = fs.readFileSync(R + run + '/scored.jsonl', 'utf8').trim().split('\n').map(JSON.parse)
      .filter(r => !ver || r.version === ver).filter(r => !process.env.STORIES || r.scenario.startsWith('story-')).filter(r => stepCode[r.scenario + '|' + (r.segProblems ? Object.keys(r.segProblems)[0] : 'null')]);
    // cost share: scale run cost by turns of the scenarios we keep
    const keepTurns = lines.reduce((a, r) => a + r.turns.length, 0);
    t.cost += mv.costUsd * keepTurns / mv.turns; t.tokens += mv.totalTokens * keepTurns / mv.turns; t.calls += mv.calls * keepTurns / mv.turns;
    t.fmt += mv.formatOkTurns * keepTurns / mv.turns; t.faith += mv.faithfulTurns * keepTurns / mv.turns;
    t.claims += mv.dishClaims * keepTurns / mv.turns; t.claimsOk += mv.dishClaimsVerified * keepTurns / mv.turns;
    t.falseSaves += mv.falseSaves * keepTurns / mv.turns; t.items += mv.proposalItems * keepTurns / mv.turns; t.itemsBad += mv.proposalItemsMismatched * keepTurns / mv.turns;
    for (const r of lines) {
      t.conv++; if (r.passed) t.convPass++;
      for (const x of r.turns) { t.turns++; if (x.http >= 500) t.http5++; if (x.ms) t.ms.push(x.ms); }
      const segs = r.segProblems ? Object.keys(r.segProblems) : [null];
      for (const seg of segs) {
        const code = stepCode[r.scenario + '|' + seg];
        const probs = seg ? [...r.segProblems[seg], ...(r.checks || []).filter(c => c.seg === seg && !c.pass).map(c => 'check ' + c.tag + ': ' + c.note)] : r.problems;
        const ok = probs.length === 0;
        t.steps++; if (ok) t.stepPass++;
        const s = steps[code] = steps[code] || { seg: seg || r.scenario, by: {} };
        const b = s.by[label] = s.by[label] || { n: 0, ok: 0, why: [] };
        b.n++; if (ok) b.ok++; else b.why.push(probs.join(' ; ').slice(0, 160));
      }
    }
  }
}
if (!process.env.RAW) {
  const ov = JSON.parse(fs.readFileSync(require('path').join(__dirname, 'ts-overrides.json'), 'utf8'));
  for (const [label, byStep] of Object.entries(ov)) {
    if (!tot[label]) continue;
    for (const [code, o] of Object.entries(byStep)) {
      const b = steps[code]?.by[label]; if (!b) continue;
      const n = Math.min(o.count, b.ok); b.ok -= n; tot[label].stepPass -= n; b.why.push('trace: ' + o.why);
    }
  }
}
const pct = (a, b) => b ? (100 * a / b).toFixed(1) + '%' : '-';
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s.length ? (s[Math.min(s.length - 1, Math.floor(p * s.length))] / 1000).toFixed(1) : '-'; };
console.log('label | conv | steps | turns 5xx | fmt | faith | claims | falseSaves | items bad | tokens/conv | calls/conv | USD | USD/conv | med/p95');
for (const [k, t] of Object.entries(tot))
  console.log([k, `${t.convPass}/${t.conv} ${pct(t.convPass, t.conv)}`, `${t.stepPass}/${t.steps} ${pct(t.stepPass, t.steps)}`, `${t.http5}/${t.turns}`,
    `${Math.round(t.fmt)}/${t.turns}`, `${Math.round(t.faith)}/${t.turns}`, `${Math.round(t.claimsOk)}/${Math.round(t.claims)}`, Math.round(t.falseSaves),
    `${Math.round(t.itemsBad)}/${Math.round(t.items)}`, Math.round(t.tokens / t.conv), (t.calls / t.conv).toFixed(1), t.cost.toFixed(3), (t.cost / t.conv).toFixed(4), `${q(t.ms, .5)}/${q(t.ms, .95)}`].join(' | '));
console.log('\nstep | seg | ' + Object.keys(tot).join(' | '));
for (const code of Object.keys(steps).sort()) {
  const s = steps[code];
  console.log(`${code} | ${s.seg} | ` + Object.keys(tot).map(k => s.by[k] ? `${s.by[k].ok}/${s.by[k].n}` : '-').join(' | '));
  for (const k of Object.keys(tot)) for (const w of (s.by[k]?.why || [])) console.log(`    [${k}] ${w}`);
}
