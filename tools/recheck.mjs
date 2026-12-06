// Re-applies the data checks of checks.mjs to a finished run's scored.jsonl without reading its proposals again: the evaluation database keeps only the
// newest run, so rescore.mjs cannot be repeated for an older one. The catalog is the same in every run (same dump), read from angi_eval_v40.
// A claim problem is dropped only when the claim's full dish name (a name with a dot such as "Sản X.O", cut at the dot by the old parser) is a catalog
// dish with that price. Writes scored.jsonl (the old file is kept as scored.before-recheck.jsonl) and prints the new pass count.
//   node recheck.mjs <runId>
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { makeChecks } from './checks.mjs';
const runId = process.argv[2], dir = `E:/ANGI-Agent-Eval/runs/${runId}`;
const sql = q => execFileSync('docker', ['exec', 'angi-eval-pg', 'psql', '-U', 'postgres', '-d', 'angi_eval_v40', '-At', '-c', q], { encoding: 'utf8', maxBuffer: 64 << 20 }).trim();
const catalog = JSON.parse(sql("select coalesce(json_agg(json_build_object('id',d.id,'name',d.name,'price',d.price,'restaurant',r.name,'lat',r.latitude,'lng',r.longitude,'ward',r.ward,'likes',d.like_count-d.dislike_count,'tags',(select coalesce(json_agg(t.code),'[]') from core.dish_tags x join core.tags t on t.id=x.tag_id where x.dish_id=d.id))),'[]') from core.dishes d join core.restaurants r on r.id=d.restaurant_id"));
const checks = makeChecks(catalog);
const norm = s => (s || '').normalize('NFC').toLowerCase().trim();
const dotted = catalog.filter(d => /\.[A-ZÀ-Ỹ]/u.test(d.name));
const src = fs.existsSync(`${dir}/scored.before-recheck.jsonl`) ? `${dir}/scored.before-recheck.jsonl` : `${dir}/scored.jsonl`;
if (src.endsWith('/scored.jsonl')) fs.copyFileSync(src, `${dir}/scored.before-recheck.jsonl`);
const rows = fs.readFileSync(`${dir}/scored.before-recheck.jsonl`, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
let passed = 0;
const out = rows.map(r => {
  const data = checks(r);
  const reply = r.turns.map(t => t.reply).join('\n');
  const problems = (r.problems || []).filter(p => !p.startsWith('check ')).filter(p => {
    const m = p.match(/unverified dish claim "(.+)" (\d+)/); if (!m) return true;
    // "o" from "Sản X.O": keep the problem unless a dotted catalog name ending in that word, with that price, is in the reply.
    return !dotted.some(d => norm(d.name).endsWith(norm(m[1])) && Number(d.price) === Number(m[2]) && reply.includes(d.name));
  }).concat(data.filter(c => !c.pass).map(c => `check ${c.tag}: ${c.note}`));
  const row = { ...r, dataChecks: data, problems, passed: problems.length === 0 };
  if (row.passed) passed++;
  return row;
});
fs.writeFileSync(`${dir}/scored.jsonl`, out.map(r => JSON.stringify(r)).join('\n') + '\n');
console.log(`${runId}: ${passed}/${out.length}`);
for (const r of out.filter(r => !r.passed)) console.log(`  r${r.repeat} ${r.scenario}: ${r.problems.join('; ').slice(0, 160)}`);
