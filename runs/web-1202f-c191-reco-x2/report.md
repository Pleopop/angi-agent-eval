# Evaluation report: web-1202f-c191-reco-x2

Scenario runs: 18. Model calls: 119. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 15/18 | 83.3% | 38 | 0 | 119 | 2,020,123 | 1,110,993 | 40,356 | 2,060,479 | 114,471 | 137,365 | 8.3 | 17.4 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 15/18 | 151,734 | 8 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c191-budget-suggest | check askBudget: dishes=10 / Mình tìm được vài món đặc trưng Hà Thành hợp khẩu vị của bạn trong mức ngân sách tham khảo nè:
- Ếch Om Chuối Đậu (hợp b |
| v40 | c191-budget-suggest | check askBudget: dishes=13 / Mình chưa biết bạn muốn giới hạn ở mức giá nào, nên danh sách này chưa được lọc theo ngân sách nhé.
🎯 Hợp khẩu vị của b |
| v40 | c191-spicy-list | check mixedGroups: taste=false community=true ai=true dishes=14 |
