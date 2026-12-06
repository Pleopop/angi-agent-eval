# Evaluation report: c2-final-save-x3

Scenario runs: 6. Model calls: 35. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v31 | 5/6 | 83.3% | 18 | 0 | 35 | 498,634 | 410,565 | 11,000 | 509,634 | 84,939 | 101,927 | 2.7 | 17.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| save | v31 | 5/6 | 98,794 | 6 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v31 | save-confirm | committed should be true |
