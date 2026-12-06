# Evaluation report: c192-1203a-x2

Scenario runs: 2. Model calls: 127. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 0/2 | 0.0% | 40 | 2 | 127 | 3,037,790 | 1,420,737 | 45,226 | 3,083,016 | 1,541,508 | n/a | 10.7 | 21.1 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 0/2 | 1,665,346 | 64 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c192-replay | turn 9: HTTP 503 AGENT_UNAVAILABLE; turn 16: unverified dish claim "ả cá hàn quốc" 95000; turn 17: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
| v40 | c192-replay | turn 9: HTTP 503 AGENT_UNAVAILABLE; turn 16: unverified dish claim "ả cá hàn quốc" 95000; turn 17: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
