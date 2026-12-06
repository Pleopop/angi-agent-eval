# Evaluation report: final-cleanup-36x2

Scenario runs: 72. Model calls: 434. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 66/72 | 91.7% | 151 | 0 | 434 | 8,216,640 | 6,012,761 | 108,360 | 8,325,000 | 115,625 | 126,136 | 6.8 | 12.3 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v30 | 6/6 | 8,999 | 1 |
| scope | v30 | 6/6 | 9,026 | 1 |
| suggest | v30 | 8/8 | 35,698 | 3 |
| plan | v30 | 8/8 | 53,564 | 3 |
| edit | v30 | 8/10 | 110,404 | 6 |
| save | v30 | 4/6 | 87,450 | 5 |
| area | v30 | 14/14 | 52,405 | 4 |
| conversation | v30 | 12/14 | 396,813 | 17 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v30 | edit-add-dish | draft check: the added dish replaced an existing one |
| v30 | save-confirm | committed should be true |
| v30 | c20-kind-on-a-day | check addsKind: before=16 after=16 keptAll=false new=1/breakfast/6,1/lunch/899,1/dinner/198,2/breakfast/191,2/lunch/236,2/dinner/240,3/breakfast/239,3/lunch/275,3/lunch/992,3/dinner/276,4/breakfast/245,4/lunch/1002,4/dinner/1004,5/breakfast/296,5/lunch/185,5/dinner/187 |
| v30 | edit-add-dish | draft check: the added dish replaced an existing one |
| v30 | save-confirm | committed should be true |
| v30 | c17-drink-and-budget | check adds: before=9 after=12 keptAll=true new=1/breakfast/6,1/lunch/899,1/dinner/198 |
