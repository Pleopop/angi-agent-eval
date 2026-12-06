# Evaluation report: web-1202i-budget-x3

Scenario runs: 6. Model calls: 39. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 4/6 | 66.7% | 12 | 0 | 39 | 580,194 | 298,251 | 9,579 | 589,773 | 98,296 | 147,443 | 7.8 | 15.1 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 4/6 | 128,160 | 9 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c191-budget-suggest | check budgetNoAi: dishes=14 priced=14 ai=true |
| v40 | c191-budget-plan | check budgetPlanOpen: items=4 claimsFit=false basis=personalized / Ngày thứ hai gần nơi ăn chưa có đủ lựa chọn cho bữa sáng và bữa tối; món gần nhất cách lần lượt khoảng 19 km và 0 km. Mình để trống hai bữa  |
