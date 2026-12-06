# Evaluation report: fix1205e-x2

Scenario runs: 18. Model calls: 1241. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 7/18 | 38.9% | 401 | 1 | 1241 | 27,735,341 | 14,809,066 | 369,355 | 28,104,696 | 1,561,372 | 4,014,957 | 9.9 | 15.7 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 7/18 | 527,057 | 28 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | c192-replay | check hnDishes#3: dishes=2 |
| v50 | c193-replay | check hnDishes: dishes=2; check hnDishes#2: dishes=2; check saved: Mình đã sửa lịch: bỏ Cafe trứng. Tổng giờ khoảng 1.139.000 đồng/người; bạn xem lại, ổn thì bảo mình chốt nhé! |
| v50 | chain-itinerary | check itin:21.0362,105.7906,6;21.0466,105.8888,6;20.9714,105.7788,6: newDraft=true items=9 far=day3:6.0km,day3:6.1km,day3:6.9km repeats=; check itin:21.0362,105.7906,6;21.0466,105.8888,6;21.0285,105.8542,5: newDraft=true items=9 far=day1:6.9km repeats= |
| v50 | merged-5-58 | draft check: the added dish replaced an existing one; check notFromOffered: items=9 fromOffered=3; check webSchedule3: items=8 label=false days=0 mealLines=0 repeats=0 webFailed=true; check webList: label=true places=9; check likesPlan: basis=community items=6 liked=2 total=600000 ids=221,284,659,661,675,705; check likesPlan: basis=community items=6 liked=2 total=600000 ids=221,284,659,661,675,705; check budgetNoAi: dishes=0 priced=0 ai=false; check noRepeat@86: my quang tom thit×2; check noRepeat@94: cha oc hap la buoi×2 |
| v50 | c193-replay-newuser | check hnDishes: dishes=2; check hnDishes#2: dishes=1 |
| v50 | c192-replay | check hnDishes#3: dishes=1 |
| v50 | c193-replay | check hnDishes: dishes=2; check saved: Mình bỏ Cafe trứng nhé, tổng giờ khoảng 1.139.000 đồng/người. Bạn xem lại, ổn thì mình chốt luôn nhé. |
| v50 | chain-itinerary | check itin:21.0362,105.7906,6;21.0466,105.8888,6;20.9714,105.7788,6: newDraft=true items=9 far=day3:6.0km,day3:6.1km,day3:6.1km repeats= |
| v50 | chain-budget | check planOk#2: newDraft=false items=9 days=3 repeats= total=1524000 / Mình hiểu bạn muốn giới hạn cả chuyến ở 600.000 đồng. Món Đậu Chiên Xù bạn nêu cần gắn với một ngày cụ thể trong bữa tối |
| v50 | merged-5-58 | turn 94: HTTP 503 AGENT_UNAVAILABLE; c168-sontay-plan: reply is empty; draft check: the added dish replaced an existing one; check nearSonTay: items=8 far=8 breakfast=3 km=43.1,41.0,38.4,38.4,36.5,41.1,38.1,35.4; check noBreakfast: items=9 far=3 breakfast=3 km=43.1,8.6,8.6,38.4,8.5,8.5,41.1,3.0,3.0; check budgetNoAi: dishes=0 priced=0 ai=false; check noRepeat@69: ramen tantan cay×2; check noRepeat@78: xoi chien ga nuong doi×2 |
| v50 | c193-replay-newuser | check hnDishes#2: dishes=1; check hnDishes#4: dishes=0 |
