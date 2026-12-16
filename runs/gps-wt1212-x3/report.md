# Evaluation report: gps-wt1212-x3

Scenario runs: 3. Model calls: 18. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 0/3 | 0.0% | 9 | 0 | 18 | 435,560 | 299,646 | 3,708 | 439,268 | 146,423 | n/a | 6.0 | 8.9 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 0/3 | 146,268 | 6 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | gps-near | turn 2: unverified dish claim "gamuda, gamuda gardens, cách vị trí hiện" 35000; no data check could be made |
| v50 | gps-near | turn 2: unverified dish claim "gamuda, gamuda gardens, cách vị trí hiện" 35000; no data check could be made |
| v50 | gps-near | turn 2: unverified dish claim "gamuda, gamuda gardens, cách vị trí hiện" 35000; no data check could be made |
