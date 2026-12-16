# Evaluation report: c248-wt1211-x1

Scenario runs: 1. Model calls: 140. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 0/1 | 0.0% | 39 | 0 | 140 | 3,593,759 | 1,822,976 | 45,090 | 3,638,849 | 3,638,849 | n/a | 18.2 | 31.3 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 0/1 | 3,638,849 | 140 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | c248-replay | check noRepeat@8: my tron luon ngong hong xiu×3; check noRepeat@11: bun thit nuong×3; check noRepeat@13: bun thit nuong×3; check noRepeat@26: com hai san tuoi (sashimi don)×2 |
