# Evaluation report: ut-v40-x2

Scenario runs: 92. Model calls: 403. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 78/92 | 84.8% | 150 | 1 | 403 | 6,810,241 | 3,290,220 | 145,803 | 6,956,044 | 75,609 | 89,180 | 11.2 | 18.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 78/92 | 64,700 | 4 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | ut-033-day-missing | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=9 far= repeats=my e-fu vit sot tieu den×2; check noRepeat@1: my e-fu vit sot tieu den×2 |
| v50 | ut-036-area-veg-budget | check itin:21.0316,105.8490,5;21.0688,105.8243,8: newDraft=true items=6 far=day1:6.0km,day2:10.8km repeats=trung cuon×2; check noRepeat@1: trung cuon×2 |
| v50 | ut-050-veg-then-bun-cha | check noRepeat@1: lau chay×2 |
| v50 | ut-149-days-up-decline | check kept: planKept=false newDraft=true saved=false / Ừ, mình giữ nguyên lịch 4 ngày nhé. |
| v50 | ut-105-bun-cha-where | check hnDishes: dishes=1 |
| v50 | ut-134-mixed-math | check replace:1/dinner: othersKept=true was=Rạm cháy tiêu xanh now=Rạm cháy tiêu xanh |
| v50 | ut-033-day-missing | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=9 far= repeats=my e-fu vit sot tieu den×2; check noRepeat@1: my e-fu vit sot tieu den×2 |
| v50 | ut-036-area-veg-budget | check itin:21.0316,105.8490,5;21.0688,105.8243,8: newDraft=true items=6 far=day1:6.0km,day2:10.8km repeats=trung cuon×2; check noRepeat@1: trung cuon×2 |
| v50 | ut-050-veg-then-bun-cha | check noRepeat@1: lau chay×2 |
| v50 | ut-053-gluten | check refuse: newDraft=false planKept=true dishes=10 / Mình tìm được vài gợi ý bữa trưa ở Hà Nội nhé: 🎯 Hợp khẩu vị của bạn: - Bò tiêu đen trên đĩa nóng ở Nhà hàng May Mắn (Fortuna Hotel, Láng H |
| v50 | ut-069-day2-veg | turn 2: HTTP 503 AGENT_UNAVAILABLE; reply is empty; check replace:2: othersKept=true was=Bánh mỳ bít tết/Sụn gà lắc muối Hồng Kông/Cá kèo muối ớt (6 con) now=Bánh mỳ bít tết/Sụn gà lắc muối Hồng Kông/Cá kèo muối ớt (6 con) |
| v50 | ut-149-days-up-decline | check kept: planKept=false newDraft=true saved=false / Ừ, mình giữ nguyên lịch này nhé. |
| v50 | ut-105-bun-cha-where | check hnDishes: dishes=1 |
| v50 | ut-134-mixed-math | check replace:1/dinner: othersKept=true was=Rạm cháy tiêu xanh now=Rạm cháy tiêu xanh |
