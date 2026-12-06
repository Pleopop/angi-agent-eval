# Evaluation report: edit-root-x3

Scenario runs: 18. Model calls: 254. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 12/18 | 66.7% | 69 | 1 | 254 | 5,682,719 | 3,903,526 | 65,146 | 5,747,865 | 319,326 | 478,989 | 9.3 | 15.9 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| edit | v30 | 1/3 | 182,796 | 9 |
| conversation | v30 | 11/15 | 382,708 | 16 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v30 | edit-add-dish | turn 2: HTTP 503 AGENT_UNAVAILABLE; turn 2: newProposal should be true; reply is empty |
| v30 | c128-replace-one | check replaceOne:1/dinner:shoyu: othersKept=true was=Lẩu ba ba/Ramen muối Shio now=Lẩu ba ba/Ramen muối Shio |
| v30 | c20-kind-on-a-day | check addsKind: before=16 after=16 keptAll=true new=; check addsB: before=16 after=16 keptAll=true new= |
| v30 | c128-replace-one | check adds: before=6 after=6 keptAll=false new=1/dinner/543,2/breakfast/191,2/lunch/236,2/dinner/240; check replaceOne:1/dinner:shoyu: othersKept=true was=Ramen muối Shio now=Ramen muối Shio |
| v30 | edit-add-dish | draft check: the added dish replaced an existing one |
| v30 | c20-kind-on-a-day | check addsB: before=17 after=17 keptAll=true new= |
