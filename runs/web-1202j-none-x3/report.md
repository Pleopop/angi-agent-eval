# Evaluation report: web-1202j-none-x3

Scenario runs: 42. Model calls: 236. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 39/42 | 92.9% | 81 | 0 | 236 | 3,902,729 | 1,868,032 | 68,384 | 3,971,113 | 94,550 | 101,823 | 7.5 | 16.4 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| plan | v40 | 3/3 | 89,190 | 6 |
| edit | v40 | 3/3 | 59,140 | 4 |
| save | v40 | 3/3 | 59,024 | 4 |
| area | v40 | 6/6 | 79,085 | 6 |
| conversation | v40 | 24/27 | 64,302 | 4 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c180-hungyen-web | check webNoData: ai=true catalogDishes=12 web=true |
| v40 | c180-hungyen-web | check webNoData: ai=true catalogDishes=11 web=true |
| v40 | c191-itinerary | check itinerary191: day1=3 far1=2 km1=7.3,5.3,9.1 day2=3 far2=1 day3=3 / Mình chưa tìm thấy chỗ ăn ở Phú Thọ trong dữ liệu, nên ngày 3 hiện dùng toàn khu vực Hà Nội. ANGI hiện mới có dữ liệu ở Thành phố Hà Nội; bạn muốn đổi ngày 3 sa |
