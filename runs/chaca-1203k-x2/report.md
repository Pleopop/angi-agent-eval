# Evaluation report: chaca-1203k-x2

Scenario runs: 8. Model calls: 272. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 4/8 | 50.0% | 90 | 0 | 272 | 7,658,721 | 3,285,287 | 92,470 | 7,751,191 | 968,899 | 1,937,798 | 11.3 | 22.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 4/8 | 1,362,489 | 57 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c192-replay | turn 19: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
| v40 | c193-replay | no data check could be made |
| v40 | c192-replay | no data check could be made |
| v40 | c193-replay | no data check could be made |
