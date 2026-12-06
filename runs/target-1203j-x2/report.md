# Evaluation report: target-1203j-x2

Scenario runs: 16. Model calls: 355. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 4/16 | 25.0% | 118 | 0 | 355 | 8,657,044 | 4,103,744 | 125,358 | 8,782,402 | 548,900 | 2,195,601 | 10.7 | 20.3 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| edit | v40 | 2/2 | 88,715 | 6 |
| save | v40 | 2/2 | 110,774 | 6 |
| conversation | v40 | 0/12 | 473,700 | 18 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c13-add-named-dish | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c17-drink-and-budget | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c109-spicy-after-specialty | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c178-hoguom-dinner | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c192-replay | turn 16: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
| v40 | c193-replay | turn 6: unverified dish claim "ả cá hàn quốc" 95000; turn 7: unverified dish claim "ả cá hàn quốc" 95000; turn 8: unverified dish claim "ả cá hàn quốc" 95000; turn 16: unverified dish claim "ò bắp ướp lạnh với dầu ớt" 290000; no data check could be made |
| v40 | c13-add-named-dish | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c17-drink-and-budget | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c109-spicy-after-specialty | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c178-hoguom-dinner | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c192-replay | turn 16: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
| v40 | c193-replay | turn 6: unverified dish claim "ả cá hàn quốc" 95000; turn 7: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
