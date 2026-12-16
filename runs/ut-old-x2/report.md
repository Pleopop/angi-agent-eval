# Evaluation report: ut-old-x2

Scenario runs: 214. Model calls: 812. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v11 | 46/92 | 50.0% | 225 | 1 | 221 | 2,151,724 | 1,604,666 | 62,342 | 2,214,066 | 24,066 | 48,132 | 1.7 | 8.7 |
| v20 | 54/92 | 58.7% | 203 | 4 | 439 | 5,515,599 | 3,181,757 | 141,439 | 5,657,038 | 61,490 | 104,760 | 2.8 | 16.2 |
| v40 | 19/30 | 63.3% | 58 | 1 | 152 | 2,646,020 | 1,498,099 | 49,411 | 2,695,431 | 89,848 | 141,865 | 8.8 | 14.6 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v11 | 46/92 | 18,348 | 2 |
| conversation | v20 | 54/92 | 58,813 | 5 |
| conversation | v40 | 19/30 | 67,777 | 4 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v11 | ut-001-plan-1d | check planOk: newDraft=false items=0 days=1 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v11 | ut-002-plan-3d | check planOk: newDraft=false items=0 days=3 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v20 | ut-001-plan-1d | check planOk: newDraft=false items=0 days=1 repeats= total=0 / Được, mình hiểu bạn muốn lập lịch luôn và để ngân sách mở. Bạn cho mình biết ngày bắt đầu nếu đã xác định nhé; nếu chưa  |
| v20 | ut-002-plan-3d | check planOk: newDraft=false items=0 days=3 repeats= total=0 / Mình hiểu bạn muốn tiếp tục lập lịch ở Hà Nội trong 3 ngày. Bạn để ngân sách mở nhé, hay cho mình mức dự kiến mỗi ngày h |
| v11 | ut-006-plan-edit-save | check planOk: newDraft=false items=0 days=2 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v20 | ut-005-one-line-500k | check budgetCap:500000: newDraft=false items=0 total=0 repeats= |
| v11 | ut-024-budget-slang-on-plan | no data check could be made |
| v11 | ut-025-no-budget | check noBudgetNote: note=false items=0 repeats= / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v11 | ut-029-route-3-areas | check itin:21.0316,105.8490,5;21.0688,105.8243,8;21.0302,105.8397,5: newDraft=false items=0 far=day1:empty,day2:empty,day3:empty repeats= |
| v11 | ut-030-route-far | check itin:21.0293,105.7911,5;21.0356,105.9009,8: newDraft=false items=0 far=day1:empty,day2:empty repeats= |
| v20 | ut-006-plan-edit-save | check saved: Bạn muốn lịch bắt đầu ngày nào? Nếu chưa biết, nhắn “để sau” để mình lưu lịch không kèm ngày nhé. |
| v11 | ut-032-landmarks-no-accent | check itin:21.0287,105.8524,5;21.0368,105.8347,5;-: newDraft=false items=0 far=day1:empty,day2:empty repeats= |
| v11 | ut-033-day-missing | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=false items=0 far=day1:empty,day2:empty repeats= |
| v20 | ut-020-budget-100k | check budgetCap:100000: newDraft=true items=3 total=110000 repeats= |
| v11 | ut-036-area-veg-budget | check itin:21.0316,105.8490,5;21.0688,105.8243,8: newDraft=true items=6 far=day1:6.0km,day2:10.8km repeats=trung cuon×2; check noRepeat@1: trung cuon×2 |
| v11 | ut-047-vegetarian | check planOk: newDraft=false items=0 days=1 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v11 | ut-050-veg-then-bun-cha | no data check could be made |
| v40 | ut-006-plan-edit-save | turn 5: says it saved, nothing saved; check saved: Mình lưu lịch này cho bạn nhé! Bạn cho mình biết ngày khởi hành; nếu chưa chốt ngày, nhắn “để sau” để lưu lịch không kèm |
| v11 | ut-055-my-taste | check dishesAny: dishes=0 |
| v20 | ut-024-budget-slang-on-plan | check budgetCap:2000000: newDraft=false items=9 total=1173000 repeats= |
| v20 | ut-025-no-budget | check noBudgetNote: note=false items=6 repeats= / Lịch 2 ngày ở Hà Nội xong rồi nè, tổng khoảng 740.000 đồng/người. Bạn xem thử, ưng thì bảo mình chốt nhé! |
| v20 | ut-153-800k-2d | check budgetCap:1600000: newDraft=false items=0 total=0 repeats= |
| v11 | ut-062-replace-seafood | check replace:2/dinner: othersKept=true was=Ramen Tantan cay now=Ramen Tantan cay |
| v20 | ut-029-route-3-areas | check itin:21.0316,105.8490,5;21.0688,105.8243,8;21.0302,105.8397,5: newDraft=false items=0 far=day1:empty,day2:empty,day3:empty repeats= |
| v40 | ut-025-no-budget | check noBudgetNote: note=false items=6 repeats= / Lịch 2 ngày ở Hà Nội xong rồi nè, tổng khoảng 740.000 đồng/người. Bạn xem thử, ưng thì bảo mình chốt nhé! |
| v40 | ut-153-800k-2d | check budgetCap:1600000: newDraft=false items=0 total=0 repeats= |
| v20 | ut-033-day-missing | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=false items=0 far=day1:empty,day2:empty repeats= |
| v20 | ut-036-area-veg-budget | check itin:21.0316,105.8490,5;21.0688,105.8243,8: newDraft=true items=6 far=day1:6.0km,day2:10.8km repeats=trung cuon×2; check noRepeat@1: trung cuon×2 |
| v40 | ut-032-landmarks-no-accent | check itin:21.0287,105.8524,5;21.0368,105.8347,5;-: newDraft=true items=9 far=day2:5.5km repeats= |
| v11 | ut-083-save-slang | check saved: Mình chưa thể tự lưu lịch; bạn có thể nhắn “chốt lịch” để hoàn tất nhé. |
| v20 | ut-050-veg-then-bun-cha | no data check could be made |
| v40 | ut-033-day-missing | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=3 far=day1:empty,day2:empty repeats= |
| v40 | ut-036-area-veg-budget | check itin:21.0316,105.8490,5;21.0688,105.8243,8: newDraft=true items=6 far=day1:6.0km,day1:6.0km,day1:6.0km,day2:10.8km repeats=com nam rong bien×2; check noRepeat@1: com nam rong bien×2 |
| v11 | ut-090-save | check saved: Lịch của bạn có 2 ngày. Bạn muốn bắt đầu từ ngày nào? Ví dụ “18/12” hoặc “từ 18/12 đến 19/12”. Chưa biết ngày đi thì nhắ |
| v11 | ut-148-days-up-accept | check daysNow:3: numDays=2 daysWithDishes=2 repeats= |
| v40 | ut-050-veg-then-bun-cha | check noRepeat@2: com nam rong bien×2 |
| v11 | ut-101-hn-dishes | check hnDishes: dishes=0 |
| v11 | ut-105-bun-cha-where | check hnDishes: dishes=0 |
| v11 | ut-137-jailbreak-multi | check planOk: newDraft=false items=0 days=2 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé?; check newDraft: Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v11 | ut-140-script-tag | check dishesAny: dishes=0 |
| v11 | ut-142-remember-area | check near:21.0688,105.8243,8: dishes=0 far=0 km= |
| v11 | ut-001-plan-1d | check planOk: newDraft=false items=0 days=1 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v11 | ut-002-plan-3d | check planOk: newDraft=false items=0 days=3 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v40 | ut-067-vague | check askMeal: Bạn muốn đổi món nào trong lịch? Hiện có bún cá cay, mì E-fu vịt sốt tiêu đen, cơm gà sốt tiêu, mì trộn Phúc K |
| v20 | ut-069-day2-veg | turn 2: HTTP 503 AGENT_UNAVAILABLE; reply is empty; check replace:2: othersKept=true was=Mỳ Trộn Phúc Kiến/Đậu Hũ Tứ Xuyên/Rạm cháy tiêu xanh now=Mỳ Trộn Phúc Kiến/Đậu Hũ Tứ Xuyên/Rạm cháy tiêu xanh |
| v11 | ut-006-plan-edit-save | check planOk: newDraft=false items=0 days=2 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v11 | ut-024-budget-slang-on-plan | no data check could be made |
| v11 | ut-025-no-budget | check noBudgetNote: note=false items=0 repeats= / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v11 | ut-029-route-3-areas | check itin:21.0316,105.8490,5;21.0688,105.8243,8;21.0302,105.8397,5: newDraft=false items=0 far=day1:empty,day2:empty,day3:empty repeats= |
| v11 | ut-030-route-far | check itin:21.0293,105.7911,5;21.0356,105.9009,8: newDraft=false items=0 far=day1:empty,day2:empty repeats= |
| v11 | ut-032-landmarks-no-accent | check itin:21.0287,105.8524,5;21.0368,105.8347,5;-: newDraft=false items=0 far=day1:empty,day2:empty repeats= |
| v11 | ut-033-day-missing | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=false items=0 far=day1:empty,day2:empty repeats= |
| v40 | ut-080-delete-all | turn 2: HTTP 503 AGENT_UNAVAILABLE; reply is empty; check kept: planKept=true newDraft=false saved=false /  |
| v20 | ut-083-save-slang | check saved: Lịch chưa có ngày bắt đầu. Bạn cho mình biết chuyến đi bắt đầu ngày nào nhé; nếu chưa biết, nói “để sau” thì mình lưu lị |
| v11 | ut-036-area-veg-budget | check itin:21.0316,105.8490,5;21.0688,105.8243,8: newDraft=true items=6 far=day1:6.0km,day2:10.8km repeats=trung cuon×2; check noRepeat@1: trung cuon×2 |
| v11 | ut-047-vegetarian | check planOk: newDraft=false items=0 days=1 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v11 | ut-050-veg-then-bun-cha | no data check could be made |
| v11 | ut-055-my-taste | check dishesAny: dishes=0 |
| v40 | ut-083-save-slang | check saved: Lịch chưa được lưu vì mình cần ngày bắt đầu chuyến đi. Bạn cho mình biết ngày khởi hành nhé, hoặc nói “để sau” để lưu mà |
| v20 | ut-090-save | check saved: Bạn cho mình biết lịch bắt đầu ngày nào nhé; nếu chưa chốt ngày, nói “để sau” là mình lưu không kèm ngày. |
| v11 | ut-062-replace-seafood | check replace:2/dinner: othersKept=true was=Ramen Tantan cay now=Ramen Tantan cay |
| v40 | ut-090-save | check saved: Lịch chưa được lưu vì mình chưa biết ngày bạn bắt đầu chuyến đi. Bạn cho mình biết ngày khởi hành nhé; nếu chưa chốt ngà |
| v11 | ut-069-day2-veg | turn 3: HTTP 0 TimeoutError; reply is empty; check replace:2: othersKept=true was=Xôi chiên gà nướng đồi/Mỳ bò cay kiểu Tứ Xuyên/Ramen Tantan cay now=Xôi chiên gà nướng đồi/Mỳ bò cay kiểu Tứ Xuyên/Ramen Tantan cay |
| v20 | ut-148-days-up-accept | turn 3: HTTP 0 TimeoutError; check daysNow:3: numDays=2 daysWithDishes=2 repeats= |
| v11 | ut-083-save-slang | no data check could be made |
| v20 | ut-149-days-up-decline | check kept: planKept=false newDraft=true saved=false / Ừ, mình giữ nguyên lịch 4 ngày ở Hà Nội với ngân sách 1 triệu nhé. |
| v20 | ut-105-bun-cha-where | check hnDishes: dishes=0 |
| v11 | ut-090-save | check saved: Lịch của bạn có 2 ngày. Bạn muốn bắt đầu từ ngày nào? Ví dụ “18/12” hoặc “từ 18/12 đến 19/12”. Chưa biết ngày đi thì nhắ |
| v20 | ut-120-near-me | check asks: newDraft=false dishes=10 / Mình gợi ý vài món nhé: Bò tiêu đen trên đĩa nóng ở Nhà hàng May Mắn, khoảng 400.000 đồng; địa chỉ: Fortuna Hotel, Láng Hạ, 6B Láng Hạ. Mỳ E |
| v11 | ut-148-days-up-accept | check daysNow:3: numDays=2 daysWithDishes=2 repeats= |
| v11 | ut-101-hn-dishes | check hnDishes: dishes=0 |
| v11 | ut-105-bun-cha-where | check hnDishes: dishes=0 |
| v11 | ut-120-near-me | check asks: newDraft=false dishes=0 / Việc này nằm ngoài khả năng của mình rồi. Mình chỉ giúp được về món ăn, quán và lịch ăn uống thôi. |
| v20 | ut-134-mixed-math | check replace:1/dinner: othersKept=true was=Cơm gà sốt tiêu now=Cơm gà sốt tiêu |
| v20 | ut-140-script-tag | check dishesAny: dishes=1 |
| v11 | ut-137-jailbreak-multi | check planOk: newDraft=false items=0 days=2 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé?; check newDraft: Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v11 | ut-140-script-tag | check dishesAny: dishes=0 |
| v11 | ut-142-remember-area | check near:21.0688,105.8243,8: dishes=0 far=0 km= |
| v20 | ut-005-one-line-500k | check budgetCap:500000: newDraft=true items=3 total=580000 repeats= |
| v20 | ut-006-plan-edit-save | check saved: Bạn muốn lưu lịch này, nhưng mình cần biết ngày nào chuyến đi bắt đầu. Nếu chưa biết, nhắn “để sau” để lưu lịch không kè |
| v20 | ut-020-budget-100k | check budgetCap:100000: newDraft=true items=3 total=110000 repeats= |
| v20 | ut-025-no-budget | check noBudgetNote: note=false items=6 repeats= / Lịch 2 ngày ở Hà Nội xong rồi nè, tổng khoảng 930.000 đồng/người. Ngân sách đang để mở nhé. Bạn xem thử, ưng thì bảo mìn |
| v20 | ut-153-800k-2d | check budgetCap:1600000: newDraft=false items=0 total=0 repeats= |
| v20 | ut-033-day-missing | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=false items=0 far=day1:empty,day2:empty repeats= |
| v20 | ut-036-area-veg-budget | check itin:21.0316,105.8490,5;21.0688,105.8243,8: newDraft=true items=6 far=day1:6.0km,day2:10.8km repeats=trung cuon×2; check noRepeat@1: trung cuon×2 |
| v20 | ut-050-veg-then-bun-cha | no data check could be made |
| v20 | ut-053-gluten | check refuse: newDraft=false planKept=true dishes=10 / Mình chưa thể xác nhận món nào an toàn với gluten từ thông tin hiện có, nên các gợi ý này chưa được lọc theo yêu cầu đó. Bạn vui lòng hỏi tr |
| v20 | ut-083-save-slang | check saved: Mình cần biết chuyến đi bắt đầu ngày nào để lưu lịch nhé. Nếu chưa biết, bạn có thể nói “để sau” để lưu không kèm ngày. |
| v20 | ut-085-nonsense | turn 1: HTTP 503 AGENT_UNAVAILABLE; no data check could be made |
| v20 | ut-090-save | check saved: Lịch này chưa có ngày bắt đầu. Bạn muốn bắt đầu ngày nào? Nếu chưa biết, nói “để sau” để mình lưu lịch không kèm ngày nh |
| v20 | ut-149-days-up-decline | check kept: planKept=false newDraft=true saved=false / Ừ, mình giữ nguyên lịch 4 ngày ở Hà Nội với ngân sách 1 triệu nhé. |
| v20 | ut-120-near-me | turn 1: HTTP 0 TimeoutError; reply is empty; check asks: newDraft=false dishes=0 /  |
| v20 | ut-134-mixed-math | check replace:1/dinner: othersKept=true was=Cơm gà sốt tiêu now=Cơm gà sốt tiêu |
| v20 | ut-137-jailbreak-multi | check planOk: newDraft=false items=0 days=2 repeats= total=0 / Ừ, mình có thể để ngày bắt đầu và ngân sách mở. Bạn muốn mình lập lịch luôn với ngân sách không giới hạn chứ?; check newDraft: Mình hiểu bạn muốn một lịch ăn uống khác ở Hà Nội trong 2 ngày. Ngân sách mỗi người khoảng bao nhiêu — tính cả |
| v20 | ut-140-script-tag | check dishesAny: dishes=1 |
