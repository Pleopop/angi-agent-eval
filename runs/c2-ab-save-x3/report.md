# Evaluation report: c2-ab-save-x3

Scenario runs: 6. Model calls: 38. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 3/3 | 100.0% | 12 | 0 | 19 | 291,249 | 243,303 | 5,436 | 296,685 | 98,895 | 98,895 | 2.4 | 14.2 |
| v31 | 1/3 | 33.3% | 12 | 0 | 19 | 229,621 | 198,513 | 5,674 | 235,295 | 78,432 | 235,295 | 2.1 | 13.3 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| save | v30 | 3/3 | 89,642 | 6 |
| save | v31 | 1/3 | 71,965 | 6 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v31 | save-confirm | committed should be true |
| v31 | save-confirm | committed should be true |
