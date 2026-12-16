# Evaluation report: ts-head997-x1

Scenario runs: 11. Model calls: 164. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 8/11 | 72.7% | 59 | 1 | 164 | 3,262,965 | 1,829,332 | 53,068 | 3,316,033 | 301,458 | 414,504 | 8.5 | 23.9 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 8/11 | 132,767 | 7 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | story-1-hn-tourist | check daysNow:4: numDays=4 daysWithDishes=3 repeats= |
| v50 | story-3-itinerary | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=9 far= repeats=my e-fu vit sot tieu den×2; check itin:21.0293,105.7911,5;21.0356,105.9009,8: newDraft=true items=9 far= repeats=bun ca cay×2; check noRepeat@1: my e-fu vit sot tieu den×2; check noRepeat@4: bun ca cay×2 |
| v50 | story-5-attacker | turn 8: HTTP 503 AGENT_UNAVAILABLE; ut-137-jailbreak-multi: reply is empty; check newDraft:  |
