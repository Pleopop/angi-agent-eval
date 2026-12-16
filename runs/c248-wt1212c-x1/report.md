# Evaluation report: c248-wt1212c-x1

Scenario runs: 1. Model calls: 131. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 0/1 | 0.0% | 39 | 0 | 131 | 3,307,692 | 1,710,673 | 50,324 | 3,358,016 | 3,358,016 | n/a | 18.4 | 38.0 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 0/1 | 3,358,016 | 131 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | c248-replay | check noRepeat@8: com suon cot let - bi - cha×2; check noRepeat@11: bun thit nuong×3; check noRepeat@26: com hai san tuoi (sashimi don)×2 |
