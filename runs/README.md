# Evaluation runs

Folders follow the three rounds in "III. AI Assistant Optimization". Raw files inside keep the run id they were recorded with (the `runId` field in `results.jsonl`), shown here as "was".

| Folder | Round in the report | Versions | Scenarios × runs | Was | Used in |
| --- | --- | --- | --- | --- | --- |
| `round-1/` | Evaluation Round 1, 23/11/2026 | V1.1, V2.0, V3.0 | 20 × 1 | — | 5.1, 5.4, charts, Version Rating workbook |
| `round-2/` | Evaluation Round 2, 23/11/2026 | V3.0, V3.1 at `994ce5e` | 10 × 2 | — | 5.2 |
| `round-3/v11-v20-v30/` | Evaluation Round 3, 23/11/2026 | V1.1, V2.0, V3.0 | 2 × 2 | — | 5.3 |
| `round-3/v31/` | Evaluation Round 3, 23/11/2026 | V3.1 at `c75f9b6` | 8 × 2 | — | 5.3 |
| `round-4/` | Evaluation Round 4, 26/11/2026 | V3.1 at `c75f9b6`, V4.0 at `16efd35` | conversation replays, see `round-4/README.md` | `conv-run`, `compare`, `conv-run7` | 4.5, 5.5 |

All three rounds ran on the real model (gpt-6-luna) against one snapshot of the production database taken on 23/11/2026 (`seed/angi-prod-sync-20261123.dump`, never published: it holds real user data). V1.1 and V2.0 cannot read the meal_role, cooking_method and ingredient tag types, so `tools/legacy-tags.sh` removes those 25 tags from their two databases only. Each folder has a `run-info.json` with the commits, the snapshot checksum and that adjustment. The earlier rounds on local data (19 and 22/11) were deleted on 23/11/2026.

Each round folder has the same files:

| File | Content |
| --- | --- |
| `calls.jsonl` | One line per model call, with the token usage returned by OpenAI |
| `results.jsonl` | Every user message, reply, HTTP status and turn time per scenario |
| `scored.jsonl`, `facts.json`, `metrics.json` | Second scoring pass (`tools/rescore.mjs`): format, faithfulness, catalog checks and the summary numbers of the report tables |
| `backend-*.out`, `proxy.out` | Backend and proxy logs, including the Agent telemetry per turn |

`metrics.json` also holds `costUsd` and `costPerScenarioUsd` ("Cost per task" in the report): the token usage OpenAI returned, priced at gpt-6-luna list price (USD per million tokens: 0.10 uncached input, 0.01 cached input, 0.50 output), divided by every run of the version, passed or not. `tools/cost.mjs` computes it; it reads no database, so `node tools/cost.mjs <folder>` can be rerun on any round.

`round-3/v31/` holds 16 runs, but the V3.1 column of the Round 3 table covers only the two adding scenarios. Its numbers are in `round-3/v31/metrics-adding.json` (edit-add-dish, edit-add-meal, 4 runs); the six other scenarios are in `metrics-planning.json` (12 runs). Both come from `node tools/metrics-subset.mjs round-3/v31 <scenarios> <name>`, which uses the same formulas from `scored.jsonl` and `calls.jsonl`.

Recompute a round with `node tools/report.mjs <folder>`, for example `node tools/report.mjs round-3/v31`. Do not rerun `tools/rescore.mjs` on an old round: it reads the stored drafts from the evaluation databases, which only hold the latest run.

## Other folders

| Folder | Content |
| --- | --- |
| `_checks/` | Check runs made while fixing V3.1 (`addfix-1`, `addfix-2`, `tripfix-1`, `tripfix-2`) and one full 22-scenario run (`full31-1`). Kept for traceability, not reported as rounds. |
| `_setup/` | Pipeline tests with the fake model (`boot`, `dry-1`, `dry-2`, `selftest`), build, restore and CI logs, and the first V3.1 patch (`v31-fix.diff`). No paid calls. |
| `_tables/` | Scenario tables in English and Vietnamese used to write the report. |

## C2 runs (2026-12-01, committee review: each LLM call reads only the context of its step)

These runs borrowed the v30 and v31 slots (ports 5203/5204) only as runners; the code in them was newer than V4.0. Their result labels were renamed with `tools/relabel-run.mjs` so nobody reads them as V3.0 or V3.1, and `run-info.json` maps each label to its slot and commit. Both slots were restored afterwards (v30 to its earlier build, v31 to V3.1 c75f9b6); the C2 build is kept as `build/c2-d1d33de`.

| Label | Code |
| --- | --- |
| `before-c2` | angi-backend 61eff2f |
| `c2-try1` | 61eff2f + C2 with a plan summary for the read step (not committed) |
| `c2-try2` | c2-try1 + a read-rule save fix (not committed) |
| `c2-final` | angi-backend d1d33de, C2 as committed (read step keeps the whole plan) |

| Folder | Content |
| --- | --- |
| `c2-ab-1` | 43 scenarios × 1, before-c2 40/43 vs c2-try1 42/43; tokens per scenario 135k vs 105k |
| `c2-ab-save-x3` | save-confirm × 3: before-c2 3/3, c2-try1 1/3 (the read step answered "chốt lịch này" itself) |
| `c2-fix-43`, `c2-fix-save-x3` | c2-try2: 41/43; save-confirm 1/3 plus one "says it saved" reply |
| `c2-final-save-x3` | c2-final: save-confirm 2/3, save-interjection 3/3 (read request identical to before-c2, known flake AI-D18) |

## Web module runs (2026-12-02)

`web-1202-53x2` ran in the v40 runner (port 5205) on `build/web-1202` (see its `BUILD.txt`: angi-backend 2836329 plus uncommitted work), relabelled `v40=web-1202`; slot v40 itself was not rebuilt. 53 scenarios = the 43 earlier ones plus 10 from the latest user conversations (168–190): community list → plan, suggestion → plan, web plan + edit + remove, web plan 3 days, web from the user's words, Hưng Yên with and without web, Sơn Tây plan, Sơn Tây "bỏ bữa sáng", dinner around Hồ Gươm. A turn with `"web": true` sends the composer's web switch; the proxy now also passes `responses` (web search) and logs `endpoint` and `webSearches`. The web search's fee per search is not in `costUsd`, which prices tokens only.

| Result | |
| --- | --- |
| Passed | 98/106; new scenarios 18/20 |
| Failed | save-confirm ×2 ("để sau" not saving, AI-D18), c168-sontay-plan ×2 (no breakfast near Sơn Tây; lunch and dinner follow the far breakfast), noithanh-suggest, c20-kind-on-a-day, c131-korean, c109-spicy-after-specialty (1 of 2 each) |
| Tokens | 10,779,601 (USD 0.52); 8 web searches, 36 provider searches, 14–24 s each |

`web-1202b-fix-x3` (build/web-1202b: hard 10 km leg between meals, 12 km cap for a named place's meals with empty meals reported, save without the start-date question, fromOffered needs the user's own words in `offeredQuote`) and `web-1202c-fix-x3` (build/web-1202c: web-1202b plus a named place searched no wider than 12 km, since Sơn Tây still got a 30 km radius) ran 13 targeted scenarios ×3, relabelled `v40=web-1202b` / `v40=web-1202c`. The `noBreakfast` check was loosened on 2026-12-03: breakfast is now empty from the first plan, so "bỏ bữa sáng" needs no new draft.

| Run | Passed | Notes | Tokens |
| --- | --- | --- | --- |
| web-1202b-fix-x3 | 34/39 | save-* 9/9; Sơn Tây plans still 26–30 km away (radius 30) | USD 0.20 |
| web-1202c-fix-x3 | 37/39 | Sơn Tây 6/6: lunch and dinner 3 km away, breakfast left empty with "gần nhất 26 km"; c182 and c187 1 fail each: the model asked for an area of Hà Nội at Read (clarify), which the prompt already forbids | USD 0.19 |

`web-1202d-53x2` (build/web-1202d: web-1202c plus the trip-question override covering place_scope and the province of the last suggestion, and the 10 km hard leg in single-meal fetches and edit_plan) ran all 53 scenarios ×2: **101/106**, USD 0.49 in tokens plus web search fees. Legs over 10 km between consecutive meals in every stored draft: 0/664 (web-1202-53x2: 28/654). c182, c187, noithanh, c131 and save-confirm passed 2/2. Failed: c180-hungyen-web ×2 (the model sent suggest_dish with no province, so Hà Nội dishes were shown; the no-web Hưng Yên scenario passed), c168-sontay-plan ×1 (the locate result reported numDays null, so the model asked "mấy ngày?"), c179-web-plan-3days ×1 (web search timed out after 80 s), c20-kind-on-a-day ×1 (asked which day for "kèm nước bữa trưa").

`web-1202e-target-x3` (build/web-1202e: web-1202d plus the locate result keeping the duration the read heard, and a trip question after only locating forcing the ranking) ran 6 scenarios ×3: **18/18**, USD 0.06; 0/74 legs over 10 km.

## Conversation 191 scenarios and the reco fix (2026-12-03)

Nine scenarios were added (62 in all): six from the user's conversation 191 (itinerary Yên Sở / Hồ Gươm / Phú Thọ over a plan, food tour Hưng Yên over a plan with web, "cộng đồng đánh giá cao" and "mọi người đánh giá cao" plans, "món hợp ngân sách" then "budget 5 lít", "list món cay") and three for a new user with no taste data (`"user": "agent.newuser@local.angi.test"`, seeded by `seed/test-user-new.sql`: no survey, no vector). New checks: itinerary191, noDataKeep, likesPlan (needs `likes` in the catalog, added to rescore.mjs), askBudget, budgetNoAi, mixedGroups, noTasteGroup. The web checks accept the short web label of 2026-12-03.

**Reco never ran in the evaluation stack until this day.** The image's default command is `sleep infinity`; stack-up.sh started it without the uvicorn entrypoint, so every call to reco failed ("RECO-PREFERENCES could not be reached") and every run since at least 2026-11-26 ranked by the rating fallback and never showed the 🎯 taste group. stack-up.sh now starts `uvicorn app.main:app` and waits for each reco's health check. Earlier results stand for what they measured, but taste ranking was not part of them.

| Run | Build | Reco | Passed (data checks) | Cost |
| --- | --- | --- | --- | --- |
| `web-1202f-c191x2` | web-1202f | not running | 14/18 run checks; mixedGroups 0/2 (no taste profile could be read) | USD 0.08 + 2 web searches |
| `web-1202f-c191-reco-x2` | web-1202f | running | 15/18: itinerary 2/2 (day 1 1.7–2.5 km from Yên Sở), Hưng Yên 2/2 (plan kept, 132–190 chars), likes 4/4 (both wordings gave the same nine dishes, 9/9 liked), budgetNoAi 2/2, new user 6/6, mixedGroups 1/2, askBudget 0/2 | USD 0.12 + 2 web searches |

Notes: mixedGroups failed once because one reco call was reset ("response ended prematurely" after 2 ms), and the reply then said "Bạn chưa có hồ sơ khẩu vị" to a user who has one; the backend was fixed after this run (the note only for a user with no profile; not yet in build/web-1202f). askBudget: with Hà Nội known from the previous turn, "gợi ý món hợp ngân sách" listed dishes without asking the amount (one reply honestly said they were not filtered by price, the other called them "trong mức ngân sách tham khảo"). With live reco, plans without a budget got pricier: the likes plan 2,230,000 đồng for 3 days (Buffet Wagyu 699k, tôm 620k), and the new user's 2-day plan 3.1–4.0 million (bào ngư 2,680,000 for one lunch).

## Full run with live reco and the plan basis (2026-12-03)

`web-1202g-62x2` (build/web-1202g: web-1202f plus the taste-profile note only for users without a profile, and the plan basis on grants and the preview snapshot: `snapshot.basis` = personalized / community / rating / mixed, recorded by run-eval.mjs as `draft.basis`) ran all 62 scenarios ×2 with reco running: **110/124**, USD 0.86 plus web search fees. The 53 earlier scenarios 97/106 (web-1202d without reco: 101/106), the 9 new ones 13/18. 0 reco errors.

Failures: c19-two-dishes-one-meal ×2 and c20-kind-on-a-day ×1 are a scorer error ("Sản X.O" read as a dish named "o"); c191-budget-suggest ×2 (lists dishes without asking the amount: open user decision); c180-hungyen-web ×2 (known: province null); new-user-plan ×2 (basis "personalized" for a user with no taste data: reco answers an empty vector with a request id); c191-hungyen-plan ×1 (the model sent get_recommendation province "Tỉnh Hưng Yên", the error told it to send null, and it rebuilt the Hà Nội plan); c16-add-from-list, c109-spicy-after-specialty, c13-add-named-dish, c-extend-then-budget ×1 each.

`web-1202h-target-x2` (build/web-1202h: web-1202g plus get_recommendation for a province without data ranks nothing and reports province_without_data, and "personalized" needs a taste profile or stated tastes) ran the 8 affected scenarios ×2: **14/16**, USD 0.11. Hưng Yên over a plan 2/2 (85-character reply, plan kept), new-user plan basis "rating" 2/2, likes plans basis "community" 4/4, area-nodata, c174 and itinerary 2/2 each; c180-hungyen-web 0/2 (unchanged, open).

Rescored on 2026-12-03 with `tools/recheck.mjs` (data checks again, without the proposals, which the database no longer holds): the no-data checks now count catalog dishes only before the AI group and the web block, and the claim parser keeps a dot before a capital letter ("Sản X.O"). **web-1202g-62x2: 115/124** (c180 2/2 were correct province_without_data answers; c19/c20 "o" claims were the parser), **web-1202h-target-x2: 15/16**. Earlier scored files are kept as `scored.before-recheck.jsonl`. relabel builds paths in run-info.json were repaired (`build\<label>`).

`web-1202i-budget-x3` (build/web-1202i: web-1202h plus the prompt rule from the user decision of 2026-12-03: dishes or a plan asked to fit the budget with no amount are given at once, say no price limit was applied, never called within the budget). New scenario c191-budget-plan; the askBudget check now passes when dishes are shown and not called within a budget. 4/6: askBudget 3/3 (each said no limit was applied), budgetPlanOpen 2/3 (one run took priceTier=low, 4 candidates per meal, and the 10 km leg left day 2 breakfast and dinner empty, one "nearest 0 km"), budgetNoAi 2/3 ("budget 5 lít" kept the AI group once).

## Read-step reasoning trial (2026-12-03)

New optional setting `Agent:ReadReasoningEffort` (unset by default): the read step sends no tools, so GPT-6 Luna may reason there; every tool step still sends `none`. Same code, two builds: `build/web-1202j-none` (unset) and `build/web-1202j-low` (appsettings `ReadReasoningEffort=low`). 14 scenarios ×3 each (c180, c174, area-nodata, c191-hungyen-plan, c191-itinerary, c182-web-text-trigger, c-province-names, c178, xadan-buffet, c168-sontay-plan, save-confirm, edit-vague, c20, plan-intake). `web-1202j-low-smoke` checked that the provider accepts it.

| Run | Passed | c180 | Median / P90 turn | Output tokens (reasoning) | Cost |
| --- | --- | --- | --- | --- | --- |
| web-1202j-low-x3 | **42/42** | 3/3 | 9.1 s / 17.3 s | 82,713 (8,916) | USD 0.28 |
| web-1202j-none-x3 | 39/42 | 1/3 | 7.5 s / 16.4 s | 68,384 (0) | USD 0.26 |

none also failed c191-itinerary once (day 1 dishes 5–9 km from Yên Sở). Low effort costs about 7% more and 1.6 s more per median turn. The control ran second, in a fresh PowerShell process, because the first run left APPDATA pointing at the empty folder in its session.

`web-1202k-63x2` (build/web-1202k: the web-1202j code with `Agent:ReadReasoningEffort=low` checked into appsettings.json, user decision 2026-12-03) ran all 63 scenarios ×2 with reco running: **123/126**, USD 0.86 plus web search fees, median turn 9.4 s, P90 17.6 s, 0 reco errors. c180 2/2. The three failures (one run each) all come from a tight price or budget with the 10 km leg between meals: c17-drink-and-budget ("ngân sách 1 củ" replanned to 138.000 đồng with 3 meals empty), c-extend-then-budget ("200 nghìn mỗi ngày" over 4 days: the model said it could not update the plan), c191-budget-plan (priceTier=low again, day 2 breakfast and dinner empty).

`web-1202l-budget-x3` (build/web-1202l: web-1202k plus, by user decision 2026-12-03, "hợp / tối ưu theo ngân sách" read as the budget and never priceTier=low, and a meal the 10 km leg empties filled with the cheapest dish within 10 km from all the meal's dishes while the trip total stays within the budget, reported as `pricierMeals`) ran 7 budget scenarios ×3: **20/21**. c17-drink-and-budget 3/3 (9 meals, 534.000 đồng under "1 củ"; web-1202k: 138.000 with 3 meals empty), c-extend-then-budget 3/3 (626.000 for 4 days at 200k/day), c191-budget-plan 3/3 (6 meals), plan-tight 3/3, c131-budget-more 3/3 (two breakfasts still empty: nothing within 10 km, nearest 33 km), c168-sontay-plan 3/3 (breakfast still empty, 26 km). c191-budget-suggest 2/3: once the reply said "tìm món hợp ngân sách" with no amount. The fill path never ran in these runs (no `pricierMeals`): the prompt change alone removed the empty meals; the fill is covered by unit test TEST-02g.

## Conversation 192 replay (2026-12-03)

`c192-1203a-x2` (build/web-1203a: community group by stated taste, `specialties` on suggest_dish, AI group follows the request, landmark placed by its ward, tripArea over a plan never refused, `newPlan` drops earlier day places) replayed the 18 user messages of conversation 192 (plus "Hà Nội, 3 ngày nhé" and "chốt" in place of the UI save) ×2: 3.08M tokens, about USD 0.20 plus 2 web searches. Scenario c192-replay has no data checks; read by hand.
Worked: the sour list's 👥 group is sour dishes (2/2); specialties shown in the 🎯/👥/✨ specialty groups (4/4); the ✨ label without "đặc trưng nơi này"; no edit_scope question for the itinerary (2/2); museum placed by Tràng Tiền in run 1 (the model added parts on its second locate call); run 2 still used the whole province for day 1.
Failed: "Michelin" turn AGENT_UNAVAILABLE 2/2 (wish fit no dish, newPlan=true, model sent an empty draft twice); "bỏ các ràng buộc… món ngọt" answered without a plan 2/2 (picks did not look sweet: the known taste-weight gap); specialty matching too loose ("Bánh tráng phơi sương cuốn…" for Bánh cuốn, "chả cá hàn quốc").
Fixed after the run in build/web-1203b (not yet run): empty draft after its repair is shown as an answer with the plan kept; prompt: a new plan or a wish that fits nothing still uses suggestedDays; specialty spellings tried in order, matched as a whole phrase.

### c192-1203b-x2 (2026-12-03, build/web-1203b, ~USD 0.19, 129 calls)
- Fixed: the Michelin turn no longer returns 503 (2/2 plan + web block). Specialty groups 2/2. Sour 👥 group 2/2.
- Still wrong:
  - The sweet new plan is still refused (2/2). After get_recommendation the model answers instead of drafting. This is the taste-weight gap the user chose to leave.
  - The museum was not located (0/2).
  - Run 1, turn 19: "{perMealCap}" was shown unfilled. Fixed afterwards in the backend.
- "passed 0/2" only means the scenario has no checks. All 40 turns completed.
- This build predates the web-only change, where web on returns the web result alone.

### c192-1203c-x2 (2026-12-03, build/web-1203c = web-only turns + {perMealCap} fill, ~USD 0.15, 115 calls)
- The Michelin turn ("Hãy tìm kiếm trên mạng…") now shows only the web schedule (2/2), with no ANGI plan.
- The museum was placed through Tràng Tiền (2/2).
- The sweet new plan was drafted (2/2). The reply says the dishes may not be clearly sweet; that is the taste gap.
- {perMealCap} did not leak this time.
- Run 1, turn 11: "Mình thêm {changes}… {total}" leaked.
  - Cause: edit_plan add was refused because no dish was given, and the model suggested a dish instead.
  - Fixed afterwards: a suggestion reply with draft slots shows the fixed reply.
- The scorer flags "ả cá hàn quốc" because it cuts the lower-case catalog name "chả cá hàn quốc". This is a scorer artifact.

### c192-1203d-x2 (2026-12-03, build/web-1203d = plan-slot guard + edit_plan add with no dish, ~USD 0.16, 115 calls)
- Fixed: no unfilled slots (slotTurns 0, format 40/40). "Add thêm 1 món do bạn đề xuất" added a dish 2/2. Sweet plan drafted 2/2.
- Run 1, Michelin web turn: the web search failed after 40 s. The provider made 25 web_search calls despite max_tool_calls 3, and only 383 output tokens came back. Run 2 was fine.
- Run 1, "lập lịch các món mọi người thích": the model answered "chưa thể hoàn tất lịch" after get_recommendation returned 14 items.
  - Same pattern as the earlier sweet refusals: a duplicate get_recommendation, then action answer instead of create_proposal.

### c192-1203e-x2 (2026-12-03, build/web-1203e = web provider trace in the web_search telemetry, ~USD 0.16 tokens, 119 calls)
- Web succeeded 2/2, in 14 s and 18 s.
- Trace: providerStatus completed, 4 web_search_call items each. Only 1 item was action search; the rest were open_page or find_in_page. Reasoning tokens were 199 and 234, even with effort none.
- The sweet new plan was refused in run 1 (answer instead of create_proposal). The proposed guard has not been built.
- Unfilled slots: 0. Add-with-no-dish worked 2/2.

### web10-1203 (2026-12-03, build/web-1203e, 10 web scenarios web10-01..10, ~USD 0.03 tokens + web fees)
- Web succeeded 10/10 (5 with the chip, 5 by text, one over an existing plan). Times were 9–17 s, plus one at 38 s.
- Each call had exactly 1 completed search plus 0–3 page reads.
- The 38 s call (web10-10, bún chả over a plan) had 28 items, of which 24 were "search:searching": search calls started and never finished. It still produced a message.
  - This is likely the same signature as the earlier c192-1203d failure (25 items, no message).
- Across 18 web calls today: 17 ok, 1 failed.

### all74-1203 (2026-12-03, build/web-1203f = all fixes of the day incl. web retry; 74 scenarios ×1; ~USD 0.55 tokens + web fees, 438 calls, 8.15M tokens)
- Raw score 56/74.
- checks.mjs was then updated to the web-only design (backup: checks.before-webonly.mjs):
  - webSchedule3 now requires no ANGI draft.
  - webNoData: web block, no AI group.
  - noDataKeep accepts a web-only reply.
  - mixedGroups accepts the "Đúng vị bạn nêu" label.
- Rescored: 60/74. The 11 scenarios without checks (c192-replay, web10-*) count as failed and were read by hand: all fine.
- c189-web-plan-edit was rewritten (ANGI plan first, then web turn, then edits) and rerun as c189-1203f: 4/4.
- Real misses (2):
  - c14 turn 1: "buffet … xã đàn". The wish pick judged 0 of 9 dishes fitting, so nothing was found. Model variance; this pick step was not changed today.
  - c168-sontay-plan: get_recommendation returned lunch and dinner with breakfast empty (26 km). The model asked whether to drop breakfast instead of drafting. Same "answer instead of draft" pattern.
- Web: 16/16 ok. One call (c192 turn 9, Michelin) failed first with "incomplete (max_output_tokens)/no message, open_page:searching=28" and the retry rescued it (63 s total).
  - So the cause of the earlier failure is the provider hitting max_output_tokens=3000 with runaway page reads.

### web10-1203g (2026-12-03, build/web-1203g = web max_output_tokens 5000; ~USD 0.03 tokens + web fees)
- 10/10 ok on the first try, no retry. Times 7–19 s; output tokens 343–955.
- "Lập lịch Michelin" (text, no day count) gave a 1-day schedule with only lunch and dinner. The provider rules say 1 day when no day count is given.

### c193-1203h (2026-12-03, build/web-1203h = suggestion groups decided by the backend from the tool arguments + prompt without Hà Nội dish examples; scenario c193-replay = conversation 193 minus its 2 web turns, plus "Hà Nội, 3 ngày nhé" and "chốt")
- `c193-1203h-x2b`: only 1 of 2 repeats ran. A proxy left over from the failed start `c193-1203h-x2` (wrong -Build path) kept port 18100 with a 2M cap, so turns 21–22 got HTTP 429 and the report shows 0 model calls. About USD 0.14.
- `c193-1203h-r3`: 1 full run, 22/22 HTTP 200, 2.05M tokens, USD 0.143.
- Worked 2/2: lunch 100k, breakfast 50k and dinner 200k show the 👥 group; Hà Nội specialties are no longer the 4 prompt examples (Bánh cuốn Thanh Trì, Bún thang, Cốm, Xôi xéo, Phở cuốn…); "món ngọt" no longer inherits dinner.
- Open: in r3 "đặc sản Hà Nội" / "Hà Thành" kept the Hồ Tây area of the previous turn (1/2). "Thế có món nào ngọt" with taste only returns non-sweet dishes 2/2 (known taste gap); "món ngọt" turns that used the dessert tag were fine.

### all75-1203i-x2 (2026-12-03, build/web-1203i = web-1203h + prompt rule "a message naming a province or another place drops lastSuggestion.area"; 75 scenarios ×2; USD 1.42, 1032 calls, 21.3M tokens)
- Raw 111/150. 24 runs have no data checks (web10 ×10, c192, c193; read by hand). 15 checked runs failed:
  - 7: "chả cá hàn quốc" flagged as an unverified claim (c13 ×2, c17 ×2, c109 ×2, c178). The dish exists. The scorer cut the lowercase name to "ả cá…". The real defect was that "Chả cá Hà Nội" minus the province gave "Chả cá" and matched it as a Hà Nội specialty; fixed after the run.
  - 2: HTTP 503 on the plan2 setup (edit-remove, save-refuse). A first plan was refused because the model had also fetched alternatives for one dinner; fixed after the run (no alternative-scope limit while there is no plan).
  - 3: noido/noithanh insideZone. The community group took a dish in Gamuda (Hoàng Mai, inside the located zone) at about 9.5 km, just past the scorer's 9 km.
  - 1 each: c-extend-then-budget asked instead of drafting (known plan-refusal pattern), c168 Sơn Tây (known), c191 askBudget (budget put in wish, 1/2).
- Area carried into "đặc sản Hà Nội": 0/4 (c192 + c193 ×2). The 👥 group shows for meal/price suggestions in every run.
- Fixed after the run, not yet measured live: specialty spellings that are a shorter part of the name are dropped; AgentProposalBuilder skips the alternative-scope checks while there is no plan. 1202/1202 Agent tests pass.

### target-1203j-x2 (2026-12-03, build/web-1203j = web-1203i + shorter-spelling filter + no alternative-scope limit before the first plan; 8 scenarios ×2; USD 0.56)
- All 118 turns returned HTTP 200. edit-remove and save-refuse passed 2/2 each (the plan2 503 is gone). The area was carried 0/4 times.
- Raw 4/16. The other 12 runs are the scorer's "ả cá hàn quốc" flag (10) or scenarios without checks (c192, c193).
- Still wrong: "chả cá hàn quốc" appears in the specialty and AI groups 16/16. The model often names the specialty bare as "Chả cá" with the alias "chả cá Lã Vọng", and the bare name was tried first.
- Fixed after the run (1203/1203 Agent tests, not live): spellings tried most-specific first (most words). The prompt asks for a name that cannot mean a dish of another cuisine.

### chaca-1203k-x2 (2026-12-03, build/web-1203k = web-1203j + spellings tried most-specific first + prompt "a name that cannot mean another cuisine's dish"; c109, c178, c192, c193 ×2; USD 0.52)
- All 4 checked runs passed (c109 2/2, c178 2/2). All 90 turns returned HTTP 200.
- "chả cá hàn quốc" in a specialty or AI group: 0/8 runs, down from 16/16. It appeared once in an ordinary 🎯 taste suggestion (c192 turn 19, "tôi có 2 củ nên ăn gì"), which is a fair pick.
- Chả cá Lã Vọng is now found for the specialty turns. The area was carried 0/4 times.

### long5-dev7894ffa-x2 (2026-12-06, build/dev-7894ffa = angi-backend dev 7894ffa = V4.0 7e7517a + PR #164 + quota reset; ran in the v50 runner; USD 0.84, 663 calls, 14.5M tokens)
- Scenarios: the 5 longest logged conversations, replayed x2: c193-replay plus new c133-replay, c195-replay, c196-replay, c227-replay (scenarios.json backup: scenarios.before-long5.json). run-eval.mjs now sends `t.command` (c227 turn 1 = suggest_specialty; backup run-eval.before-long5.mjs).
- 236/236 HTTP 200; 159/188 checks; 1/10 scenarios fully passed.
- get_recommendation called >=2 times in 25 of 44 turns that call it (3 times in 7). "500k" -> 1,500,000 2/2; "2 củ" after "150k 1 ngày" -> 6,000,000 2/2.
- Plan request for Đà Nẵng/Huế (no data, no web) -> 3 calls, "chưa tìm được món phù hợp", trip stuck in that province 4/4.
- 0 of 56 drafts repeat a dish. Error list with input/output/cause: Claude Doc "Lỗi đã biết của AI Assistant (V4.0)".

### p1209-place-x1 + p1209-delete-x1 (2026-12-09, build/wt-1209-place and wt-1209-place-b = angi-backend 178ca54 + uncommitted working tree; ran in the v50 runner; reco config 7; about USD 0.07, 1.2M tokens)
- 16 new scenarios p1209-* (scenarios.json backup: scenarios.before-p1209.json): landmark lookup without the fixed coordinate list (Lăng Bác, Hồ Tây, Bờ Hồ, Văn Miếu/Hồ Gươm, Nhà tù Hỏa Lò, Hoàn Kiếm/Tây Hồ/Ba Đình itinerary, free day 2), dish names (bánh cuốn, phở khô, bánh cuốn nóng), delete day 3 / day 2, save by chat, complaint, "gần đây có gì ăn", sweet taste.
- Every place located; plan dishes 1.2–2.1 km from Lăng Bác, Hồ Gươm at the lake. "Hồ Tây" placed by the Tây Hồ area (radius 8 km). Free day 2 went to Gamuda/Vĩnh Tuy (8.7 km south), no far suburb.
- First run: "Xóa ngày 3" → 503 (builder dropped the removed day's dishes before applying the remove changes). Fixed in AgentProposalBuilder; rerun 2/2 (day 3 and day 2 removed, later day moved up).
- Catalog has no bánh cuốn: near names offered were bánh canh/bánh mỳ/bánh bao (weak).

### p1209-anchor-x1 (2026-12-09, build/wt-1209-place-c = previous + road factor 1.3 on leg limits + itinerary day without place anchored to the nearest named day + near-name same-dish check; v50 runner; ~USD 0.02, 0.31M tokens)
- 5/5 HTTP 200. Free day 2 now stays around Hoàn Kiếm (Giang Dung, Fungha Cửa Bắc) instead of Gamuda 8.7 km away.
- "Gợi ý bánh cuốn" / "bánh cuốn nóng": "ANGI chưa có…" with no other dish listed (model declined itself; the backend same-dish check was not needed).

### c244-1210-x1 (2026-12-10, build/wt-1210-c244 = angi-backend 178ca54 + uncommitted conv-244 fixes; ran in the v50 runner; reco config 7; USD 0.11, 1.6M tokens)
- 22 new scenarios c244-* (scenarios.json backup: scenarios.before-c244.json) from conversation 244: complaint/insult, taste wording, five itineraries, bánh cuốn/chả giò, gap day 4, clear all, Long Biên lunch, cheap, "tối nay ăn gì".
- 19/22 by the scorer. plan-spicy and add-dishes gave no province (scenario gap); sour-spicy flag is a scorer parse of the meal list.
- Open: bánh cuốn retried as "nem rán" (no web), taste over a plan rebuilt the plan, Fungha 3–4× in Hồ Tây plans, Long Biên lunch changed the whole day.

### c244-1210b-x1 + c244-1210c-x1 (2026-12-10, build/wt-1210-c244b and wt-1210-c244c = previous + dessert wording, read-step taste rule, no dish example in near-name instructions, other-name and nameless-call guards; v50 runner; USD 0.05 + 0.01)
- New scenario c244-replace-buncha. Replace flows ok (bún chả, món khác, món Hàn; c131-korean scorer flag only). Sweet over a plan → suggestion; "list đồ ngọt" → desserts.
- b: bánh cuốn fell back to a generic list (nameless call); guard added in c: "chưa có" + web. Chả giò: "chưa có" + web (nem rán places); ANGI's Nem rán not reached without a prompt example (model limit, noted).

### c244-1210d-x1 (2026-12-10, build/wt-1210-c244d = previous + empty-place notice and web, web province rule; v50 runner; USD 0.025)
- Tây Hồ and "ven Hồ Tây" days: reply says ANGI has no restaurant there and the nearest is ~4.9 km, plus a web list of Tây Hồ places. Bánh cuốn: web searched in Hà Nội only.

### c246-sour-x2 (2026-12-10, build/wt-1210-c244d; v50 runner; ~USD 0.02, 0.27M tokens)
- New scenario c246-rethink-sour (scenarios.json backup: scenarios.before-c246.json): 3-day spicy plan, then "Tôi nghĩ lại tôi muốn ăn chua" (conversation 246 turn 26 without the "tối" typo).
- 2/2: the model gave a sour suggestion list (same dishes as conv 246 turn 18, so sour only, not sour + spicy); the spicy plan stayed unchanged (no new draft).

### c246-meal-pho-x2 (2026-12-10, build/wt-1210-c246 = wt-1210-c244d + read-step rule "a taste for one meal with no day = that meal on every day, all in editMeals"; v50 runner; ~USD 0.05, 0.84M tokens)
- New scenarios (backup scenarios.before-c246.json): c246-dinner-sour ("Tôi nghĩ lại tối muốn ăn chua" over a spicy 3-day plan), c246-want-pho-over-plan ("tôi muốn ăn phở" over plan3), c246-like-pho-over-plan ("tôi thích món phở" over plan3).
- dinner-sour: read step named all 3 dinners in editMeals 2/2. r2 changed only the 3 dinners. r1 also changed day 3 breakfast and lunch: the final tool-step output sent editMeals=[] and scope={}, and the builder only follows the final output's editMeals (read-step scopes are used only to cut long plans).
- want-pho: r1 asked which day/meal to replace, r2 gave a phở suggestion list. like-pho: suggestion list 2/2 (never added to the plan, unlike prompt line 165).

### c246b-dinner-x3 + c246b-pho-add-x2 (2026-12-10, build/wt-1210-c246b = wt-1210-c246 + backend bound "a full draft naming no meals takes the read step's meals" (AgentProposalBuilder.WithReadScopes) + read-step rule "a dish wanted/liked with no day or meal over a plan = suggest_dish"; v50 runner; ~USD 0.03 + 0.05)
- New scenario c246-add-first: plan3, "tôi muốn ăn phở", "thêm món 1 vào lịch".
- dinner-sour x3: no meal other than dinners changed in any run (r1, r2: all 3 dinners sour). r3 changed only day-1 dinner: the read step named all 3 dinners, but the tool step called get_recommendation scope=day dayNumber=1 and its draft named editMeals=[day-1 dinner], so days 2-3 dinners had no new candidates (stale-taste errors ignored as warnings).
- want-pho 2/2 and like-pho 2/2: suggestion list ending with an invitation to add a dish by day and meal; plan unchanged. add-first 2/2: "thêm món 1" added Phở xào bò (first listed) next to day-1 lunch's dish.
- First attempt of c246b-pho-add-x2 failed before any model call (second rerun.ps1 in the same PowerShell session: APPDATA left pointing to empty-appdata); empty folder removed and rerun in a new session.
