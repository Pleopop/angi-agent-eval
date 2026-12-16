# Evaluation report: tc-core-v30-fill

Scenario runs: 1. Model calls: 8. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 0/1 | 0.0% | 2 | 0 | 8 | 158,050 | 76,028 | 3,185 | 161,235 | 161,235 | n/a | 25.7 | 25.7 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 0/1 | 161,235 | 8 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | tc-012-route-day-missing | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=3 far=day1:empty,day2:empty repeats= |
