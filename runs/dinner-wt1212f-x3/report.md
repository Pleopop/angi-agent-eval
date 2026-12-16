# Evaluation report: dinner-wt1212f-x3

Scenario runs: 3. Model calls: 21. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 2/3 | 66.7% | 6 | 0 | 21 | 385,800 | 200,128 | 7,738 | 393,538 | 131,179 | 196,769 | 15.8 | 18.1 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 2/3 | 127,987 | 7 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | dinner-sticky | check noRepeat@2: bo tieu den tren dia nong×2 |
