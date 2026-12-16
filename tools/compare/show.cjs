// One command for the 4-version comparison: node tools/compare/show.cjs
// Slots in the run files: v11 = V1.0 (9106735), v20 = V2.0 (0706765), v40 = V3.0 (16efd35), v50 = V4.0 (c1d7723..3c3022f).
const { execFileSync } = require('child_process'), path = require('path');
const run = (f, args = [], env = {}) => execFileSync(process.execPath, [path.join(__dirname, f), ...args], { encoding: 'utf8', env: { ...process.env, ...env } });
const NAME = { v11: 'V1.0', v20: 'V2.0', v40: 'V3.0', v50: 'V4.0' };
const json = s => JSON.parse(s.slice(s.indexOf('{'), s.indexOf('\n}') + 2));
const table = (title, o) => {
  console.log(`\n${title}\nVersion | Passed | Rate | USD/conversation | Median / P95 turn s`);
  for (const [v, x] of Object.entries(o)) console.log(`${NAME[v]} | ${x.pass}/${x.n} | ${(100 * x.pass / x.n).toFixed(1)}% | ${x.usdPerConv} | ${x.medS} / ${x.p95S}`);
};
table('tc-core (40 cases x 2)', json(run('tc-core.cjs')));
table('ut (46 cases x 2)', json(run('ut.cjs')));
console.log('\nTS-01..TS-05 steps (trace-corrected; see ts-overrides.json)');
const ts = run('ts.cjs', ['V1.0=ts-v10v20-x1:v11', 'V2.0=ts-v10v20-x1:v20', 'V3.0=ts-v30-x1', 'V4.0=ts-head997-x1,ts-head997-x2,ts-head997-x3s5'], { STORIES: '1' });
for (const l of ts.split('\n').slice(1, 5)) { const c = l.split(' | '); console.log(`${c[0]} | steps ${c[2]}`); }
