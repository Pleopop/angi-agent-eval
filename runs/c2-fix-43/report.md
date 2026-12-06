# Evaluation report: c2-fix-43

Scenario runs: 43. Model calls: 286. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v31 | 41/43 | 95.3% | 91 | 1 | 286 | 4,467,724 | 3,149,265 | 76,867 | 4,544,591 | 105,688 | 110,844 | 7.9 | 16.7 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v31 | 3/3 | 9,301 | 1 |
| scope | v31 | 3/3 | 9,332 | 1 |
| suggest | v31 | 4/4 | 34,664 | 3 |
| plan | v31 | 4/4 | 64,439 | 4 |
| edit | v31 | 5/5 | 97,728 | 7 |
| save | v31 | 2/3 | 91,491 | 7 |
| area | v31 | 7/7 | 34,773 | 4 |
| conversation | v31 | 13/14 | 195,059 | 12 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v31 | save-interjection | turn 1: HTTP 503 AGENT_UNAVAILABLE; proposal should be true |
| v31 | c-extend-then-budget | check newDraft: Mình đã cập nhật ngân sách theo mức 200.000 đồng mỗi ngày, nhưng lịch hiện tại chưa khớp với ngân sách mới nên |
