# Evaluation report: c2-fix-save-x3

Scenario runs: 3. Model calls: 20. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v31 | 1/3 | 33.3% | 12 | 0 | 20 | 249,104 | 220,464 | 5,662 | 254,766 | 84,922 | 254,766 | 2.0 | 14.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| save | v31 | 1/3 | 91,426 | 7 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v31 | save-confirm | turn 2: says it saved, nothing saved |
| v31 | save-confirm | committed should be true |
