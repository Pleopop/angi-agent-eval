# Evaluation report: long5-dev7894ffa-x2

Scenario runs: 10. Model calls: 663. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 1/10 | 10.0% | 236 | 0 | 663 | 14,302,038 | 7,631,340 | 187,381 | 14,489,419 | 1,448,942 | 14,489,419 | 8.7 | 14.7 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 1/10 | 1,396,323 | 63 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | c193-replay | check saved: Mình đã sửa lịch: bỏ Cafe trứng. Tổng giờ khoảng 1.126.000 đồng/người; bạn xem lại, ổn thì bảo mình chốt nhé! |
| v50 | c133-replay | turn 15: unverified dish claim "ợp bữa trưa, bữa tối, bữa phụ)" 45000; check budgetCap:1000000: newDraft=true items=13 total=1918000 repeats= |
| v50 | c195-replay | check hnDishes#2: dishes=0; check planOk: newDraft=false items=0 days=0 repeats= total=0 / Mình hiểu là bạn muốn lên lịch ăn ở Hà Nội. Bạn đi mấy ngày? Nếu biết ngày khởi hành thì nói luôn nhé.; check budgetCap:1000000: newDraft=false items=0 total=0 repeats=; check budgetCap:5000000: newDraft=false items=0 total=0 repeats=; check likesPlan: basis=personalized items=9 liked=5 total=1236000 ids=239,298,411,472,524,537,638,661,675 |
| v50 | c196-replay | check planOk: newDraft=false items=0 days=0 repeats= total=0 / Mình lên lịch ăn cho bạn nhé! Bạn muốn đi ăn ở đâu và trong mấy ngày?; check budgetCap:1000000: newDraft=false items=0 total=0 repeats=; check near:21.0245,105.8590,5: dishes=0 far=0 km=; check hnDishes#3: dishes=0 |
| v50 | c227-replay | check hnDishes#2: dishes=2; check hnDishes#4: dishes=0; check budgetCap:500000: newDraft=true items=9 total=1097000 repeats=; check itin:21.0293,105.8355,5;21.0245,105.8530,5;-: newDraft=false items=9 far= repeats= |
| v50 | c193-replay | check hnDishes: dishes=2; check hnDishes#2: dishes=2; check saved: Mình đã sửa lịch: bỏ Cafe trứng. Tổng giờ khoảng 1.139.000 đồng/người; bạn xem lại, ổn thì bảo mình chốt nhé! |
| v50 | c195-replay | check planOk: newDraft=false items=0 days=0 repeats= total=0 / Mình hiểu bạn muốn lên lịch ăn ở Hà Nội. Bạn đi mấy ngày? Nếu đã biết ngày khởi hành thì nói mình luôn nhé.; check budgetCap:1000000: newDraft=false items=0 total=0 repeats=; check budgetCap:5000000: newDraft=false items=0 total=0 repeats=; check likesPlan: basis=personalized items=9 liked=5 total=1236000 ids=239,298,411,472,524,537,638,661,675 |
| v50 | c196-replay | check planOk: newDraft=false items=0 days=0 repeats= total=0 / Mình hiểu bạn muốn lên lịch đi ăn rồi nhé. Bạn muốn đi ở đâu và trong bao lâu?; check budgetCap:1000000: newDraft=false items=0 total=0 repeats=; check near:21.0245,105.8590,5: dishes=0 far=0 km=; check hnDishes#3: dishes=0 |
| v50 | c227-replay | check hnDishes#3: dishes=2; check budgetCap:500000: newDraft=true items=9 total=758000 repeats=; check itin:21.0293,105.8355,5;21.0245,105.8530,5;-: newDraft=false items=9 far= repeats= |
