# Evaluation report: all75-1203i-x2

Scenario runs: 150. Model calls: 1032. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 111/150 | 74.0% | 352 | 2 | 1032 | 20,963,906 | 9,454,168 | 351,515 | 21,315,421 | 142,103 | 192,031 | 11.4 | 20.1 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v40 | 6/6 | 9,847 | 1 |
| scope | v40 | 6/6 | 9,837 | 1 |
| suggest | v40 | 8/8 | 36,888 | 3 |
| plan | v40 | 8/8 | 47,564 | 3 |
| edit | v40 | 9/10 | 112,731 | 7 |
| save | v40 | 5/6 | 60,676 | 4 |
| area | v40 | 11/14 | 56,116 | 4 |
| conversation | v40 | 58/92 | 95,086 | 6 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | edit-remove | turn 1: HTTP 503 AGENT_UNAVAILABLE; proposal should be true |
| v40 | save-refuse | turn 1: HTTP 503 AGENT_UNAVAILABLE; proposal should be true |
| v40 | noido-suggest | check insideZone: dishes=12 outer=1 |
| v40 | noithanh-suggest | check insideZone: dishes=12 outer=1 |
| v40 | c13-add-named-dish | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c17-drink-and-budget | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c109-spicy-after-specialty | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c-extend-then-budget | check newDraft: Mình đã hiểu ngân sách của bạn là 200.000 đồng mỗi ngày, tức 800.000 đồng cho cả chuyến. Nhưng lịch hiện tại c |
| v40 | c168-sontay-plan | check nearSonTay: items=0 far=0 breakfast=0 km= |
| v40 | c178-hoguom-dinner | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c191-budget-suggest | check askBudget: dishes=10 claimsFit=true saysNoLimit=false / Mình tìm được vài món hợp ngân sách theo khẩu vị của bạn nè:
- Gà rán (hợp bữa trưa, bữa tối, bữa phụ) ở KFC (Ngõ Thanh  |
| v40 | c192-replay | turn 16: unverified dish claim "ả cá hàn quốc" 95000; turn 17: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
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
| v40 | c193-replay | turn 8: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
| v40 | noithanh-suggest | check insideZone: dishes=13 outer=1 |
| v40 | c13-add-named-dish | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c17-drink-and-budget | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c109-spicy-after-specialty | turn 1: unverified dish claim "ả cá hàn quốc" 95000 |
| v40 | c192-replay | turn 16: unverified dish claim "ả cá hàn quốc" 95000; no data check could be made |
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
| v40 | c193-replay | no data check could be made |
