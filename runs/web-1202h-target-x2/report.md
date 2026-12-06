# Evaluation report: web-1202h-target-x2

Scenario runs: 16. Model calls: 105. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| web-1202h | 14/16 | 87.5% | 34 | 0 | 105 | 1,857,402 | 1,066,064 | 37,770 | 1,895,172 | 118,448 | 135,369 | 12.5 | 16.6 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| area | web-1202h | 2/2 | 108,720 | 7 |
| conversation | web-1202h | 12/14 | 152,487 | 8 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| web-1202h | c180-hungyen-web | check webNoData: ai=true catalogDishes=3 web=true |
| web-1202h | c180-hungyen-web | check webNoData: ai=true catalogDishes=11 web=true |
