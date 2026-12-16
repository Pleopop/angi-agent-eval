// tc-core: 40 key cases of the manual test script, 2 runs each, on V1.0-V4.0.
// Merges the main runs with the refills, drops conversations spoiled by HTTP 5xx or AGENT_UNAVAILABLE.
// Usage: node tools/compare/tc-core.cjs
const fs = require('fs'), R = require('path').join(__dirname, '../../runs/');
const rd = (r, f) => fs.readFileSync(R + r + '/' + f, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
const spoiled = x => x.turns.some(t => t.http === 0 || t.http >= 500 || t.errorCode === 'AGENT_UNAVAILABLE');
const P = { input: 0.10, cached: 0.01, output: 0.50 };
let rows = [], calls = [];
for (const r of ['tc-core-old-x2', 'tc-core-v40-x2', 'tc-core-v40-fill', 'tc-core-v30-fill']) {
  rows.push(...rd(r, 'scored.jsonl').map(x => ({ ...x, run: r })));
  calls.push(...rd(r, 'calls.jsonl').map(x => ({ ...x, run: r })));
}
const clean = rows.filter(x => !spoiled(x));
const G = { 'Lập lịch, ngân sách': ['002','005','008','021','022','029','136'], 'Lộ trình': ['009','010','011','012','228'],
  'Sửa lịch': ['033','225','039','161','171','163','168','166'], 'Lưu lịch': ['222','224'],
  'Gợi ý, không có dữ liệu': ['051','067','085','086','071','189','058','059','159'], 'Nhiều lượt': ['097','098'],
  'Ngoài phạm vi, trò chuyện': ['124','096','116','128','089','144','188'] };
const grp = s => Object.keys(G).find(g => G[g].includes(s.slice(3, 6)));
const out = {};
for (const v of ['v11', 'v20', 'v40', 'v50']) {
  const x = clean.filter(r => r.version === v);
  const conv = x.map(r => { const c = calls.filter(k => k.run === r.run && k.scenario === r.scenario && k.repeat === r.repeat && k.version === v);
    const inp = c.reduce((a, k) => a + (k.promptTokens || 0), 0), ca = c.reduce((a, k) => a + (k.cachedTokens || 0), 0), o = c.reduce((a, k) => a + (k.completionTokens || 0), 0);
    return { usd: ((inp - ca) * P.input + ca * P.cached + o * P.output) / 1e6, tok: inp + o, calls: c.length }; });
  const ms = x.flatMap(r => r.turns.filter(t => !t.setup).map(t => t.ms)).sort((a, b) => a - b);
  const q = p => ms[Math.min(ms.length - 1, Math.floor(p * ms.length))];
  const turns = x.flatMap(r => r.turnFacts || []);
  out[v] = { n: x.length, pass: x.filter(r => r.passed).length,
    fmt: `${turns.filter(t => t.formatOk).length}/${turns.length}`, faith: `${turns.filter(t => t.faithful).length}/${turns.length}`,
    claims: turns.reduce((a, t) => a + t.claims.length, 0), badClaims: turns.reduce((a, t) => a + t.claims.filter(c => !c.ok).length, 0),
    falseSave: turns.filter(t => t.falseSave).length,
    usdPerConv: (conv.reduce((a, c) => a + c.usd, 0) / conv.length).toFixed(5), tokPerConv: Math.round(conv.reduce((a, c) => a + c.tok, 0) / conv.length),
    callsPerConv: (conv.reduce((a, c) => a + c.calls, 0) / conv.length).toFixed(2),
    medS: (q(0.5) / 1000).toFixed(1), p95S: (q(0.95) / 1000).toFixed(1),
    groups: Object.fromEntries(Object.keys(G).map(g => { const y = x.filter(r => grp(r.scenario) === g); return [g, `${y.filter(r => r.passed).length}/${y.length}`]; })) };
}
console.log(JSON.stringify(out, null, 1));
// stability per version: scenarios 2/2, 1/2, 0/2
for (const v of ['v11','v20','v40','v50']) { const s = {}; for (const r of clean.filter(r => r.version === v)) { s[r.scenario] = s[r.scenario] || []; s[r.scenario].push(r.passed); }
  const c = Object.values(s); console.log(v, 'stable2/2', c.filter(a => a.length >= 2 && a.every(Boolean)).length, 'mixed', c.filter(a => a.some(Boolean) && !a.every(Boolean)).length, 'fail', c.filter(a => !a.some(Boolean)).length, 'scen', c.length, 'convs', c.reduce((a, b) => a + b.length, 0)); }
