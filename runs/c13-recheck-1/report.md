# Evaluation report: c13-recheck-1

Scenario runs: 6. Model calls: 113. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 2/6 | 33.3% | 30 | 0 | 113 | 2,665,929 | 1,533,878 | 22,140 | 2,688,069 | 448,012 | 1,344,035 | 9.1 | 15.9 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v30 | 2/6 | 451,275 | 19 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v30 | c13-add-named-dish | check adds: before=9 after=11 keptAll=true new=3/breakfast/990,3/lunch/990 |
| v30 | c20-kind-on-a-day | check askMeal: Mình thêm Bia sapporo vào bữa trưa ngày 1 nhé, tổng giờ khoảng 1.895.000 đồng/người. Bạn xem lại, ổn thì mình  |
| v30 | c20-kind-on-a-day | check askMeal: Mình chưa tìm được món uống phù hợp để thêm vào ngày 1, nên chưa thể cập nhật lịch. Bạn muốn mình giữ nguyên l; check addsB: before=13 after=13 keptAll=true new= |
| v30 | c20-kind-on-a-day | check askMeal: Mình thêm Cà Phê nâu vào bữa sáng ngày 1; Bia sapporo vào bữa trưa ngày 1; Bia hơi vào bữa tối ngày 1 nhé, tổn |
