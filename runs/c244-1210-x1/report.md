# Evaluation report: c244-1210-x1

Scenario runs: 22. Model calls: 100. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 19/22 | 86.4% | 32 | 0 | 100 | 1,566,589 | 650,874 | 31,687 | 1,598,276 | 72,649 | 84,120 | 9.9 | 18.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| suggest | v50 | 10/11 | 40,672 | 3 |
| edit | v50 | 4/4 | 166,920 | 8 |
| plan | v50 | 5/7 | 75,324 | 4 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | c244-add-dishes | proposal should be true |
| v50 | c244-plan-spicy | proposal should be true |
| v50 | c244-sour-spicy | turn 1: unverified dish claim "ợp bữa trưa, bữa tối, bữa phụ)" 45000 |
