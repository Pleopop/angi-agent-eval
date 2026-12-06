# Evaluation report: final-taste-36

Scenario runs: 36. Model calls: 228. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 30/36 | 83.3% | 75 | 0 | 228 | 4,304,612 | 2,972,025 | 54,047 | 4,358,659 | 121,074 | 145,289 | 7.8 | 14.6 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v30 | 3/3 | 8,972 | 1 |
| scope | v30 | 3/3 | 8,999 | 1 |
| suggest | v30 | 4/4 | 35,725 | 3 |
| plan | v30 | 4/4 | 71,199 | 4 |
| edit | v30 | 5/5 | 132,839 | 7 |
| save | v30 | 2/3 | 87,235 | 5 |
| area | v30 | 6/7 | 56,164 | 4 |
| conversation | v30 | 3/7 | 395,266 | 17 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v30 | save-confirm | committed should be true; turn 4: says it saved, nothing saved |
| v30 | noithanh-suggest | check insideZone: dishes=10 outer=3 |
| v30 | c13-add-named-dish | check adds: before=10 after=10 keptAll=true new= |
| v30 | c14-add-kind | check list: lines=0 |
| v30 | c17-drink-and-budget | check adds: before=9 after=6 keptAll=false new=2/breakfast/191,2/lunch/236,2/dinner/240,3/breakfast/239,3/lunch/275,3/dinner/276 |
| v30 | c20-kind-on-a-day | check addsKind: before=16 after=19 keptAll=true new=1/breakfast/6,1/lunch/899,1/dinner/198 |
