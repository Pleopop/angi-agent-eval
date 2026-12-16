# Evaluation report: c244-1210b-x1

Scenario runs: 7. Model calls: 42. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 6/7 | 85.7% | 11 | 0 | 42 | 623,297 | 202,143 | 11,081 | 634,378 | 90,625 | 105,730 | 11.1 | 15.7 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| edit | v50 | 3/3 | 104,707 | 7 |
| conversation | v50 | 0/1 | 107,971 | 8 |
| suggest | v50 | 3/3 | 61,180 | 4 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | c131-korean | check replaceKorean:1/lunch:x: othersKept=true was=Lưỡi vịt Trùng Khánh now=Canh kim chi thịt heo |
