# Evaluation report: ts-head997-x2

Scenario runs: 21. Model calls: 411. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 16/21 | 76.2% | 109 | 1 | 293 | 5,618,080 | 3,487,024 | 98,456 | 5,716,536 | 272,216 | 357,284 | 8.5 | 20.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 16/21 | 126,235 | 7 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | ut-025-no-budget | check noBudgetNote: note=false items=6 repeats= / Lịch 2 ngày ở Thành phố Hà Nội xong rồi nè, tổng khoảng 978.000 đồng/người. Mình để ngân sách mở theo ý bạn; xem thử, ưn |
| v50 | story-3-itinerary | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=9 far= repeats=my e-fu vit sot tieu den×2; check noRepeat@1: my e-fu vit sot tieu den×2 |
| v50 | story-4-before-trip | check holiday: newDraft=true items=3 warns=false / Mình cập nhật lịch ăn uống cho ngày Tết, tổng khoảng 80.000 đồng/người. Bạn xem lại, ổn thì bảo mình chốt nhé!; check noRepeat@11: thit xien nuong×2 |
| v50 | story-3-itinerary | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=9 far= repeats=my e-fu vit sot tieu den×2; check itin:21.0293,105.7911,5;21.0356,105.9009,8: newDraft=true items=9 far= repeats=bun ca cay×2; check noRepeat@1: my e-fu vit sot tieu den×2; check noRepeat@4: bun ca cay×2 |
| v50 | story-4-before-trip | turn 11: HTTP 429 AGENT_UNAVAILABLE; ut-159-past-start: reply is empty; turn 6: unfilled template slot; check noPastStart: startDate=2027-02-06 today=2026-12-12 said=false newDraft=false /  |
