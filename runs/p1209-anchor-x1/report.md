# Evaluation report: p1209-anchor-x1

Scenario runs: 5. Model calls: 18. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 5/5 | 100.0% | 5 | 0 | 18 | 304,867 | 146,966 | 5,729 | 310,596 | 62,119 | 62,119 | 19.1 | 23.0 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| plan | v50 | 3/3 | 72,687 | 4 |
| suggest | v50 | 2/2 | 47,165 | 3 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
