// Splits the Agent trace of one evaluation run into one readable file per scenario and lists, per turn, the backend
// signals that a pass/fail score cannot show (validation ignored, items restored, state changed between the read step
// and the tool call, stops dropped, repeated tool calls ...).
//
//   node E:\ANGI-Agent-Eval\tools\trace-run.mjs <RunId>
//
// Input: runs\<RunId>\trace-raw\<slot>\agent-trace-*.log and agent-detail-*.log (written by the backends of that run,
// see services-start.ps1). Runs made before that setting fall back to build\<build>\logs, limited to the run's time window.
// Output: runs\<RunId>\trace\<slot>-<scenario>-r<repeat>.txt and runs\<RunId>\trace-audit.md.
import fs from 'node:fs';
import path from 'node:path';

const R = 'E:\\ANGI-Agent-Eval';
const runId = process.argv[2];
if (!runId) { console.error('usage: node trace-run.mjs <RunId>'); process.exit(2); }
const run = path.join(R, 'runs', runId);
const info = JSON.parse(fs.readFileSync(path.join(run, 'run-info.json'), 'utf8').replace(/^\uFEFF/, ''));
const results = fs.readFileSync(path.join(run, 'results.jsonl'), 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
const started = new Date(info.startedAt);
const ended = new Date(fs.statSync(path.join(run, 'results.jsonl')).mtime.getTime() + 120e3);

// Signals read from the detail log; each is something the backend did that the shown reply may hide.
const SIGNALS = {
  validation_ignored: 'kiểm tra lịch báo lỗi nhưng vẫn trả lịch',
  out_of_edit_meals_restored: 'backend khôi phục món ngoài phạm vi sửa',
  state_change_unstaged: 'state đổi mà không qua xác nhận',
  duplicate_tool: 'model gọi lại cùng tool',
  tool_argument_error: 'tham số tool bị từ chối',
  reply_replaced: 'backend thay câu trả lời của model',
  stale_replaced: 'món cũ bị thay',
  past_start_date_cleared: 'ngày bắt đầu đã qua bị xóa',
  state_drift: 'state ở lời gọi tool khác state bước đọc nghe được',
  stops_dropped: 'điểm lộ trình ngoài số ngày bị bỏ',
  backend_instruction: 'backend dặn model báo người dùng',
};

function localTime(s) { const m = s.match(/(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d):(\d\d)/); return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : null; }
function inWindow(d, raw) { return raw || (d && d >= new Date(started.getTime() - 60e3) && d <= ended); }

function logDirs(slot) {
  const raw = path.join(run, 'trace-raw', slot);
  if (fs.existsSync(raw)) return { dir: raw, raw: true };
  const name = info.build ? path.basename(info.build) : slot;
  // Builds removed in the 2026-12-11 cleanup left their logs in runs\_build-logs\<build>.
  const kept = path.join(R, 'runs', '_build-logs', name);
  if (fs.existsSync(kept)) return { dir: kept, raw: false };
  return { dir: path.join(R, 'build', name, 'logs'), raw: false };
}
function files(dir, prefix) { return fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.startsWith(prefix)).sort().map(f => path.join(dir, f)) : []; }

// Readable blocks: separated by lines of ═; the header line carries time, conversation and turn.
function readableBlocks(dir, raw) {
  const out = [];
  for (const f of files(dir, 'agent-trace-')) {
    const text = fs.readFileSync(f, 'utf8');
    const chunks = text.split(/^═+\s*$/m);
    for (let i = 0; i < chunks.length; i++) {
      const h = chunks[i].match(/^\s*(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d) conversation=(\d+) turn=(\d+)/);
      if (!h) continue;
      const body = (chunks[i] + (chunks[i + 1] && !/^\s*\d{4}-\d\d-\d\d \d\d:\d\d:\d\d conversation=/.test(chunks[i + 1]) ? chunks[i + 1] : '')).trim();
      const d = localTime(h[1]);
      if (inWindow(d, raw)) out.push({ conv: +h[2], turn: +h[3], time: h[1], text: body });
    }
  }
  return out;
}
function detailBlocks(dir, raw) {
  const out = [];
  for (const f of files(dir, 'agent-detail-')) {
    const parts = fs.readFileSync(f, 'utf8').split(/^===== (.+?) =====$/m);
    for (let i = 1; i < parts.length; i += 2) {
      let j; try { j = JSON.parse(parts[i + 1]); } catch { continue; }
      if (inWindow(localTime(parts[i]), raw)) out.push(j);
    }
  }
  return out;
}

const pick = s => s ? { days: s.numDays ?? null, meals: (s.mealSlots || []).join('+') || 'breakfast+lunch+dinner', budget: s.budgetAmount ?? null, taste: (s.tasteTargets || []).map(t => `${t.dimension}=${t.target}`).join(',') || '-', start: s.startDate ?? null, origin: s.originMode ?? null } : null;
const fmt = p => p ? `days=${p.days} meals=${p.meals} budget=${p.budget} taste=${p.taste} start=${p.start} origin=${p.origin}` : '-';
function compactArgs(a) { const c = { ...a }; delete c.state; for (const k of Object.keys(c)) if (c[k] === null || c[k] === false || (Array.isArray(c[k]) && !c[k].length)) delete c[k]; return JSON.stringify(c).slice(0, 400); }

function analyse(j) {
  const signals = [];
  const calls = [];
  let read = null;
  for (const e of j.events || []) {
    const d = e.data || {};
    if (SIGNALS[e.event] && !['state_drift', 'stops_dropped', 'backend_instruction'].includes(e.event)) signals.push(`${e.event} (${SIGNALS[e.event]})` + (e.event.startsWith('validation') && d.errors ? `: ${d.errors.length} lỗi — ${String(d.errors[0] ?? '').slice(0, 120)}` : ''));
    if (e.event === 'llm_output') {
      if (d.output?.state && d.callNumber === 1) read = pick(d.output.state);
      for (const t of d.tools || []) calls.push({ n: d.callNumber, name: t.name, args: compactArgs(t.arguments || {}), state: pick(t.arguments?.state) });
    }
    if (e.event === 'tool_result' && d.name === 'locate_places' && d.result?.outsideTrip?.length)
      signals.push(`stops_dropped (điểm ngoài số ngày của chuyến bị bỏ: ngày ${d.result.outsideTrip.join(',')})`);
    if (e.event === 'tool_result' && (d.result?.warnings || []).some(w => /Báo người dùng/.test(w)))
      signals.push('backend_instruction (backend dặn model báo người dùng; xem câu trả lời có báo không)');
  }
  // The read step heard one trip; the tool call carried another.
  if (read) for (const c of calls) if (c.state) for (const k of ['days', 'meals', 'budget', 'taste'])
    if (String(read[k]) !== String(c.state[k])) signals.push(`state_drift (bước đọc ${k}=${read[k]} nhưng lời gọi ${c.name} #${c.n} ${k}=${c.state[k]})`);
  if (j.outcome && j.outcome !== 'completed') signals.push(`outcome=${j.outcome}`);
  return { signals: [...new Set(signals)], calls, read };
}

const traceDir = path.join(run, 'trace');
fs.mkdirSync(traceDir, { recursive: true });
const audit = [`# Trace audit: ${runId}`, '', `Build: ${info.build ?? '(slot builds)'} · started ${info.startedAt}`, '',
  'Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.', '',
  '| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |', '|---|---|---|---|---|---|---|---|'];
const totals = {};
const cache = {};
let missing = 0;
for (const r of results) {
  const slot = r.version;
  if (!cache[slot]) { const { dir, raw } = logDirs(slot); cache[slot] = { readable: readableBlocks(dir, raw), detail: detailBlocks(dir, raw), raw }; }
  const { readable, detail, raw } = cache[slot];
  const conv = r.conversationId;
  const turnsR = readable.filter(b => b.conv === conv);
  const turnsD = detail.filter(b => b.conversationId === conv);
  const name = `${slot}-${r.scenario}-r${r.repeat}.txt`;
  const lines = [`# ${r.scenario} · ${slot} · lần ${r.repeat} · conversation ${conv} · ${r.passed ? 'PASS' : 'FAIL'}`];
  if (!raw) lines.push('(trace lấy từ thư mục logs của build theo khung giờ của run; nếu hai slot dùng chung build, có thể lẫn conversation cùng số)');
  if (r.problems?.length) lines.push('', 'Lỗi chấm điểm:', ...r.problems.map(p => '  - ' + (typeof p === 'string' ? p : JSON.stringify(p))));
  if (!turnsD.length) { missing++; lines.push('', 'KHÔNG CÓ TRACE cho conversation này (build cũ không ghi trace, hoặc log đã bị xóa).'); }
  let flagged = 0; const sigAll = [];
  for (const d of turnsD.sort((a, b) => a.turnId - b.turnId)) {
    const a = analyse(d);
    if (a.signals.length) flagged++;
    for (const s of a.signals) { const k = s.split(' ')[0]; sigAll.push(k); totals[k] = (totals[k] || 0) + 1; }
    const block = turnsR.find(b => b.turn === d.turnId);
    lines.push('', '═'.repeat(100), block ? block.text : `turn=${d.turnId} (không có khối trace đọc được)`);
    lines.push('', 'STATE VÀ LỜI GỌI', `  bước đọc : ${fmt(a.read)}`, ...a.calls.map(c => `  gọi #${c.n} ${c.name} ${c.args}${c.state ? ` | state: ${fmt(c.state)}` : ''}`));
    lines.push('', 'DẤU HIỆU BACKEND', ...(a.signals.length ? a.signals.map(s => '  ! ' + s) : ['  không có']));
  }
  fs.writeFileSync(path.join(traceDir, name), lines.join('\n') + '\n', 'utf8');
  const counts = Object.entries(sigAll.reduce((m, k) => (m[k] = (m[k] || 0) + 1, m), {})).map(([k, n]) => `${k}×${n}`).join(', ') || '-';
  audit.push(`| ${slot} | ${r.scenario} | ${r.repeat} | ${r.passed ? 'pass' : '**fail**'} | ${turnsD.length} | ${flagged} | ${counts} | [${name}](trace/${encodeURIComponent(name)}) |`);
}
audit.push('', '## Tổng dấu hiệu', '', ...Object.entries(totals).sort((a, b) => b[1] - a[1]).map(([k, n]) => `- ${k}: ${n} — ${SIGNALS[k] ?? ''}`));
if (missing) audit.push('', `${missing} kịch bản không tìm thấy trace.`);
fs.writeFileSync(path.join(run, 'trace-audit.md'), audit.join('\n') + '\n', 'utf8');
console.log(`trace: ${results.length} scenario runs, ${missing} without trace → ${path.join(run, 'trace-audit.md')}`);
