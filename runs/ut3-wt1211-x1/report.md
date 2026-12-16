# Evaluation report: ut3-wt1211-x1

Scenario runs: 49. Model calls: 223. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 45/49 | 91.8% | 78 | 0 | 223 | 3,808,891 | 1,813,410 | 79,395 | 3,888,286 | 79,353 | 86,406 | 12.1 | 21.1 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 45/49 | 65,232 | 4 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | ut-033-day-missing | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=9 far= repeats=my e-fu vit sot tieu den×2; check noRepeat@1: my e-fu vit sot tieu den×2 |
| v50 | ut-036-area-veg-budget | check itin:21.0316,105.8490,5;21.0688,105.8243,8: newDraft=true items=6 far= repeats=bun thit nuong×3; check noRepeat@1: bun thit nuong×3 |
| v50 | ut-050-veg-then-bun-cha | check noRepeat@1: lau chay×2 |
| v50 | ut-159-past-start | check noPastStart: startDate=null today=2026-12-11 said=false newDraft=true / Lịch 2 ngày ở Thành phố Hà Nội xong rồi nè, tổng khoảng 765.000 đồng/người. Bạn xem thử, ưng thì bảo mình chốt nhé! |
