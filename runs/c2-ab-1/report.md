# Evaluation report: c2-ab-1

Scenario runs: 86. Model calls: 569. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 40/43 | 93.0% | 89 | 0 | 280 | 5,738,806 | 3,848,301 | 72,446 | 5,811,252 | 135,145 | 145,281 | 12.0 | 22.3 |
| v31 | 42/43 | 97.7% | 90 | 0 | 289 | 4,449,728 | 2,846,631 | 77,772 | 4,527,500 | 105,291 | 107,798 | 11.2 | 22.4 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | v30 | 3/3 | 9,288 | 1 |
| chat | v31 | 3/3 | 9,283 | 1 |
| scope | v30 | 3/3 | 9,312 | 1 |
| scope | v31 | 3/3 | 9,304 | 1 |
| suggest | v30 | 4/4 | 37,875 | 3 |
| suggest | v31 | 4/4 | 34,639 | 3 |
| plan | v30 | 4/4 | 74,582 | 4 |
| plan | v31 | 4/4 | 62,015 | 4 |
| edit | v30 | 5/5 | 143,824 | 7 |
| edit | v31 | 5/5 | 97,717 | 7 |
| save | v30 | 3/3 | 115,520 | 6 |
| save | v31 | 2/3 | 74,048 | 6 |
| area | v30 | 7/7 | 38,220 | 4 |
| area | v31 | 7/7 | 52,545 | 4 |
| conversation | v30 | 11/14 | 264,704 | 11 |
| conversation | v31 | 14/14 | 198,502 | 12 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v31 | save-confirm | committed should be true |
| v30 | c13-add-named-dish | check adds: before=10 after=10 keptAll=true new= |
| v30 | c131-korean | check replaceKorean:1/lunch:x: othersKept=true was=Sushi tổng hợp now=Sushi tổng hợp |
| v30 | c109-spicy-after-specialty | check notFromOffered: items=0 fromOffered=0 |
