# Evaluation report: tc-core-v40-fill

Scenario runs: 12. Model calls: 69. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 11/12 | 91.7% | 22 | 0 | 69 | 1,155,321 | 625,360 | 28,431 | 1,183,752 | 98,646 | 107,614 | 11.2 | 23.9 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 11/12 | 105,755 | 6 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | tc-012-route-day-missing | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=9 far= repeats=my e-fu vit sot tieu den×2; check noRepeat@1: my e-fu vit sot tieu den×2 |
