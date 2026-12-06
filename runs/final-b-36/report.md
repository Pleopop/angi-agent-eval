# Evaluation report: final-b-36

Scenario runs: 36. Model calls: 246. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 34/36 | 94.4% | 77 | 0 | 246 | 4,727,752 | 3,187,128 | 59,580 | 4,787,332 | 132,981 | 140,804 | 7.8 | 16.5 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v30 | 3/3 | 8,987 | 1 |
| scope | v30 | 3/3 | 9,012 | 1 |
| suggest | v30 | 4/4 | 35,554 | 3 |
| plan | v30 | 4/4 | 75,286 | 4 |
| edit | v30 | 4/5 | 132,577 | 7 |
| save | v30 | 3/3 | 87,128 | 5 |
| area | v30 | 7/7 | 56,640 | 4 |
| conversation | v30 | 6/7 | 430,710 | 18 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v30 | edit-add-dish | turn 2: says it saved, nothing saved |
| v30 | c20-kind-on-a-day | check adds: before=15 after=13 keptAll=false new=2/breakfast/191,2/lunch/236,2/dinner/240,3/breakfast/239,3/lunch/275,3/lunch/992,3/dinner/276,4/breakfast/245,4/lunch/1002,4/dinner/1004,5/breakfast/296,5/lunch/185,5/dinner/187; check addsB: before=13 after=13 keptAll=true new= |
