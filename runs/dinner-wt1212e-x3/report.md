# Evaluation report: dinner-wt1212e-x3

Scenario runs: 3. Model calls: 6. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 0/3 | 0.0% | 6 | 0 | 6 | 67,839 | 31,125 | 2,407 | 70,246 | 23,415 | n/a | 4.0 | 5.0 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 0/3 | 23,414 | 2 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | dinner-sticky | proposal should be true; no data check could be made |
| v50 | dinner-sticky | proposal should be true; no data check could be made |
| v50 | dinner-sticky | proposal should be true; no data check could be made |
