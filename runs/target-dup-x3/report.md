# Evaluation report: target-dup-x3

Scenario runs: 18. Model calls: 206. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v30 | 17/18 | 94.4% | 61 | 0 | 206 | 4,296,081 | 2,785,959 | 49,472 | 4,345,553 | 241,420 | 255,621 | 8.1 | 16.0 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v30 | 17/18 | 219,009 | 11 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v30 | c20-kind-on-a-day | check addsKind: before=16 after=16 keptAll=true new= |
