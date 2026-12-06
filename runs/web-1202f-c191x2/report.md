# Evaluation report: web-1202f-c191x2

Scenario runs: 18. Model calls: 97. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 14/18 | 77.8% | 36 | 0 | 97 | 1,571,239 | 1,048,291 | 34,544 | 1,605,783 | 89,210 | 114,699 | 11.6 | 17.5 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 14/18 | 66,876 | 4 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c191-budget-suggest | check askBudget: dishes=0 / Bạn muốn mình gợi ý món ở khu vực nào?; check budgetNoAi: dishes=0 priced=0 ai=false |
| v40 | c191-spicy-list | check mixedGroups: taste=false community=true ai=true dishes=11 |
| v40 | c191-budget-suggest | check budgetNoAi: dishes=0 priced=0 ai=false |
| v40 | c191-spicy-list | check mixedGroups: taste=false community=true ai=true dishes=12 |
