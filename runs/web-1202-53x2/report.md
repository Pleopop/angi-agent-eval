# Evaluation report: web-1202-53x2

Scenario runs: 106. Model calls: 654. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 98/106 | 92.5% | 210 | 0 | 654 | 10,592,202 | 7,082,520 | 187,399 | 10,779,601 | 101,694 | 109,996 | 8.2 | 17.5 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v40 | 6/6 | 9,700 | 1 |
| scope | v40 | 6/6 | 9,728 | 1 |
| suggest | v40 | 8/8 | 35,260 | 3 |
| plan | v40 | 8/8 | 65,698 | 4 |
| edit | v40 | 10/10 | 102,209 | 7 |
| save | v40 | 4/6 | 78,981 | 5 |
| area | v40 | 13/14 | 42,461 | 4 |
| conversation | v40 | 43/48 | 133,480 | 7 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | save-confirm | committed should be true |
| v40 | c168-sontay-plan | check nearSonTay: items=3 far=3 breakfast=1 km=26.0,15.5,15.5 |
| v40 | save-confirm | committed should be true |
| v40 | noithanh-suggest | check insideZone: dishes=0 outer=0 |
| v40 | c20-kind-on-a-day | check addsB: before=17 after=17 keptAll=true new= |
| v40 | c131-korean | turn 2: unverified dish claim "ả cá hàn quốc" 95000; check replaceKorean:1/lunch:x: othersKept=true was=Sushi tổng hợp now=Sushi tổng hợp |
| v40 | c109-spicy-after-specialty | check notFromOffered: items=0 fromOffered=0 |
| v40 | c168-sontay-plan | check nearSonTay: items=3 far=3 breakfast=1 km=26.0,29.7,29.7 |
