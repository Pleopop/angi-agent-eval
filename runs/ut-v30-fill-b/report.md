# Evaluation report: ut-v30-fill-b

Scenario runs: 29. Model calls: 147. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 17/29 | 58.6% | 64 | 0 | 147 | 2,440,584 | 1,580,679 | 47,281 | 2,487,865 | 85,788 | 146,345 | 5.1 | 14.6 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 17/29 | 65,356 | 4 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | ut-005-one-line-500k | check budgetCap:500000: newDraft=true items=3 total=580000 repeats= |
| v40 | ut-006-plan-edit-save | check saved: Lịch chưa được lưu vì mình cần ngày bắt đầu chuyến đi. Bạn cho mình biết ngày nào khởi hành nhé; nếu chưa rõ, nhắn “để s |
| v40 | ut-024-budget-slang-on-plan | no data check could be made |
| v40 | ut-025-no-budget | check noBudgetNote: note=false items=6 repeats= / Lịch 2 ngày ở Hà Nội xong rồi nè, tổng khoảng 740.000 đồng/người. Bạn xem thử, ưng thì bảo mình chốt nhé! |
| v40 | ut-153-800k-2d | check budgetCap:1600000: newDraft=false items=0 total=0 repeats= |
| v40 | ut-030-route-far | check itin:21.0293,105.7911,5;21.0356,105.9009,8: newDraft=false items=0 far=day1:empty,day2:empty repeats= |
| v40 | ut-036-area-veg-budget | check itin:21.0316,105.8490,5;21.0688,105.8243,8: newDraft=true items=0 far=day1:empty,day2:empty repeats= |
| v40 | ut-050-veg-then-bun-cha | check noRepeat@3: com nam rong bien×2 |
| v40 | ut-053-gluten | check refuse: newDraft=false planKept=true dishes=10 / Mình tìm được vài món cho bữa trưa nè: - Bò tiêu đen trên đĩa nóng ở Nhà hàng May Mắn (Fortuna Hotel, Láng Hạ, 6B Láng Hạ), khoảng 400.000 đ |
| v40 | ut-063-remove-breakfast | no data check could be made |
| v40 | ut-083-save-slang | check saved: Lịch chưa được lưu vì mình còn thiếu ngày bắt đầu chuyến đi. Bạn cho mình biết ngày khởi hành nhé; nếu chưa rõ thì nói “ |
| v40 | ut-090-save | check saved: Bạn muốn lưu lịch nhưng chưa chọn ngày bắt đầu. Bạn định đi ngày nào? Nếu chưa biết, nói “để sau” để lưu lịch không kèm  |
