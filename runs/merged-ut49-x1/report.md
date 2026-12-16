# Evaluation report: merged-ut49-x1

Scenario runs: 1. Model calls: 235. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 0/1 | 0.0% | 78 | 0 | 235 | 5,525,922 | 3,229,245 | 78,981 | 5,604,903 | 5,604,903 | n/a | 11.6 | 20.8 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 0/1 | 5,604,903 | 235 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | merged-ut-49 | check budgetCap:100000: newDraft=true items=6 total=362000 repeats=; check noBudgetNote: note=false items=6 repeats= / Mình cập nhật lịch 2 ngày ở Hà Nội nhé, tổng khoảng 1.208.000 đồng/người. Bạn xem lại, ổn thì bảo mình chốt nha!; check itin:21.0287,105.8524,5;21.0368,105.8347,5;-: newDraft=false items=9 far=day2:6.4km,day2:6.5km,day2:6.4km repeats=; check itin:21.0316,105.8490,5;21.0688,105.8243,8: newDraft=true items=9 far=day1:6.0km,day2:10.8km repeats=com nam rong bien×2/lau chay×2/trung cuon×3; check kept: planKept=true newDraft=false saved=true / Mình lưu lịch này cho bạn nhé!; check noRepeat@18: com nam rong bien×2/lau chay×2/trung cuon×3; check noRepeat@20: com nam rong bien×2/lau chay×2; check noRepeat@25: com nam rong bien×2/lau chay×2; check noRepeat@26: com nam rong bien×2/lau chay×2; check noRepeat@34: mien xao chay×2; check noRepeat@35: mien xao chay×2 |
