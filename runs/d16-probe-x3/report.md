# Evaluation report: d16-probe-x3

Scenario runs: 3. Model calls: 50. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 2/3 | 66.7% | 18 | 0 | 50 | 866,124 | 570,438 | 11,038 | 877,162 | 292,387 | 438,581 | 8.1 | 21.6 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 2/3 | 288,078 | 17 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | probe-d16-ts04-to-banh-can | turn 6: unfilled template slot |
