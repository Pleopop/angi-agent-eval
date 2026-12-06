# Evaluation report: web-1202k-63x2

Scenario runs: 126. Model calls: 743. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 123/126 | 97.6% | 244 | 0 | 743 | 12,612,251 | 5,913,513 | 254,204 | 12,866,455 | 102,115 | 104,605 | 9.4 | 17.6 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v40 | 6/6 | 9,908 | 1 |
| scope | v40 | 6/6 | 9,911 | 1 |
| suggest | v40 | 8/8 | 36,073 | 3 |
| plan | v40 | 8/8 | 46,077 | 3 |
| edit | v40 | 10/10 | 108,579 | 7 |
| save | v40 | 6/6 | 82,389 | 5 |
| area | v40 | 14/14 | 36,472 | 4 |
| conversation | v40 | 65/68 | 124,881 | 7 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c17-drink-and-budget | check mainKept: newDraft=true meals=6 noMain=0 total=138000 |
| v40 | c-extend-then-budget | check newDraft: Ngân sách bạn nêu là 200.000 đồng mỗi ngày, nên mình hiểu tổng cho chuyến bốn ngày là 800.000 đồng. Mình chưa  |
| v40 | c191-budget-plan | check budgetPlanOpen: items=4 claimsFit=false basis=personalized / Ngày 2 chưa có quán ăn sáng gần các bữa khác; gần nhất cách khoảng 19 km. Bữa tối ngày 2 cũng chưa xếp được món phù hợp quanh các bữa còn lạ |
