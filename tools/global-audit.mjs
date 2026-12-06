// Applies only the global checks (noRepeat, placeMatch) of checks.mjs to an old run's stored snapshots, to see what the old scoring missed (2026-12-04).
import fs from 'fs'; import { execFileSync } from 'child_process'; import { makeChecks } from './checks.mjs';
const runId = process.argv[2], dir = `E:/ANGI-Agent-Eval/runs/${runId}`;
const sql = q => execFileSync('docker', ['exec', 'angi-eval-pg', 'psql', '-U', 'postgres', '-d', 'angi_eval_v40', '-At', '-c', q], { encoding: 'utf8', maxBuffer: 1 << 28 });
const catalog = JSON.parse(sql("select coalesce(json_agg(json_build_object('id',d.id,'name',d.name,'price',d.price,'restaurant',r.name,'lat',r.latitude,'lng',r.longitude,'ward',r.ward,'likes',d.like_count-d.dislike_count,'tags','[]'::json)),'[]') from core.dishes d join core.restaurants r on r.id=d.restaurant_id"));
const checks = makeChecks(catalog);
const rows = fs.readFileSync(`${dir}/results.jsonl`, 'utf8').trim().split('\n').map(JSON.parse);
const tally = {};
for (const row of rows) {
  if (row.kind !== 'conversation') continue;
  for (const r of checks({ ...row, turns: row.turns.map(t => ({ ...t, tag: null })) })) {
    const k = r.tag.split('@')[0]; tally[k] ??= { pass: 0, fail: 0 }; tally[k][r.pass ? 'pass' : 'fail']++;
    if (!r.pass) console.log(`FAIL ${row.scenario} r${row.repeat} ${r.tag} ${r.note} | ${(row.turns.find(t => t.turn == r.tag.split('@')[1])?.text || '').slice(0, 70)}`);
  }
}
console.log(JSON.stringify(tally));
