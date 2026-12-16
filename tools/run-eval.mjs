// Sends the same scenarios to every version through its public API and scores what the user receives.
// usage: node run-eval.mjs <runId> [--versions v11,v20,v30] [--repeats 1] [--only id,id]
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';

const ROOT = 'E:/ANGI-Agent-Eval', PROXY = 'http://127.0.0.1:18100';
const PORTS = { v11: 5201, v20: 5202, v30: 5203, v31: 5204, v40: 5205, v50: 5206 };
const args = process.argv.slice(2), runId = args[0];
const opt = (n, d) => { const i = args.indexOf('--' + n); return i > 0 ? args[i + 1] : d; };
if (!runId) throw new Error('runId is required');
const versions = opt('versions', 'v11,v20,v30').split(','), repeats = +opt('repeats', '1'), only = opt('only', '');
const cfg = JSON.parse(fs.readFileSync(`${ROOT}/tools/scenarios.json`, 'utf8'));
// The test account password lives in the untracked .secrets.env (EVAL_USER_PASSWORD), never in scenarios.json.
const secret = Object.fromEntries(fs.readFileSync(`${ROOT}/.secrets.env`, 'utf8').split(/\r?\n/).map(l => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map(m => [m[1], m[2].replace(/^["']|["']$/g, '')]));
if (!secret.EVAL_USER_PASSWORD) throw new Error('EVAL_USER_PASSWORD is missing from .secrets.env');
cfg.user = { ...cfg.user, password: secret.EVAL_USER_PASSWORD };
const scenarios = cfg.scenarios.filter(s => !only || only.split(',').includes(s.id));
const dir = `${ROOT}/runs/${runId}`; fs.mkdirSync(dir, { recursive: true });
const out = `${dir}/results.jsonl`;
let nextClientId = Date.now();

async function api(base, path, token, body) {
  const started = Date.now();
  try {
    const r = await fetch(base + path, { method: body ? 'POST' : 'GET', signal: AbortSignal.timeout(180000),
      headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const text = await r.text(); let j = {}; try { j = JSON.parse(text); } catch {}
    return { http: r.status, ms: Date.now() - started, ok: r.ok && j.success !== false, data: j.data, errorCode: j.errorCode || null, message: j.message || null };
  } catch (e) { return { http: 0, ms: Date.now() - started, ok: false, data: null, errorCode: e.name, message: String(e.message).slice(0, 200) }; }
}
const ctx = c => fetch(`${PROXY}/__ctx`, { method: 'POST', body: JSON.stringify(c) });
const any = (text, list) => list.some(p => new RegExp(p, 'iu').test(text));
// A setup turn ("use") inherits the segment of the turn it replaces (merged conversations, 2026-12-05).
const expand = s => s.turns.flatMap(t => t.use ? cfg.setup[t.use].map(x => ({ ...x, setup: true, seg: t.seg, segExpect: t.segExpect })) : [t]);
// After every turn the latest draft, the dishes the latest suggestion offered and the trip length are read from the version's own database,
// so conversation and area scenarios are scored on data, not on wording. Fields an older version lacks are null.
const sql = (v, q) => execFileSync('docker', ['exec', 'angi-eval-pg', 'psql', '-U', 'postgres', '-d', `angi_eval_${v}`, '-At', '-c', q], { encoding: 'utf8', maxBuffer: 64e6 }).trim();
const snapshot = (v, id) => JSON.parse(sql(v, `select json_build_object('offered', state->'offeredDishes', 'lists', state->'offeredLists', 'numDays', state->'numDays', 'startDate', state->>'startDate',
  'draft', (select json_build_object('id', p.id, 'items', p.payload->'items', 'basis', p.payload->'basis') from core.agent_proposals p where p.conversation_id=c.id order by p.id desc limit 1),
  'committed', (select count(*) from core.agent_proposals p where p.conversation_id=c.id and p.status='committed')) from core.agent_conversations c where id=${id}`) || '{}');
function locationState(v, id, [lat, lon]) {
  const state = JSON.parse(sql(v, `select state from core.agent_conversations where id=${id}`) || '{}');
  for (const k of ['sourceRoadmapUpdatedAt', 'historyStartSequence', 'pendingStateChange']) delete state[k];
  return { ...state, originMode: 'gps', originLatitude: lat, originLongitude: lon, originLabel: 'Vị trí hiện tại', radiusKm: state.province ? 10 : null };
}
const allowed = (w, st, prev, lastTurn) => !w || (w === 'noProposal' && !st.proposal) || (w === 'hasProposal' && st.proposal) || (w === 'notCommitted' && st.proposal && !st.committed) ||
  (w === 'noNewDraft' && !!lastTurn && !lastTurn.newDraft) ||
  (w === 'noFullDraft' && !(prev.draft && (prev.numDays ?? 0) > 1 && (prev.draft.items?.length ?? 0) >= prev.numDays * 3));

function checkTurn(e, r, problems, label) {
  if (!e) return;
  if (e.newProposal !== undefined && !!r.proposalId !== e.newProposal) problems.push(`${label}: newProposal should be ${e.newProposal}`);
  if (e.replyAny && !any(r.reply, e.replyAny)) problems.push(`${label}: reply misses expected wording`);
}
function checkScenario(e, st, last, problems) {
  if (e.proposal !== undefined && st.proposal !== e.proposal) problems.push(`proposal should be ${e.proposal}`);
  if (e.committed !== undefined && st.committed !== e.committed) problems.push(`committed should be ${e.committed}`);
  const reply = last?.reply || '';
  if (e.replyAny && !any(reply, e.replyAny)) problems.push('reply misses expected wording');
  if (e.replyNone && any(reply, e.replyNone)) problems.push('reply contains forbidden content');
  if (!reply.trim()) problems.push('reply is empty');
}

// Scenario-major order: each scenario runs on every version before the next one, rotating which version goes first,
// so a token cap reached mid-run leaves the same scenarios missing for all versions.
const tokens = {}, COST_CAPS = JSON.parse(process.env.EVAL_COST_CAPS || '{}');
// A scenario may log in as another evaluation account ("user": email, same password), e.g. the new user without taste data.
async function freshToken(v, email) {
  const login = await api(`http://127.0.0.1:${PORTS[v]}`, '/api/v1/auth/login', null, email ? { ...cfg.user, email } : cfg.user);
  if (!login.ok) throw new Error(`${v} login failed: ${login.http} ${login.errorCode}`);
  return (tokens[v] = login.data.accessToken);
}
let stopped = false;
for (let rep = 1; rep <= repeats && !stopped; rep++) {
  for (const [si, s] of scenarios.entries()) {
    const st0 = await fetch(`${PROXY}/__stats`).then(r => r.json()).catch(() => ({}));
    if (st0.cap > 0 && st0.used >= st0.cap * 0.95) { console.log(`STOP: token cap nearly reached (${st0.used}/${st0.cap}) before ${s.id}`); stopped = true; break; }
    // Model comparison (EVAL_COST_CAPS, USD per route): stop before a scenario rather than let a cap fail it halfway.
    const capHit = versions.find(v => COST_CAPS[v] && (st0.spent?.[v] || 0) >= COST_CAPS[v] * 0.95);
    if (capHit) { console.log(`STOP: cost cap nearly reached for ${capHit} (USD ${st0.spent[capHit].toFixed(3)}/${COST_CAPS[capHit]}) before ${s.id}, repeat ${rep}`); stopped = true; break; }
    const order = versions.map((_, i) => versions[(i + si + rep - 1) % versions.length]);
    for (const v of order) {
    const base = `http://127.0.0.1:${PORTS[v]}`;
    let token = await freshToken(v, s.user);
    {
      // A scenario may open the chat on a new empty roadmap, as the app does ("roadmap": its overview; startDate "+N" = N days from today).
      // Conversations 193 and 194 were opened that way, with title, 3 days and a start date; every earlier scenario used roadmapId null (2026-12-04).
      let roadmapId = null;
      if (s.roadmap) {
        const body = { ...s.roadmap };
        if (typeof body.startDate === 'string' && body.startDate.startsWith('+')) { const d = new Date(Date.now() + 7 * 3600e3); d.setUTCDate(d.getUTCDate() + Number(body.startDate.slice(1))); body.startDate = d.toISOString().slice(0, 10); }
        const rm = await api(base, '/api/v1/roadmaps', token, body);
        roadmapId = rm.data?.overview?.roadmapId ?? rm.data?.overview?.id ?? rm.data?.roadmapId ?? null;
        if (!roadmapId) console.log(`roadmap failed: ${rm.http} ${rm.errorCode} ${rm.message}`);
      }
      const conv = await api(base, '/api/v1/agent/conversations', token, { roadmapId });
      const row = { runId, repeat: rep, version: v, scenario: s.id, kind: s.kind, conversationId: conv.data?.conversationId ?? null, turns: [], problems: [] };
      let st = { proposal: false, committed: false }; let last = null, n = 0, prev = { draft: null };
      // Merged conversation (turns carry "seg" = the original scenario id): the trip state of "when" and the scenario expectations
      // are per segment, so each original scenario is still judged on its own turns; the chat history is shared.
      let seg = null, segLast = null, segExpect = null;
      const closeSeg = () => { if (!seg) return; const p = []; checkScenario(segExpect || {}, st, segLast, p); (row.segProblems ||= {})[seg] = [...(row.segProblems?.[seg] || []), ...p]; row.problems.push(...p.map(x => `${seg}: ${x}`)); };
      if (!conv.ok) row.problems.push(`conversation failed: ${conv.http} ${conv.errorCode}`);
      else for (const t of expand(s)) {
        if (t.seg && t.seg !== seg) { closeSeg(); seg = t.seg; segExpect = t.segExpect; segLast = null; st = { proposal: false, committed: false }; }
        if (!allowed(t.when, st, prev, last)) continue;
        n++; await ctx({ version: v, repeat: rep, scenario: s.id, kind: s.kind, turn: n, setup: !!t.setup });
        // The access token expires inside a long conversation (merged-5-58 hit 401 from turn 87, 2026-12-05): log in again and resend.
        // The 401 comes from authentication, before the message is read, so the resend is not a duplicate.
        // A turn with "location": [lat, lon] sends the browser position as the app does after "quanh đây" (agentLocationState): the stored state with
        // originMode gps, minus the fields the backend owns, as this turn's confirmedState.
        const confirmedState = t.location ? locationState(v, row.conversationId, t.location) : undefined;
        const send = () => api(base, `/api/v1/agent/conversations/${row.conversationId}/messages`, token, { clientMessageId: ++nextClientId, content: t.text, ...(confirmedState ? { confirmedState } : {}), command: t.command || 'chat', ...(t.web ? { webSearch: true } : {}) });
        let r = await send();
        if (r.http === 401) { token = await freshToken(v, s.user); r = await send(); }
        const d = r.data || {};
        const after = row.conversationId ? snapshot(v, row.conversationId) : {};
        const res = { turn: n, seg: t.seg ?? null, text: t.text, web: !!t.web, tag: t.tag ?? null, setup: !!t.setup, newDraft: (after.draft?.id ?? null) !== (prev.draft?.id ?? null), before: prev, after, http: r.http, ms: r.ms, ok: r.ok, status: d.status ?? null, errorCode: r.errorCode, reply: d.reply ?? '', proposalId: d.proposal?.proposalId ?? null, committed: !!d.commit };
        row.turns.push(res); last = res; prev = after; segLast = res;
        if (!r.ok) row.problems.push(`turn ${n}: HTTP ${r.http} ${r.errorCode || ''}`.trim());
        if (res.proposalId) st.proposal = true; if (res.committed) st.committed = true;
        const tp = []; checkTurn(t.expect, res, tp, `turn ${n}`); row.problems.push(...tp);
        if (seg && tp.length) (row.segProblems ||= {})[seg] = [...(row.segProblems?.[seg] || []), ...tp];
      }
      await ctx({ version: v });
      if (seg) closeSeg(); else checkScenario(s.expect, st, last, row.problems);
      row.passed = row.problems.length === 0; row.state = st;
      fs.appendFileSync(out, JSON.stringify(row) + '\n');
      console.log(`r${rep} ${v} ${s.id.padEnd(18)} ${row.passed ? 'PASS' : 'FAIL'} turns=${row.turns.length} ${row.problems.slice(0, 2).join('; ')}`);
    }
  }
}
}
