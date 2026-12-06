# Evaluation report: c192-1203c-x2

Scenario runs: 2. Model calls: 115. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 0/2 | 0.0% | 40 | 0 | 115 | 2,551,476 | 1,420,605 | 41,038 | 2,592,514 | 1,296,257 | n/a | 10.5 | 21.3 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 0/2 | 1,319,817 | 58 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c192-replay | turn 11: unfilled template slot; turn 19: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
| v40 | c192-replay | turn 19: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
