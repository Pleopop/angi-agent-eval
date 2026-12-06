// Per original scenario result for merged conversations (turns carry "seg"), plus whole-scenario result for the others.
// usage: node segments.mjs <runId>  -> prints a table and writes runs/<runId>/segments.json
import fs from 'node:fs';
const runId = process.argv[2], dir = `E:/ANGI-Agent-Eval/runs/${runId}`;
const rows = fs.readFileSync(`${dir}/scored.jsonl`, 'utf8').trim().split('\n').map(JSON.parse);
const out = [];
for (const r of rows) {
  const segs = [...new Set(r.turns.map(t => t.seg).filter(Boolean))];
  if (!segs.length) { out.push({ version: r.version, repeat: r.repeat, scenario: r.scenario, pass: !!r.passed, why: r.passed ? [] : [...r.problems, ...(r.checks || []).filter(c => !c.pass).map(c => `${c.tag}: ${c.note}`)] }); continue; }
  for (const seg of segs) {
    const why = [...(r.segProblems?.[seg] || [])];
    for (const t of r.turns.filter(t => t.seg === seg && !t.ok)) why.push(`turn ${t.turn}: HTTP ${t.http} ${t.errorCode || ''}`.trim());
    for (const c of (r.checks || []).filter(c => c.seg === seg && !c.pass)) why.push(`${c.tag}: ${c.note}`);
    out.push({ version: r.version, repeat: r.repeat, scenario: seg, parent: r.scenario, pass: why.length === 0, why });
  }
}
fs.writeFileSync(`${dir}/segments.json`, JSON.stringify(out, null, 1));
const by = {}; for (const o of out) { const b = by[`${o.version} r${o.repeat}`] ??= [0, 0]; b[1]++; if (o.pass) b[0]++; }
for (const [k, [p, n]] of Object.entries(by)) console.log(`${k}: ${p}/${n} passed`);
for (const o of out.filter(o => !o.pass)) console.log(`FAIL ${o.version} r${o.repeat} ${o.scenario}: ${o.why.join(' | ').slice(0, 300)}`);
