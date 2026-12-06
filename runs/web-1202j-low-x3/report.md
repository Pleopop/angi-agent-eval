# Evaluation report: web-1202j-low-x3

Scenario runs: 42. Model calls: 234. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 42/42 | 100.0% | 81 | 0 | 234 | 3,867,348 | 1,701,009 | 82,713 | 3,950,061 | 94,049 | 94,049 | 9.1 | 17.3 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| plan | v40 | 3/3 | 89,468 | 6 |
| edit | v40 | 3/3 | 82,327 | 5 |
| save | v40 | 3/3 | 79,867 | 5 |
| area | v40 | 6/6 | 78,235 | 6 |
| conversation | v40 | 27/27 | 63,730 | 4 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
