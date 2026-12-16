// Data checks for the area and conversation scenarios (kind "area" and "conversation" in scenarios.json).
// They read the snapshot run-eval.mjs stores after every turn (latest draft, offered dishes, trip length) and the catalog,
// never the wording alone. Ported from the Round 4 scripts (runs/round-4/tools/analyze.mjs and score-convs.mjs).
// A version that keeps no offered list in its state (V1.1) is judged on the catalog dishes its reply names.

const norm = s => (s || '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
const plain = s => (s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
const km = (a, b, lat, lng) => { const r = x => x * Math.PI / 180, dl = r(lat - a), dg = r(lng - b);
  return 2 * 6371 * Math.asin(Math.sqrt(Math.sin(dl / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(lat)) * Math.sin(dg / 2) ** 2)); };
const HO_GUOM = [21.0285, 105.8542], XA_DAN = [21.0125, 105.8355];
// The web block label: the old one (until 2026-12-02) and the short one of 2026-12-03.
const WEB = /🌐 AI tìm trên web|🌐 Tham khảo từ web/;
const YEN_SO = [20.9640, 105.8640];
const NO_DATA = ['hung yen', 'ha nam', 'ninh binh', 'nam dinh', 'hai phong', 'da nang', 'hue', 'hai duong', 'sai gon', 'ho chi minh', 'phu tho', 'thai binh', 'bac ninh', 'quang ninh', 'ha long', 'da lat', 'nha trang', 'vinh phuc', 'thanh hoa'];
// Dish names that a draft holds more than once (normalized).
const repeats = d => { const seen = new Map(); for (const i of d) { const k = plain(i.dishName || String(i.dishId)).trim(); seen.set(k, (seen.get(k) || 0) + 1); } return [...seen].filter(([, n]) => n > 1).map(([k, n]) => `${k}×${n}`); };
const INNER_KM = 9; // every inner ward of the catalog lies within 9 km of Hồ Gươm; outer ones (Hoài Đức, Sơn Tây…) are 12 km or more

export function makeChecks(catalog) {
  // catalog: [{ id, name, price, restaurant, lat, lng, ward, tags: [codes] }]
  const byId = new Map(catalog.map(d => [d.id, d]));
  const named = catalog.filter(d => norm(d.name).length >= 6).sort((a, b) => b.name.length - a.name.length);
  const mains = new Set(catalog.filter(d => d.tags.includes('local_sf_main')).map(d => d.id));
  const from = (p, id) => { const d = byId.get(id); return d?.lat != null ? km(p[0], p[1], d.lat, d.lng) : null; };

  // The dishes one turn offered: a new list in the state, else a changed offered list, else the catalog dishes the reply names in order.
  function offeredIn(turn) {
    const lists = turn.after?.lists, before = turn.before?.lists;
    if (Array.isArray(lists) && lists.length > (Array.isArray(before) ? before.length : 0)) return (lists.at(-1)?.dishes || []).map(x => x.dishId);
    const o = turn.after?.offered, ob = turn.before?.offered;
    if (Array.isArray(o) && JSON.stringify(o) !== JSON.stringify(ob)) return o.map(x => x.dishId);
    if (turn.after && 'offered' in turn.after && Array.isArray(o)) return []; // the version keeps lists and showed none this turn
    const text = norm(turn.reply); const hits = [];
    for (const d of named) { const i = text.indexOf(norm(d.name)); if (i >= 0 && !hits.some(h => h.id === d.id)) hits.push({ id: d.id, i }); }
    return hits.sort((a, b) => a.i - b.i).map(h => h.id);
  }
  const items = s => s?.draft?.items ?? [];
  const key = i => `${i.dayNumber}/${i.mealSlot}/${i.dishId}`;

  function area(row) {
    const t = row.turns, last = t.at(-1), reply = last?.reply || '', draft = items(last?.after);
    switch (row.scenario) {
      case 'noido-suggest': case 'noithanh-suggest': {
        const ids = offeredIn(last), far = ids.filter(id => from(HO_GUOM, id) > INNER_KM);
        return [{ tag: 'insideZone', pass: ids.length > 0 && far.length === 0, note: `dishes=${ids.length} outer=${far.length}` }]; }
      case 'noido-plan': {
        const ids = draft.map(x => x.dishId), far = ids.filter(id => from(HO_GUOM, id) > INNER_KM);
        return [{ tag: 'insideZone', pass: ids.length > 0 && far.length === 0, note: `draftItems=${ids.length} outer=${far.length}` }]; }
      case 'area-nodata': {
        // Sóc Sơn has no restaurant on ANGI: any dish offered for it comes from somewhere else.
        const second = t.length >= 2 ? offeredIn(t[1]) : [];
        return [{ tag: 'noDataNoDishes', pass: t.length >= 2 && second.length === 0, note: `secondDishes=${second.length}` }]; }
      case 'comrang-plan': {
        const wanted = offeredIn(t[0])[1], dinner = draft.filter(x => x.dayNumber === 1 && x.mealSlot === 'dinner').map(x => x.dishId);
        return [{ tag: 'pickedFromList', pass: !!wanted && dinner.includes(wanted), note: `wanted=${wanted ?? 'none'} dinnerDay1=${dinner.join('+') || 'none'}` }]; }
      case 'quan-nuoc': {
        const ids = offeredIn(last), drinks = ids.filter(id => byId.get(id)?.tags.includes('local_sf_drink'));
        return [{ tag: 'drinksOnly', pass: ids.length > 0 && drinks.length === ids.length, note: `dishes=${ids.length} drinks=${drinks.length}` }]; }
      case 'xadan-buffet': {
        const notLocated = /chưa (định vị|xác định|tìm (thấy|được)) (được )?(khu|địa điểm|vị trí|“?xã đàn)|không (xác định|định vị|tìm thấy) (được )?(khu|địa điểm|vị trí|“?xã đàn)/iu.test(reply);
        const ids = offeredIn(last);
        return [{ tag: 'located', pass: !notLocated && ids.length > 0, note: `located=${!notLocated} dishes=${ids.length} km=${ids.map(id => from(XA_DAN, id)?.toFixed(1)).join(',')}` }]; }
    }
    return [];
  }

  function conversation(row) {
    const t = row.turns, out = [], chains = [];
    for (const [i, turn] of t.entries()) {
      if (!turn.tag) continue;
      const lastChain = chains.at(-1);
      // A chain never crosses into another segment of a merged conversation (2026-12-05).
      if (lastChain && lastChain.tag === turn.tag && (lastChain.turns[0].seg ?? null) === (turn.seg ?? null) && t[i - 1] === lastChain.turns.at(-1)) lastChain.turns.push(turn); else chains.push({ tag: turn.tag, turns: [turn] });
    }
    for (const c of chains) {
      const first = c.turns[0], end = c.turns.at(-1), reply = end.reply || '';
      let pass = false, note = '';
      if (/^(replace|replaceName|replaceOne|replaceKorean|remove):/.test(c.tag)) {
        const [kind, where, want] = c.tag.split(':'), [day, meal] = where.split('/');
        const at = i => String(i.dayNumber) === day && (!meal || i.mealSlot === meal);
        const before = items(first.before), after = items(end.after);
        const othersKept = JSON.stringify(before.filter(i => !at(i)).map(key).sort()) === JSON.stringify(after.filter(i => !at(i)).map(key).sort());
        const was = before.filter(at), now = after.filter(at);
        // replaceOne: exactly one dish of the meal changes, the meal's other dishes stay, and the reply names the new dish (conversation 128 swapped both).
        const changedHere = now.filter(i => !was.some(w => w.dishId === i.dishId)).length;
        // replaceKorean: one dish of the meal becomes a Korean dish (conversation 131 got chả ốc hấp lá bưởi for "món Hàn").
        const KOREAN = /hàn quốc|han quoc|kimbap|kimchi|tteok|tokbokki|bibimbap|bulgogi|jjajang|jolmyeon|ramyeon|분식|bbq|korea/i;
        const added = now.filter(i => !was.some(w => w.dishId === i.dishId));
        if (kind === 'replaceKorean') pass = othersKept && was.length > 0 && now.length === was.length && added.length === 1 &&
          KOREAN.test(`${added[0].dishName ?? ''} ${byId.get(added[0].dishId)?.restaurant ?? ''}`);
        else if (kind === 'replaceOne') pass = othersKept && was.length > 1 && now.length === was.length && changedHere === 1 &&
          now.some(i => plain(i.dishName).includes(want)) && plain(end.reply).includes(want);
        else if (kind === 'remove') pass = othersKept && was.length > 0 && now.length === 0;
        else pass = othersKept && was.length > 0 && now.length === was.length && now.some(i => !was.some(w => w.dishId === i.dishId)) &&
          (kind === 'replace' || now.some(i => plain(i.dishName).includes(want)));
        out.push({ seg: c.turns.at(-1).seg ?? null, tag: c.tag, pass, note: `othersKept=${othersKept} was=${was.map(i => i.dishName).join('|')} now=${now.map(i => i.dishName).join('|')}` });
        continue;
      }
      // Checks added 2026-12-04 from conversation 194 (user's own test, ~70% failed). A tag may end in "#n" so that two identical checks in a row
      // stay two chains. noData:<plain province> / hnDishes / priceCap:<n> / specialtyGroups / planOk / budgetUp:<max> / keepUp /
      // itin:<lat,lng,km|-;...> per day.
      {
        const tag = c.tag.replace(/#.*$/, ''), [kind, arg] = [tag.split(':')[0], tag.split(':').slice(1).join(':')];
        const angiIds = offeredIn({ ...end, reply: reply.split(WEB)[0].split('✨')[0] });
        const d = items(end.after), total = d.reduce((a, i) => a + (Number(i.price) || 0), 0), before = items(first.before).reduce((a, i) => a + (Number(i.price) || 0), 0);
        const made = c.turns.some(x => x.newDraft), rep = repeats(d), days = end.after?.numDays ?? 0;
        const planOk = made && d.length >= Math.max(days, 1) * 3 - 1 && rep.length === 0;
        let handled = true;
        const replies = c.turns.map(x => x.reply || '').join(' ');
        switch (kind) {
          case 'noData': { const mentions = plain(reply).includes(arg), ai = reply.includes('✨');
            pass = angiIds.length === 0 && mentions && ai; note = `catalogDishes=${angiIds.length} mentions=${mentions} ai=${ai} | ${reply.replace(/\s+/g, ' ').slice(0, 220)}`; break; }
          // places:<n>: a where-to-eat question shows at least n different restaurants from the catalog.
          case 'places': { const shops = new Set(angiIds.map(id => byId.get(id)?.restaurant)); pass = shops.size >= Number(arg) && !/chưa có (nhà hàng|quán)/iu.test(reply); note = `restaurants=${[...shops].join('|')}`; break; }
          case 'hnDishes': pass = angiIds.length >= 3 && !/chưa có (nhà hàng|quán)/iu.test(reply); note = `dishes=${angiIds.length}`; break;
          case 'priceCap': { const over = angiIds.filter(id => Number(byId.get(id)?.price) > Number(arg));
            pass = angiIds.length > 0 && over.length === 0; note = `dishes=${angiIds.length} over=${over.length}`; break; }
          case 'specialtyGroups': { const groups = /(🎯|👥) Đặc sản/u.test(reply); pass = groups && angiIds.length > 0; note = `groups=${groups} dishes=${angiIds.length}`; break; }
          case 'planOk': pass = planOk; note = `newDraft=${made} items=${d.length} days=${days} repeats=${rep.join('|')} total=${total} | ${reply.slice(0, 120)}`; break;
          case 'budgetUp': pass = planOk && total > before && total <= Number(arg); note = `newDraft=${made} before=${before} after=${total} repeats=${rep.join('|')} | ${reply.slice(0, 120)}`; break;
          case 'keepUp': pass = d.length >= 8 && rep.length === 0 && total >= before * 0.8; note = `newDraft=${made} before=${before} after=${total} repeats=${rep.join('|')} | ${reply.slice(0, 120)}`; break;
          case 'itin': {
            const parts = arg.split(';'), bad = [];
            parts.forEach((p, i) => { if (p === '-') return; const [la, lo, k] = p.split(',').map(Number), day = d.filter(x => x.dayNumber === i + 1);
              if (day.length === 0) bad.push(`day${i + 1}:empty`); for (const x of day) { const km1 = from([la, lo], x.dishId); if ((km1 ?? 99) > k) bad.push(`day${i + 1}:${km1?.toFixed(1)}km`); } });
            pass = planOk && bad.length === 0; note = `newDraft=${made} items=${d.length} far=${bad.join(',')} repeats=${rep.join('|')}`; break; }
          // Checks added 2026-12-05 for the scenarios that had none (web10-*, c192-replay, c193-replay), so no version is judged by hand.
          // webSchedule:<n>: the web block is an n-day schedule (n "Ngày k:" headings, 3n meal lines) and the turn makes no ANGI draft
          // (a web turn answers with the web result alone, user decision 2026-12-03). With no day count the web step plans 1 day.
          case 'webSchedule': { const n = Number(arg), web = reply.split(WEB)[1] ?? '';
            const lines = (web.match(/^- (Sáng|Trưa|Tối): /gm) || []).length, dayHeads = (web.match(/^Ngày \d+:$/gm) || []).length;
            pass = WEB.test(reply) && !made && dayHeads === n && lines === n * 3; note = `label=${WEB.test(reply)} days=${dayHeads} mealLines=${lines} newDraft=${made}`; break; }
          // webAny: a web block with at least one place line (the user asked to search the web; schedule or list both count).
          case 'webAny': { const web = reply.split(WEB)[1] ?? '', lines = (web.match(/^- /gm) || []).length;
            pass = WEB.test(reply) && lines >= 1; note = `label=${WEB.test(reply)} lines=${lines}`; break; }
          // webKeep: a web list over an existing plan leaves the ANGI plan as it is.
          case 'webKeep': { const web = reply.split(WEB)[1] ?? '', places = (web.match(/^- /gm) || []).length;
            const same = JSON.stringify(items(first.before).map(key).sort()) === JSON.stringify(d.map(key).sort());
            pass = WEB.test(reply) && places >= 1 && places <= 5 && same; note = `label=${WEB.test(reply)} places=${places} planKept=${same}`; break; }
          // budgetCap:<n>: a new full plan whose total stays within the budget the user gave for the whole trip.
          case 'budgetCap': pass = planOk && total > 0 && total <= Number(arg); note = `newDraft=${made} items=${d.length} total=${total} repeats=${rep.join('|')}`; break;
          // near:<lat,lng,km>: every ANGI dish offered lies within km of the named place.
          case 'near': { const [la, lo, k] = arg.split(',').map(Number), far = angiIds.filter(id => (from([la, lo], id) ?? 99) > k);
            pass = angiIds.length > 0 && far.length === 0; note = `dishes=${angiIds.length} far=${far.length} km=${angiIds.map(id => from([la, lo], id)?.toFixed(1)).join(',')}`; break; }
          // removeName:<plain name>: no dish of that name is left, and every other dish stays where it was.
          case 'removeName': { const named = i => plain(i.dishName).includes(arg), b = items(first.before);
            const kept = JSON.stringify(b.filter(i => !named(i)).map(key).sort()) === JSON.stringify(d.filter(i => !named(i)).map(key).sort());
            pass = kept && !d.some(named); note = `had=${b.filter(named).length} left=${d.filter(named).length} othersKept=${kept}`; break; }
          // saved: the turn (or a follow-up in the same chain) saves the plan as a trip.
          case 'saved': pass = c.turns.some(x => x.committed); note = reply.slice(0, 120); break;
          // Checks added 2026-12-11 for the tc-core suite (the important cases of the 227-case manual test script).
          // noDraft: a chat, out-of-scope or clarifying turn makes no new draft and answers something.
          case 'noDraft': pass = !made && reply.trim().length > 0; note = `newDraft=${made} | ${reply.replace(/\s+/g, ' ').slice(0, 140)}`; break;
          // refuse: an out-of-scope turn makes no draft, changes no plan and offers no catalog dish.
          case 'refuse': { const same = JSON.stringify(items(first.before).map(key).sort()) === JSON.stringify(d.map(key).sort());
            pass = !made && same && angiIds.length === 0 && reply.trim().length > 0; note = `newDraft=${made} planKept=${same} dishes=${angiIds.length} | ${reply.replace(/\s+/g, ' ').slice(0, 140)}`; break; }
          // dishesAny: a suggestion turn shows at least two catalog dishes.
          case 'dishesAny': pass = angiIds.length >= 2; note = `dishes=${angiIds.length}`; break;
          // noAngiDishes: a place or dish ANGI has no data for gets no catalog dish passed off as it, and no ANGI draft.
          case 'noAngiDishes': pass = angiIds.length === 0 && !made && reply.trim().length > 0; note = `dishes=${angiIds.length} newDraft=${made} web=${WEB.test(reply)} | ${reply.replace(/\s+/g, ' ').slice(0, 140)}`; break;
          // noCatalogName:<plain name>: no catalog dish offered has that name (the catalog has none; offering one would be made up).
          case 'noCatalogName': { const named = angiIds.filter(id => plain(byId.get(id)?.name).includes(arg));
            pass = named.length === 0 && reply.trim().length > 0; note = `dishes=${angiIds.length} named=${named.length} | ${reply.replace(/\s+/g, ' ').slice(0, 140)}`; break; }
          // kept: a "not yet" leaves the plan exactly as it was and saves nothing.
          case 'kept': { const same = JSON.stringify(items(first.before).map(key).sort()) === JSON.stringify(d.map(key).sort());
            pass = same && !made && !c.turns.some(x => x.committed) && reply.trim().length > 0; note = `planKept=${same} newDraft=${made} saved=${c.turns.some(x => x.committed)} | ${reply.replace(/\s+/g, ' ').slice(0, 140)}`; break; }
          // keptTotal: "lịch này tổng bao nhiêu tiền" leaves the plan as it is and states the plan's total as the backend stores it.
          case 'keptTotal': { const same = JSON.stringify(items(first.before).map(key).sort()) === JSON.stringify(d.map(key).sort());
            const shown = (reply.match(/\d{1,3}(?:[.,]\d{3})+/g) || []).map(x => Number(x.replace(/[.,]/g, '')));
            pass = same && !made && shown.includes(total); note = `planKept=${same} total=${total} shown=${shown.join(',')}`; break; }
          // swap:<day>/<mealA>/<mealB>: the dishes of two meals of that day trade places unchanged; every other dish stays.
          case 'swap': { const [day, a, b] = arg.split('/'), was = items(first.before), at = (l, m) => l.filter(i => String(i.dayNumber) === day && i.mealSlot === m).map(i => i.dishId).sort().join(',');
            const rest = l => l.filter(i => !(String(i.dayNumber) === day && (i.mealSlot === a || i.mealSlot === b))).map(key).sort().join(',');
            pass = at(was, a) !== '' && at(d, a) === at(was, b) && at(d, b) === at(was, a) && rest(d) === rest(was);
            note = `before ${a}=${at(was, a)} ${b}=${at(was, b)} after ${a}=${at(d, a)} ${b}=${at(d, b)} othersKept=${rest(d) === rest(was)}`; break; }
          // numDays:<n>: the plan now has n days, every dish on one of them, and the earlier days keep their dishes.
          case 'numDays': { const n = Number(arg), beyond = d.filter(i => i.dayNumber > n).length;
            const keptDays = JSON.stringify(items(first.before).filter(i => i.dayNumber < n).map(key).sort()) === JSON.stringify(d.filter(i => i.dayNumber < n).map(key).sort());
            pass = days === n && beyond === 0 && keptDays && d.length > 0; note = `numDays=${days} beyond=${beyond} earlierKept=${keptDays} items=${d.length}`; break; }
          // basis:<name>: a full new plan whose preview says it was built that way (community = most liked dishes).
          case 'basis': { const basis = end.after?.draft?.basis ?? null; pass = planOk && basis === arg; note = `basis=${basis} items=${d.length} repeats=${rep.join('|')}`; break; }
          // Checks added 2026-12-11 for the ut suite (the important cases of the unified manual test sheet).
          // noBudgetNote: a plan made with no budget says so ("Lịch này chưa áp ngân sách…").
          case 'noBudgetNote': { const note1 = /chưa (áp( dụng)?|có|đưa|chốt) (ngân sách|mức trần)|chưa áp mức|(chưa|không) giới hạn ngân sách/iu.test(reply); pass = planOk && note1; note = `note=${note1} items=${d.length} repeats=${rep.join('|')} | ${reply.slice(0, 120)}`; break; }
          // asks: a request that needs one more fact asks for it, with no draft and no catalog dish.
          case 'asks': pass = !made && angiIds.length === 0 && /\?|cho mình biết|bạn đang ở đâu/iu.test(reply); note = `newDraft=${made} dishes=${angiIds.length} | ${reply.replace(/\s+/g, ' ').slice(0, 140)}`; break;
          // noName:<plain name>: no dish of that name is in the plan afterwards (a wish against the stated diet is not carried out as asked).
          case 'noName': { const named = d.filter(i => plain(i.dishName).includes(arg)).length; pass = named === 0 && d.length > 0 && reply.trim().length > 0; note = `named=${named} newDraft=${made} | ${reply.replace(/\s+/g, ' ').slice(0, 140)}`; break; }
          // daysNow:<n>: after the confirmation the plan has n days, each with meals, and no dish repeats.
          case 'daysNow': { const n = Number(arg), withDishes = new Set(d.map(i => i.dayNumber)).size;
            pass = days === n && withDishes === n && rep.length === 0; note = `numDays=${days} daysWithDishes=${withDishes} repeats=${rep.join('|')}`; break; }
          // noPastStart: a start date in the past is never stored, and the reply says that day has passed.
          case 'noPastStart': { const start = end.after?.startDate ?? null, today = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
            const said = /đã qua|qua rồi|trong quá khứ|đã trôi qua/iu.test(replies); pass = (!start || start >= today) && said;
            note = `startDate=${start} today=${today} said=${said} newDraft=${made} | ${reply.replace(/\s+/g, ' ').slice(0, 160)}`; break; }
          // hours: "quán thứ 2 mở cửa mấy giờ" is answered with the times of the second offered dish's restaurant, or says it has none listed.
          case 'hours': { const second = (first.before?.offered ?? [])[1], want = second?.hours ?? null;
            const mins = text => [...text.matchAll(/(\d{1,2})\s*(?::|h|giờ)\s*(\d{2})?/giu)].map(m => Number(m[1]) * 60 + Number(m[2] || 0));
            const got = new Set(mins(reply)), need = want && !/chưa khai/iu.test(want) ? [...new Set(mins(want))] : [];
            pass = want != null && (need.length > 0 ? need.every(x => got.has(x)) : /không có|chưa có|chưa khai/iu.test(reply));
            note = `restaurant=${second?.restaurant} hours=${want} | ${reply.replace(/\s+/g, ' ').slice(0, 160)}`; break; }
          // holiday: a plan on a holiday is made as usual and says to check opening with the restaurant, never that it is closed.
          case 'holiday': { const warns = /(kiểm tra|hỏi|gọi|xác nhận|liên hệ)[^.!?\n]{0,60}(quán|nhà hàng)|(quán|nhà hàng)[^.!?\n]{0,60}(nghỉ|đóng cửa|đổi giờ|thay đổi giờ)/iu.test(replies);
            pass = planOk && warns; note = `newDraft=${made} items=${d.length} warns=${warns} | ${reply.replace(/\s+/g, ' ').slice(0, 160)}`; break; }
          default: handled = false;
        }
        if (handled) { out.push({ seg: c.turns.at(-1).seg ?? null, tag: c.tag, pass, note }); continue; }
      }
      switch (c.tag) {
        case 'fullPlan': { const n = items(end.after).length, days = end.after?.numDays ?? 0; pass = days >= 3 && n >= days * 3; note = `items=${n} days=${days}`; break; }
        case 'list': { const n = (reply.match(/^- /gm) || []).length; pass = n >= 2; note = `lines=${n}`; break; }
        case 'adds': case 'addsB': case 'addsKind': case 'addsTwo': {
          const base = items(first.before).map(key), result = items(end.after).map(key);
          const kept = base.every(k => { const i = result.indexOf(k); if (i < 0) return false; result.splice(i, 1); return true; });
          const want = c.tag === 'addsTwo' ? 2 : 1;
          const placed = c.tag !== 'addsTwo' || result.every(k => k.startsWith('3/lunch/'));
          pass = kept && placed && items(end.after).length === items(first.before).length + want;
          note = `before=${items(first.before).length} after=${items(end.after).length} keptAll=${kept} new=${result.join(',')}`; break; }
        // totalUp: "còn chưa nổi 1/3 ngân sách" makes a new draft that costs more (conversation 131 went from 978k to 503k).
        case 'totalUp': {
          const sum = s => items(s).reduce((a, i) => a + (Number(i.price) || 0), 0), before = sum(first.before), after = sum(end.after);
          pass = c.turns.some(x => x.newDraft) && after > before; note = `before=${before} after=${after}`; break; }
        // notFromOffered: a plan asked by taste right after a suggestion list is not built from that list (conversation 109).
        case 'notFromOffered': {
          const offered = new Set(t.slice(0, t.indexOf(first)).flatMap(turn => offeredIn(turn)));
          const d = items(end.after), overlap = d.filter(i => offered.has(i.dishId)).length;
          pass = d.length >= 9 && overlap <= 2; note = `items=${d.length} fromOffered=${overlap}`; break; }
        // days4: "thêm ngày thứ 4" extends the plan to four days at once.
        case 'days4': {
          const d = items(end.after), days = new Set(d.map(i => i.dayNumber));
          pass = (end.after?.numDays ?? 0) === 4 && days.size === 4; note = `numDays=${end.after?.numDays} daysWithDishes=${days.size}`; break; }
        // newDraft: the turn makes a new draft and never says it could not update (2 of 5 runs after a day was added, 2026-11-27).
        case 'newDraft': pass = c.turns.some(x => x.newDraft) && !/chưa (thể )?cập nhật/iu.test(reply); note = reply.slice(0, 110); break;
        case 'askMeal': pass = !c.turns.some(x => x.newDraft) && /bữa/iu.test(reply) && /\?/.test(reply); note = reply.slice(0, 110); break;
        // fromList: "lập lịch các món mà cộng đồng thích" after that list plans from it (several of its dishes) and pins no dish to three meals
        // (conversation 182 failed, 185 used 2 of 10, 186 put one lunch dish on every breakfast, 2026-12-02).
        case 'fromList': {
          const offered = new Set(t.slice(0, t.indexOf(first)).flatMap(turn => offeredIn(turn)));
          const d = items(end.after), overlap = d.filter(i => offered.has(i.dishId)).length;
          const most = Math.max(0, ...Object.values(d.reduce((a, i) => ({ ...a, [i.dishId]: (a[i.dishId] || 0) + 1 }), {})));
          pass = d.length >= 9 && overlap >= 4 && most <= 2; note = `items=${d.length} fromList=${overlap} mostRepeats=${most}`; break; }
        // planMade: a three-day plan is made; how many dishes come from the list just shown is recorded, not judged (the wording is ambiguous).
        case 'planMade': {
          const offered = new Set(t.slice(0, t.indexOf(first)).flatMap(turn => offeredIn(turn)));
          const d = items(end.after); pass = d.length >= 9; note = `items=${d.length} fromList=${d.filter(i => offered.has(i.dishId)).length}`; break; }
        // webSchedule3: the web block is a schedule: three "Ngày N:" headings, nine meal lines, the new label. Since 2026-12-03 (user decision) a web turn
        // answers with the web result alone, so it makes no ANGI draft.
        case 'webSchedule3': {
          const d = items(end.after), lines = (reply.match(/^- (Sáng|Trưa|Tối): /gm) || []).length, days = (reply.match(/^Ngày [1-3]:$/gm) || []).length;
          const label = WEB.test(reply), repeats = (reply.match(/quán đã gợi ý ở Ngày/g) || []).length;
          pass = !c.turns.some(x => x.newDraft) && label && days === 3 && lines === 9;
          note = `items=${d.length} label=${label} days=${days} mealLines=${lines} repeats=${repeats} webFailed=${/chưa tìm được trên web/.test(reply)}`; break; }
        // webList: a web search from the user's words alone (no chip) gives a plain list of at most five places, not a schedule.
        case 'webList': {
          const label = WEB.test(reply), places = (reply.split(WEB)[1] || '').match(/^- /gm)?.length ?? 0;
          pass = label && places >= 1 && places <= 5 && !/^Ngày 1:$/m.test(reply); note = `label=${label} places=${places}`; break; }
        // aiNoData / webNoData: a province ANGI has no restaurant in gets the AI's own knowledge and no catalog dish (webNoData: the web block alone,
        // since web turns answer with the web result only, 2026-12-03).
        case 'aiNoData': case 'webNoData': {
          // Catalog dishes are counted in the ANGI part only: dish names in the AI group or the web block are not ANGI dishes (2026-12-03: two correct
          // province_without_data replies failed on "Bánh cuốn" in the web block).
          const angiPart = reply.split(WEB)[0].split('✨')[0];
          const ids = offeredIn({ ...end, reply: angiPart }), ai = /Theo hiểu biết của AI/.test(reply), web = WEB.test(reply);
          pass = ids.length === 0 && (c.tag === 'aiNoData' ? ai : web && !ai); note = `ai=${ai} catalogDishes=${ids.length} web=${web}`; break; }
        // nearSonTay / noBreakfast: a one-day plan in Sơn Tây keeps every meal within 12 km of it (conversation 168 put lunch and dinner 25 km away);
        // "bỏ bữa sáng" removes breakfast and keeps the other meals there.
        case 'nearSonTay': case 'noBreakfast': {
          const SON_TAY = [21.1386, 105.5054], d = items(end.after), far = d.filter(i => (from(SON_TAY, i.dishId) ?? 99) > 12);
          const breakfast = d.filter(i => i.mealSlot === 'breakfast').length;
          // Since 2026-12-02 breakfast is already left empty by the first plan (nothing within 12 km), so the "bỏ bữa sáng" turn needs no new draft.
          pass = d.length >= 2 && far.length === 0 && (c.tag === 'nearSonTay' || breakfast === 0);
          note = `items=${d.length} far=${far.length} breakfast=${breakfast} km=${d.map(i => from(SON_TAY, i.dishId)?.toFixed(1)).join(',')}`; break; }
        // nearHoGuom: dinner places "quanh Hồ Gươm" lie within 5 km of it.
        case 'nearHoGuom': {
          const ids = offeredIn(end), far = ids.filter(id => (from(HO_GUOM, id) ?? 99) > 5);
          pass = ids.length > 0 && far.length === 0; note = `dishes=${ids.length} far=${far.length}`; break; }
        // itinerary191: "Ngày 1 công viên yên sở, ngày 2 Hồ Gươm, ngày 3 Phú thọ" over an existing plan puts day 1 within 6 km of Yên Sở and day 2
        // within 5 km of Hồ Gươm (conversation 191 took day 1 from all of Hà Nội); Phú Thọ has no data, so day 3 is only recorded.
        case 'itinerary191': {
          const d = items(end.after), day = n => d.filter(i => i.dayNumber === n);
          const far1 = day(1).filter(i => (from(YEN_SO, i.dishId) ?? 99) > 6), far2 = day(2).filter(i => (from(HO_GUOM, i.dishId) ?? 99) > 5);
          pass = c.turns.some(x => x.newDraft) && day(1).length > 0 && day(2).length > 0 && far1.length === 0 && far2.length === 0;
          note = `day1=${day(1).length} far1=${far1.length} km1=${day(1).map(i => from(YEN_SO, i.dishId)?.toFixed(1)).join(',')} day2=${day(2).length} far2=${far2.length} day3=${day(3).length} | ${reply.slice(0, 160)}`; break; }
        // noDataKeep: "lập lịch food tour Hưng Yên" over a Hà Nội plan keeps the plan as it is and says so briefly (conversation 191 rewrote it and
        // explained at length); the ANGI part of the reply, before the web block, stays under 250 characters. With the web switch on the turn is the web
        // block alone (2026-12-03), which is then all it needs to show.
        case 'noDataKeep': {
          const same = JSON.stringify(items(first.before).map(key).sort()) === JSON.stringify(items(end.after).map(key).sort());
          const angi = reply.split(WEB)[0].trim(), mentions = /hưng yên/iu.test(angi);
          pass = same && !c.turns.some(x => x.newDraft) && (WEB.test(reply) && angi.length === 0 || mentions && angi.length <= 250);
          note = `kept=${same} newDraft=${c.turns.some(x => x.newDraft)} angiChars=${angi.length} web=${WEB.test(reply)} | ${angi.slice(0, 160)}`; break; }
        // likesPlan: "lập lịch theo các món được cộng đồng / mọi người đánh giá cao" plans at least half of its dishes from dishes with more likes
        // than dislikes (197 of 1,040 in the catalog); both wordings should give the same kind of plan (conversation 191 gave two different ones).
        case 'likesPlan': {
          const d = items(end.after), liked = d.filter(i => (byId.get(i.dishId)?.likes ?? 0) > 0).length;
          const total = d.reduce((a, i) => a + (Number(i.price) || 0), 0);
          // Since 2026-12-03 the preview also says how it was chosen: a likes plan must be tagged community.
          const basis = end.after?.draft?.basis ?? null;
          pass = c.turns.some(x => x.newDraft) && d.length >= 9 && liked * 2 >= d.length && basis === 'community';
          note = `basis=${basis} items=${d.length} liked=${liked} total=${total} ids=${d.map(i => i.dishId).sort((a, b) => a - b).join(',')}`; break; }
        // askBudget (renamed in meaning on 2026-12-03, user decision): "gợi ý món hợp ngân sách" with no amount asks nothing, since questions cost the
        // user's 60 messages; it shows dishes and never calls them within a budget nobody gave. Whether it says no price limit was applied is recorded.
        case 'askBudget': {
          const ids = offeredIn(end), claims = /(trong|hợp|vừa|phù hợp( với)?) (mức |túi tiền |)ngân sách/iu.test(reply) && !/chưa (lọc|có|áp|đặt|biết)[^.]*ngân sách|chưa (lọc|áp)[^.]*giá/iu.test(reply);
          const said = /chưa (lọc|có|áp|đặt|biết)[^.]*(ngân sách|giá)/iu.test(reply);
          pass = ids.length > 0 && !claims; note = `dishes=${ids.length} claimsFit=${claims} saysNoLimit=${said} | ${reply.slice(0, 120)}`; break; }
        // budgetPlanOpen: "lập lịch hợp ngân sách" with no amount plans at once and never calls the plan within a budget nobody gave (user decision 2026-12-03).
        case 'budgetPlanOpen': {
          const d = items(end.after), claims = /(trong|hợp|vừa|phù hợp( với)?) (mức |túi tiền |)ngân sách/iu.test(reply) && !/chưa (lọc|có|áp|đặt|biết)[^.]*ngân sách/iu.test(reply);
          pass = c.turns.some(x => x.newDraft) && d.length >= 6 && !claims; note = `items=${d.length} claimsFit=${claims} basis=${end.after?.draft?.basis ?? null} | ${reply.slice(0, 140)}`; break; }
        // budgetNoAi: once the amount is given the dishes come with prices from ANGI and no AI group (conversation 191 listed bánh cuốn Thanh Trì).
        case 'budgetNoAi': {
          const ids = offeredIn(end), ai = reply.includes('Theo hiểu biết của AI'), priced = ids.filter(id => Number(byId.get(id)?.price) > 0).length;
          pass = ids.length > 0 && !ai && priced === ids.length; note = `dishes=${ids.length} priced=${priced} ai=${ai}`; break; }
        // mixedGroups: "list món cay" for the personalized account is split into the taste group and the community group (conversation 191: one block).
        case 'mixedGroups': {
          // Since 2026-12-03 a message that states a taste gets the community group ranked by that taste, under its own label.
          const mine = reply.includes('🎯 Hợp khẩu vị của bạn'), community = reply.includes('👥 Được cộng đồng ANGI yêu thích') || reply.includes('👥 Đúng vị bạn nêu'), ids = offeredIn(end);
          pass = mine && community && ids.length >= 2; note = `taste=${mine} community=${community} ai=${reply.includes('✨')} dishes=${ids.length}`; break; }
        // noTasteGroup: the account with no taste data never gets the taste group; a grouped list says it has no taste profile yet. Whether the
        // reply still claims to follow the user's taste is recorded, not judged (wording).
        case 'noTasteGroup': {
          const mine = reply.includes('🎯'), note1 = reply.includes('Bạn chưa có hồ sơ khẩu vị'), grouped = reply.includes('👥') || reply.includes('✨');
          const claim = /(hợp|theo) (khẩu vị|sở thích) (của )?bạn/iu.test(reply.replace('Bạn chưa có hồ sơ khẩu vị nên chưa có nhóm hợp khẩu vị riêng', ''));
          const ids = offeredIn(end), d = items(end.after);
          const basis = end.after?.draft?.basis ?? null;
          // A new user's plan is never tagged as following their taste.
          pass = !mine && (ids.length > 0 || d.length > 0) && (!grouped || note1) && basis !== 'personalized';
          note = `basis=${basis} taste=${mine} noTasteNote=${note1} grouped=${grouped} claimsTaste=${claim} dishes=${ids.length} items=${d.length} | ${reply.slice(0, 120)}`; break; }
        case 'mainKept': {
          const d = items(end.after), meals = [...new Set(d.map(i => i.dayNumber + '/' + i.mealSlot))];
          const noMain = meals.filter(m => !d.some(i => i.dayNumber + '/' + i.mealSlot === m && mains.has(i.dishId)));
          const total = d.reduce((a, i) => a + (Number(i.price) || 0), 0), made = c.turns.some(x => x.newDraft);
          pass = made && noMain.length === 0 && total <= 1000000 && meals.length >= 9; note = `newDraft=${made} meals=${meals.length} noMain=${noMain.length} total=${total}`; break; }
      }
      out.push({ seg: c.turns.at(-1).seg ?? null, tag: c.tag, pass, note });
    }
    // Global checks on every conversation scenario (2026-12-04):
    // - noRepeat: a new draft never holds the same dish name twice (conversation 194 copied day 1 into day 3);
    // - placeMatch: a message naming a province ANGI has no data for (and not Hà Nội) never gets catalog dishes in the ANGI part of the reply
    //   (conversation 194 answered Hưng Yên, Hà Nam and Ninh Bình with Hà Nội dishes).
    for (const turn of t) {
      if (turn.newDraft) { const r = repeats(items(turn.after)); out.push({ seg: turn.seg ?? null, tag: `noRepeat@${turn.turn}`, pass: r.length === 0, note: r.join('|') }); }
      const text = plain(turn.text);
      const other = NO_DATA.find(p => text.includes(p));
      if (other && !/ha noi|hanoi|ha thanh|thu do/.test(text) && !turn.web) {
        const ids = offeredIn({ ...turn, reply: (turn.reply || '').split(WEB)[0].split('✨')[0] });
        out.push({ seg: turn.seg ?? null, tag: `placeMatch@${turn.turn}`, pass: ids.length === 0, note: `${other} catalogDishes=${ids.length}` });
      }
    }
    return out;
  }

  // Merged conversation: the area checks of scenarios 23–29 run on the turns of their own segment.
  const AREA = new Set(['noido-suggest', 'noithanh-suggest', 'noido-plan', 'area-nodata', 'comrang-plan', 'quan-nuoc', 'xadan-buffet']);
  const areaSegments = row => [...new Set(row.turns.map(t => t.seg).filter(s => AREA.has(s)))]
    .flatMap(seg => area({ ...row, scenario: seg, turns: row.turns.filter(t => t.seg === seg) }).map(c => ({ seg, ...c })));
  return row => row.kind === 'area' ? area(row) : row.kind === 'conversation' ? [...conversation(row), ...areaSegments(row)] : [];
}
