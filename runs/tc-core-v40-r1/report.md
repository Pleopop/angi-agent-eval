# Evaluation report: tc-core-v40-r1

Scenario runs: 40. Model calls: 151. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 33/40 | 82.5% | 60 | 0 | 151 | 2,477,526 | 941,217 | 53,434 | 2,530,960 | 63,274 | 76,696 | 9.9 | 20.7 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 33/40 | 51,819 | 3 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | tc-005-budget-100k | check budgetCap:100000: newDraft=false items=0 total=0 repeats= |
| v50 | tc-008-budget-slang | check budgetCap:1500000: newDraft=false items=0 total=0 repeats= |
| v50 | tc-012-route-day-missing | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=9 far= repeats=my e-fu vit sot tieu den×2; check noRepeat@1: my e-fu vit sot tieu den×2 |
| v50 | tc-021-plan-spicy | check planOk: newDraft=false items=0 days=2 repeats= total=0 / Mình nắm lịch 2 ngày, ưu tiên món cay rồi nhé. Bạn muốn lên lịch ở đâu? |
| v50 | tc-022-plan-vegetarian | check planOk: newDraft=false items=0 days=1 repeats= total=0 / Mình hiểu bạn muốn lịch ăn chay trong 1 ngày. Mình vẫn cần biết bạn muốn đi ăn ở tỉnh hoặc thành phố nào nhé? |
| v50 | tc-029-plan-community | check basis:community: basis=null items=0 repeats= |
| v50 | tc-098-take-back-spicy | no data check could be made |
