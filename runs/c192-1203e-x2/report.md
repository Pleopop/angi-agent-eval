# Evaluation report: c192-1203e-x2

Scenario runs: 2. Model calls: 119. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 0/2 | 0.0% | 40 | 0 | 119 | 2,720,559 | 1,466,438 | 42,229 | 2,762,788 | 1,381,394 | n/a | 10.6 | 23.8 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 0/2 | 1,390,205 | 61 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c192-replay | turn 19: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
| v40 | c192-replay | no data check could be made |
