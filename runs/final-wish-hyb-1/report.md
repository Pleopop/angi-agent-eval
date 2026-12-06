# Evaluation report: final-wish-hyb-1

Scenario runs: 108. Model calls: 707. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 34/36 | 94.4% | 77 | 0 | 240 | 4,699,011 | 3,183,158 | 58,851 | 4,757,862 | 132,163 | 139,937 | 7.4 | 16.0 |
| v31 | 31/36 | 86.1% | 79 | 0 | 254 | 4,618,338 | 3,181,863 | 59,735 | 4,678,073 | 129,946 | 150,906 | 7.8 | 14.6 |
| v40 | 33/36 | 91.7% | 80 | 0 | 213 | 3,803,796 | 2,597,836 | 52,186 | 3,855,982 | 107,111 | 116,848 | 6.9 | 12.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v30 | 3/3 | 8,987 | 1 |
| chat | v31 | 3/3 | 8,980 | 1 |
| chat | v40 | 3/3 | 8,897 | 1 |
| scope | v30 | 3/3 | 9,017 | 1 |
| scope | v31 | 3/3 | 9,007 | 1 |
| scope | v40 | 3/3 | 8,915 | 1 |
| suggest | v30 | 4/4 | 35,852 | 3 |
| suggest | v31 | 4/4 | 45,978 | 4 |
| suggest | v40 | 4/4 | 34,715 | 3 |
| plan | v30 | 4/4 | 98,031 | 5 |
| plan | v31 | 4/4 | 76,876 | 4 |
| plan | v40 | 4/4 | 69,782 | 4 |
| edit | v30 | 5/5 | 133,331 | 7 |
| edit | v31 | 4/5 | 133,153 | 7 |
| edit | v40 | 4/5 | 107,564 | 6 |
| save | v30 | 3/3 | 87,213 | 6 |
| save | v31 | 2/3 | 64,286 | 4 |
| save | v40 | 3/3 | 62,916 | 4 |
| area | v30 | 7/7 | 36,089 | 4 |
| area | v31 | 7/7 | 44,856 | 4 |
| area | v40 | 7/7 | 34,953 | 3 |
| conversation | v30 | 5/7 | 427,098 | 17 |
| conversation | v31 | 4/7 | 373,324 | 18 |
| conversation | v40 | 5/7 | 323,316 | 16 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | edit-add-dish | draft check: the added dish replaced an existing one |
| v31 | edit-add-dish | draft check: the added dish replaced an existing one |
| v31 | save-confirm | committed should be true |
| v30 | c13-add-named-dish | check adds: before=9 after=11 keptAll=true new=3/lunch/990,3/dinner/990 |
| v40 | c17-drink-and-budget | check mainKept: newDraft=false meals=9 noMain=0 total=920000 |
| v31 | c16-add-from-list | check list: lines=0 |
| v40 | c20-kind-on-a-day | check askMeal: Mình thêm Cà Phê nâu vào bữa sáng ngày 1; Bia sapporo vào bữa trưa ngày 1; Bia hơi vào bữa tối ngày 1 nhé, tổn |
| v31 | c17-drink-and-budget | check list: lines=0; check askMeal: Mình thêm Cà Phê nâu vào bữa sáng ngày 1; Bia sapporo vào bữa trưa ngày 1; Bia hơi vào bữa tối ngày 1 nhé, tổn; check addsB: before=13 after=13 keptAll=true new= |
| v31 | c20-kind-on-a-day | check askMeal: Mình thêm Cà Phê nâu vào bữa sáng ngày 1 nhé, tổng giờ khoảng 1.920.000 đồng/người. Bạn xem lại, ổn thì mình c |
| v30 | c20-kind-on-a-day | check askMeal: Mình thêm Cà Phê nâu vào bữa sáng ngày 1; Bia sapporo vào bữa trưa ngày 1; Bia hơi vào bữa tối ngày 1 nhé, tổn |
