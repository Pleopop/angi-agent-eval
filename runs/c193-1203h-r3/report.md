# Evaluation report: c193-1203h-r3

Scenario runs: 1. Model calls: 65. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 0/1 | 0.0% | 22 | 0 | 65 | 2,027,297 | 784,366 | 21,359 | 2,048,656 | 2,048,656 | n/a | 10.9 | 18.4 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 0/1 | 2,048,656 | 65 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c193-replay | turn 6: unverified dish claim "ả cá hàn quốc" 95000; turn 7: unverified dish claim "ả cá hàn quốc" 95000; turn 8: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
