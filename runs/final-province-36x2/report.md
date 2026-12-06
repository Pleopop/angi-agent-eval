# Evaluation report: final-province-36x2

Scenario runs: 72. Model calls: 430. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 68/72 | 94.4% | 150 | 0 | 430 | 8,061,258 | 5,863,497 | 109,406 | 8,170,664 | 113,481 | 120,157 | 7.2 | 12.8 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v30 | 6/6 | 8,998 | 1 |
| scope | v30 | 6/6 | 9,023 | 1 |
| suggest | v30 | 8/8 | 35,688 | 3 |
| plan | v30 | 8/8 | 53,566 | 3 |
| edit | v30 | 10/10 | 110,017 | 6 |
| save | v30 | 4/6 | 87,410 | 5 |
| area | v30 | 14/14 | 52,561 | 4 |
| conversation | v30 | 12/14 | 388,390 | 17 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v30 | save-confirm | committed should be true |
| v30 | c17-drink-and-budget | check adds: before=9 after=9 keptAll=false new=1/lunch/899,1/dinner/186,2/breakfast/191,2/lunch/236,2/dinner/240,3/breakfast/239,3/lunch/275,3/dinner/276 |
| v30 | save-confirm | committed should be true |
| v30 | c20-kind-on-a-day | check addsB: before=17 after=17 keptAll=true new= |
