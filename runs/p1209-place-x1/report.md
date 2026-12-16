# Evaluation report: p1209-place-x1

Scenario runs: 15. Model calls: 61. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 14/15 | 93.3% | 18 | 1 | 61 | 982,604 | 367,018 | 17,888 | 1,000,492 | 66,699 | 71,464 | 13.6 | 20.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| plan | v50 | 5/5 | 74,351 | 4 |
| suggest | v50 | 8/8 | 40,588 | 3 |
| edit | v50 | 0/1 | 162,525 | 9 |
| save | v50 | 1/1 | 63,320 | 4 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | p1209-delete-day | turn 2: HTTP 503 AGENT_UNAVAILABLE; turn 2: newProposal should be true; reply is empty |
