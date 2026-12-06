# Evaluation report: c192-1203b-x2

Scenario runs: 2. Model calls: 129. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 0/2 | 0.0% | 40 | 0 | 129 | 2,982,689 | 1,450,273 | 44,050 | 3,026,739 | 1,513,370 | n/a | 9.9 | 22.0 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 0/2 | 1,529,058 | 65 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c192-replay | turn 19: unfilled template slot; no data check could be made |
| v40 | c192-replay | no data check could be made |
