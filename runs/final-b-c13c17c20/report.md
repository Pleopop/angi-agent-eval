# Evaluation report: final-b-c13c17c20

Scenario runs: 9. Model calls: 161. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 6/9 | 66.7% | 47 | 0 | 161 | 3,808,833 | 2,447,049 | 34,487 | 3,843,320 | 427,036 | 640,553 | 7.7 | 15.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v30 | 6/9 | 435,677 | 18 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v30 | c20-kind-on-a-day | check adds: before=15 after=16 keptAll=false new=1/breakfast/6,3/lunch/992,3/dinner/276,4/breakfast/245,4/lunch/1002,4/dinner/1004,5/breakfast/296,5/lunch/185,5/dinner/187 |
| v30 | c20-kind-on-a-day | check adds: before=15 after=19 keptAll=true new=1/breakfast/6,1/lunch/899,1/dinner/198,3/lunch/992 |
| v30 | c20-kind-on-a-day | check adds: before=15 after=16 keptAll=false new=1/lunch/899,3/lunch/552,3/dinner/276,4/breakfast/245,4/lunch/1002,4/dinner/1004,5/breakfast/296,5/lunch/185,5/dinner/187; check addsB: before=16 after=16 keptAll=true new= |
