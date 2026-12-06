# Evaluation report: web-1202b-fix-x3

Scenario runs: 39. Model calls: 255. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 34/39 | 87.2% | 81 | 0 | 255 | 4,258,933 | 2,918,092 | 76,145 | 4,335,078 | 111,156 | 127,502 | 8.4 | 16.6 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| plan | v40 | 3/3 | 44,243 | 3 |
| save | v40 | 9/9 | 56,736 | 4 |
| area | v40 | 6/6 | 148,608 | 10 |
| conversation | v40 | 16/21 | 121,531 | 8 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c168-sontay-plan | check nearSonTay: items=3 far=3 breakfast=1 km=26.0,29.7,29.7 |
| v40 | c182-community-plan | check fromList: items=0 fromList=0 mostRepeats=0 |
| v40 | c168-sontay-plan | check nearSonTay: items=3 far=2 breakfast=1 km=26.0,3.0,15.5 |
| v40 | c168-sontay-plan | check nearSonTay: items=3 far=3 breakfast=1 km=26.0,29.7,29.7 |
| v40 | c168-sontay-drop-breakfast | check noBreakfast: items=2 far=2 breakfast=0 km=29.7,29.7 |
