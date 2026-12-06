# Evaluation report: web-1202l-budget-x3

Scenario runs: 21. Model calls: 165. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 20/21 | 95.2% | 48 | 0 | 165 | 3,216,978 | 1,442,238 | 61,043 | 3,278,021 | 156,096 | 163,901 | 12.1 | 16.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| plan | v40 | 3/3 | 44,385 | 3 |
| conversation | v40 | 17/18 | 136,078 | 9 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c191-budget-suggest | check askBudget: dishes=14 claimsFit=true saysNoLimit=true / Mình giữ ý món ngon Hà Thành và tìm món hợp ngân sách theo sở thích của bạn nhé:
🎯 Hợp khẩu vị của bạn:
- Rạm cháy tiêu |
