# Evaluation report: web-1202c-fix-x3

Scenario runs: 39. Model calls: 256. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| web-1202c | 37/39 | 94.9% | 78 | 0 | 256 | 4,230,297 | 2,964,410 | 76,782 | 4,307,079 | 110,438 | 116,408 | 9.5 | 18.3 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| plan | web-1202c | 3/3 | 64,332 | 4 |
| save | web-1202c | 9/9 | 79,258 | 5 |
| area | web-1202c | 6/6 | 125,802 | 9 |
| conversation | web-1202c | 19/21 | 94,865 | 6 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| web-1202c | c187-suggest-then-plan | check planMade: items=0 fromList=0 |
| web-1202c | c182-community-plan | check fromList: items=0 fromList=0 mostRepeats=0 |
