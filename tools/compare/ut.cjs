// ut: 46 Critical/High cases of the unified test sheet, 2 runs each, on V1.0-V4.0.
// Merges the main runs with the refills, drops spoiled conversations, keeps the first 2 clean runs per case.
// Usage: node tools/compare/ut.cjs
const fs = require('fs'), R = require('path').join(__dirname, '../../runs/');
const rd = (r, f) => fs.readFileSync(R + r + '/' + f, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
const spoiled = x => x.turns.some(t => t.http === 0 || t.http >= 500 || t.errorCode === 'AGENT_UNAVAILABLE') || (x.problems||[]).some(p=>/HTTP 5|AGENT_UNAVAILABLE/.test(p));
const P = { input: 0.10, cached: 0.01, output: 0.50 };
const runs = ['ut-v40-x2','ut-old-x2','ut-v30-fill-a','ut-v30-fill-b','ut-old-fill-c','ut-v40-fill-d'];
let rows = [], calls = [];
for (const r of runs) { rows.push(...rd(r, 'scored.jsonl').map(x => ({ ...x, run: r }))); calls.push(...rd(r, 'calls.jsonl').map(x => ({ ...x, run: r }))); }
const pick = {}; let spoiledN = 0;
for (const x of rows) { if (spoiled(x)) { spoiledN++; continue; } const k = x.version + '|' + x.scenario; (pick[k] ??= []); if (pick[k].length < 2) pick[k].push(x); }
const clean = Object.values(pick).flat();
const G = { 'Lập lịch': ['001','002','005','006','008'], 'Ngân sách': ['020','024','025','153'], 'Khu vực & lộ trình': ['029','030','032','033','036'],
 'Khẩu vị & sức khỏe': ['047','050','051','053','055','172'], 'Sửa bản nháp': ['062','063','067','069','080','082'],
 'Lưu & xác nhận': ['083','084','085','090','091','148','149'], 'Gợi ý món': ['101','105','108','120'],
 'Ngoài phạm vi': ['131','132','133','134','135'], 'Bảo mật & nhiều lượt': ['136','137','140','142'] };
const grp = s => Object.keys(G).find(g => G[g].includes(s.slice(3, 6)));
const out = {}, mat = {};
for (const v of ['v11','v20','v40','v50']) {
  const x = clean.filter(r => r.version === v);
  const conv = x.map(r => { const c = calls.filter(k => k.run === r.run && k.scenario === r.scenario && k.repeat === r.repeat && k.version === v);
    const inp = c.reduce((a, k) => a + (k.promptTokens || 0), 0), ca = c.reduce((a, k) => a + (k.cachedTokens || 0), 0), o = c.reduce((a, k) => a + (k.completionTokens || 0), 0);
    return { usd: ((inp - ca) * P.input + ca * P.cached + o * P.output) / 1e6, tok: inp + o, calls: c.length }; });
  const ms = x.flatMap(r => r.turns.filter(t => !t.setup).map(t => t.ms)).filter(Number.isFinite).sort((a, b) => a - b);
  const q = p => ms[Math.min(ms.length - 1, Math.floor(p * ms.length))];
  const turns = x.flatMap(r => r.turnFacts || []);
  out[v] = { n: x.length, pass: x.filter(r => r.passed).length, pct: (100*x.filter(r => r.passed).length/x.length).toFixed(1),
    faith: `${turns.filter(t => t.faithful).length}/${turns.length}`, falseSave: turns.filter(t => t.falseSave).length,
    usdPerConv: (conv.reduce((a, c) => a + c.usd, 0) / conv.length).toFixed(5), tokPerConv: Math.round(conv.reduce((a, c) => a + c.tok, 0) / conv.length),
    medS: (q(0.5) / 1000).toFixed(1), p95S: (q(0.95) / 1000).toFixed(1),
    groups: Object.fromEntries(Object.keys(G).map(g => { const y = x.filter(r => grp(r.scenario) === g); return [g, `${y.filter(r => r.passed).length}/${y.length}`]; })) };
  for (const r of x) { (mat[r.scenario] ??= {})[v] = (mat[r.scenario][v] || '') + (r.passed ? '1' : '0'); }
}
console.log('spoiled dropped', spoiledN); console.log(JSON.stringify(out, null, 1));
for (const [s, m] of Object.entries(mat)) console.log(s.padEnd(30), ['v11','v20','v40','v50'].map(v => (m[v]||'--').padEnd(3)).join(' '));
