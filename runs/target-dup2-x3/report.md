# Evaluation report: target-dup2-x3

Scenario runs: 12. Model calls: 134. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 11/12 | 91.7% | 40 | 1 | 134 | 2,828,901 | 2,036,117 | 45,174 | 2,874,075 | 239,506 | 261,280 | 12.9 | 17.8 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v30 | 11/12 | 201,941 | 11 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v30 | c-extend-then-budget | turn 1: HTTP 503 AGENT_UNAVAILABLE; check fullPlan: items=0 days=0; check days4: numDays=4 daysWithDishes=0; check newDraft: Mình ghi nhận ngân sách 200 nghìn mỗi ngày cho lịch 4 ngày. Bạn muốn khám phá ẩm thực ở đâu? |
