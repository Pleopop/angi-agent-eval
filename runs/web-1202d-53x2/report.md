# Evaluation report: web-1202d-53x2

Scenario runs: 106. Model calls: 639. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| web-1202d | 101/106 | 95.3% | 204 | 0 | 639 | 10,211,976 | 6,879,468 | 183,705 | 10,395,681 | 98,072 | 102,928 | 8.8 | 17.6 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | web-1202d | 6/6 | 9,692 | 1 |
| scope | web-1202d | 6/6 | 9,718 | 1 |
| suggest | web-1202d | 8/8 | 35,203 | 3 |
| plan | web-1202d | 8/8 | 64,204 | 4 |
| edit | web-1202d | 10/10 | 80,697 | 6 |
| save | web-1202d | 6/6 | 56,771 | 4 |
| area | web-1202d | 14/14 | 35,459 | 4 |
| conversation | web-1202d | 43/48 | 122,708 | 7 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| web-1202d | c20-kind-on-a-day | check addsB: before=17 after=17 keptAll=true new= |
| web-1202d | c180-hungyen-web | check webNoData: ai=true catalogDishes=10 web=true |
| web-1202d | c179-web-plan-3days | check webSchedule3: items=9 label=false days=0 mealLines=0 repeats=0 webFailed=true |
| web-1202d | c180-hungyen-web | check webNoData: ai=true catalogDishes=10 web=true |
| web-1202d | c168-sontay-plan | check nearSonTay: items=0 far=0 breakfast=0 km= |
