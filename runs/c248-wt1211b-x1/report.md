# Evaluation report: c248-wt1211b-x1

Scenario runs: 1. Model calls: 137. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 0/1 | 0.0% | 39 | 1 | 137 | 3,448,670 | 1,835,574 | 47,764 | 3,496,434 | 3,496,434 | n/a | 17.8 | 34.9 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 0/1 | 3,496,434 | 137 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | c248-replay | turn 16: HTTP 500 INTERNAL_ERROR; check noRepeat@8: com suon cot let - bi - cha×2/ramen tantan cay×2/ga quay lu×2; check noRepeat@11: bun thit nuong×3; check noRepeat@13: bun thit nuong×3 |
