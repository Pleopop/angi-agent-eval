# Evaluation report: ut-old-fill-c

Scenario runs: 8. Model calls: 38. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v11 | 3/4 | 75.0% | 11 | 0 | 14 | 154,730 | 89,399 | 5,205 | 159,935 | 39,984 | 53,312 | 2.3 | 9.2 |
| v20 | 2/4 | 50.0% | 8 | 0 | 24 | 342,810 | 146,787 | 8,440 | 351,250 | 87,813 | 175,625 | 12.2 | 19.6 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v11 | 3/4 | 44,938 | 4 |
| conversation | v20 | 2/4 | 71,350 | 5 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v20 | ut-069-day2-veg | turn 2: unfilled template slot; no data check could be made |
| v11 | ut-148-days-up-accept | check daysNow:3: numDays=2 daysWithDishes=2 repeats= |
| v20 | ut-120-near-me | check asks: newDraft=false dishes=10 / Mình nghĩ bạn có thể thử Bò tiêu đen trên đĩa nóng ở Nhà hàng May Mắn (Fortuna Hotel, Láng Hạ, 6B Láng Hạ), khoảng 400.000 đồng; hoặc Mỳ E-f |
