# Evaluation report: c248-wt1212d-x1

Scenario runs: 1. Model calls: 134. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 0/1 | 0.0% | 39 | 9 | 134 | 2,832,293 | 1,757,982 | 41,103 | 2,873,396 | 2,873,396 | n/a | 12.3 | 26.1 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 0/1 | 2,873,396 | 134 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | c248-replay | turn 1: HTTP 500 INTERNAL_ERROR; turn 9: HTTP 500 INTERNAL_ERROR; turn 12: HTTP 500 INTERNAL_ERROR; turn 16: HTTP 500 INTERNAL_ERROR; turn 17: HTTP 500 INTERNAL_ERROR; turn 22: HTTP 500 INTERNAL_ERROR; turn 23: HTTP 500 INTERNAL_ERROR; turn 24: HTTP 500 INTERNAL_ERROR; turn 29: HTTP 500 INTERNAL_ERROR |
