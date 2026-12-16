# Evaluation report: ts04-wt1211-x1

Scenario runs: 1. Model calls: 29. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 0/1 | 0.0% | 11 | 0 | 29 | 592,629 | 368,926 | 8,869 | 601,498 | 601,498 | n/a | 10.2 | 17.7 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 0/1 | 601,498 | 29 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | story-4-before-trip | check noPastStart: startDate=null today=2026-12-11 said=false newDraft=true / Lịch 2 ngày ở Hà Nội xong rồi nè, tổng khoảng 165.000 đồng, vượt ngân sách bạn đặt. Mình nâng ngân sách lên mức này nhé; bạn muốn mình chọn lại món cho hợp ngân |
