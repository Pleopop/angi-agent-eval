# Evaluation report: kb-wt1211-x1

Scenario runs: 11. Model calls: 154. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 6/11 | 54.5% | 59 | 0 | 154 | 2,933,523 | 1,661,187 | 53,172 | 2,986,695 | 271,518 | 497,783 | 9.6 | 20.1 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 6/11 | 132,077 | 8 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | ut-025-no-budget | check noBudgetNote: note=false items=6 repeats= / Lịch 2 ngày ở Hà Nội xong rồi nè, tổng khoảng 765.000 đồng. Mình để lịch chưa giới hạn ngân sách như bạn nói; bạn xem th |
| v50 | ut-036-area-veg-budget | check itin:21.0316,105.8490,5;21.0688,105.8243,8: newDraft=true items=6 far= repeats=bun thit nuong×3; check noRepeat@1: bun thit nuong×3 |
| v50 | story-1-hn-tourist | check noRepeat@14: mien xao chay×2 |
| v50 | story-3-itinerary | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=9 far= repeats=my e-fu vit sot tieu den×2; check noRepeat@1: my e-fu vit sot tieu den×2 |
| v50 | story-4-before-trip | check holiday: newDraft=true items=3 warns=false / Mình cập nhật lịch ăn Tết cho bạn nhé, tổng khoảng 80.000 đồng/người. Bạn xem lại, ổn thì mình chốt luôn nhé.; check noPastStart: startDate=2027-02-06 today=2026-12-11 said=false newDraft=true / Lịch 2 ngày ở Thành phố Hà Nội xong rồi nè, tổng khoảng 170.000 đồng/người. Ngày bắt đầu bạn chọn là hôm qua nên mình để trống ngày; bạn xem thử, ưng thì bảo mì |
