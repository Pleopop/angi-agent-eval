# Evaluation report: c193-1203h-x2b

Scenario runs: 1. Model calls: 0. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 0/1 | 0.0% | 22 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | n/a | 10.6 | 20.8 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 0/1 | 0 | 0 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c193-replay | turn 21: HTTP 429 AGENT_UNAVAILABLE; turn 22: HTTP 429 AGENT_UNAVAILABLE; reply is empty; turn 7: unverified dish claim "ả cá hàn quốc" 95000; turn 8: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
