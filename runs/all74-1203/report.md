# Evaluation report: all74-1203

Scenario runs: 74. Model calls: 438. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 56/74 | 75.7% | 153 | 0 | 438 | 7,995,005 | 3,681,932 | 155,240 | 8,150,245 | 110,138 | 145,540 | 10.2 | 18.8 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v40 | 3/3 | 9,849 | 1 |
| scope | v40 | 3/3 | 9,865 | 1 |
| suggest | v40 | 4/4 | 36,873 | 3 |
| plan | v40 | 4/4 | 67,266 | 5 |
| edit | v40 | 5/5 | 88,785 | 6 |
| save | v40 | 3/3 | 110,452 | 6 |
| area | v40 | 7/7 | 37,072 | 4 |
| conversation | v40 | 27/45 | 79,829 | 5 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c14-add-kind | check list: lines=0 |
| v40 | c189-web-plan-edit | check webSchedule3: items=0 label=true days=3 mealLines=9 repeats=0 webFailed=false; check replace:1/lunch: othersKept=true was= now=; check remove:2/dinner: othersKept=true was= now= |
| v40 | c179-web-plan-3days | check webSchedule3: items=0 label=true days=3 mealLines=9 repeats=0 webFailed=false |
| v40 | c180-hungyen-web | check webNoData: ai=false catalogDishes=0 web=true |
| v40 | c168-sontay-plan | check nearSonTay: items=0 far=0 breakfast=0 km= |
| v40 | c191-hungyen-plan | check noDataKeep: kept=true newDraft=false angiChars=0 web=true /  |
| v40 | c191-spicy-list | check mixedGroups: taste=true community=false ai=true dishes=12 |
| v40 | c192-replay | turn 19: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
| v40 | web10-01-michelin-text | no data check could be made |
| v40 | web10-02-michelin-chip | no data check could be made |
| v40 | web10-03-pho-chip | no data check could be made |
| v40 | web10-04-cafe-text | no data check could be made |
| v40 | web10-05-hue-chip | no data check could be made |
| v40 | web10-06-danang-text | no data check could be made |
| v40 | web10-07-schedule2-chip | no data check could be made |
| v40 | web10-08-likes-chip | no data check could be made |
| v40 | web10-09-street-text | no data check could be made |
| v40 | web10-10-after-plan-text | no data check could be made |
