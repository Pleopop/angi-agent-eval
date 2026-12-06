# Evaluation report: c192-1203d-x2

Scenario runs: 2. Model calls: 115. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 0/2 | 0.0% | 40 | 0 | 115 | 2,629,355 | 1,351,679 | 40,626 | 2,669,981 | 1,334,991 | n/a | 9.9 | 22.6 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 0/2 | 1,349,139 | 58 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c192-replay | turn 15: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
| v40 | c192-replay | turn 19: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
