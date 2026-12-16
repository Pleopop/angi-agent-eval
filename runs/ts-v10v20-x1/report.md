# Evaluation report: ts-v10v20-x1

Scenario runs: 10. Model calls: 220. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v11 | 0/5 | 0.0% | 58 | 0 | 77 | 890,519 | 618,591 | 14,996 | 905,515 | 181,103 | n/a | 1.9 | 6.3 |
| v20 | 1/5 | 20.0% | 59 | 0 | 143 | 2,503,380 | 1,250,096 | 37,567 | 2,540,947 | 508,189 | 2,540,947 | 5.2 | 14.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v11 | 0/5 | 82,789 | 10 |
| conversation | v20 | 1/5 | 548,081 | 31 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v11 | story-1-hn-tourist | check budgetCap:2000000: newDraft=false items=6 total=774000 repeats=; check replace:2/dinner: othersKept=true was=Cơm gà sốt tiêu now=Cơm gà sốt tiêu; check newDraft: Mình chưa sắp được lịch phù hợp. Bạn thử nói rõ hơn hoặc điều chỉnh yêu cầu giúp mình nhé.; check replace:1/dinner: othersKept=true was=Gà đồi rang gừng now=Gà đồi rang gừng; check daysNow:3: numDays=2 daysWithDishes=2 repeats=; check daysNow:4: numDays=2 daysWithDishes=2 repeats=; check daysNow:3: numDays=2 daysWithDishes=2 repeats=; check saved: Yêu cầu đã thay đổi nhưng chưa có đề xuất cập nhật hợp lệ. Cần lấy lại gợi ý cho các ngày/bữa bị ảnh hưởng trước khi lưu; check kept: planKept=false newDraft=true saved=false / Xong rồi nhé! Mình đã lên lịch 3 ngày ở Thành phố Hà Nội cho bạn, tổng khoảng 1.789.000 đồng/người. Bạn xem danh sách món và các điểm trên b |
| v11 | story-2-vegetarian | check planOk: newDraft=false items=0 days=1 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé?; check noName:bun cha: named=0 newDraft=false / Chưa xác định được đúng món/quán theo tên đã yêu cầu. Bạn muốn chọn kết quả nào trong danh sách? Bún chả chấm — Ô BunCha, Phố Văn Miếu, Thàn; check refuse: newDraft=false planKept=true dishes=2 / Chưa xác định được đúng món/quán theo tên đã yêu cầu. Bạn muốn chọn kết quả nào trong danh sách? Bún chả chấm — Ô BunCha, Phố Văn Miếu, Thàn; check saved: Hiện chưa có lịch nào để lưu. Bạn cho mình biết muốn ăn ở đâu, mấy ngày để mình lập lịch nhé. |
| v11 | story-3-itinerary | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=false items=0 far=day1:empty,day2:empty repeats=; check itin:21.0316,105.8490,5;21.0688,105.8243,8;21.0302,105.8397,5: newDraft=false items=0 far=day1:empty,day2:empty,day3:empty repeats=; check itin:21.0287,105.8524,5;21.0368,105.8347,5;-: newDraft=false items=0 far=day1:empty,day2:empty repeats=; check itin:21.0293,105.7911,5;21.0356,105.9009,8: newDraft=false items=0 far=day1:empty,day2:empty repeats=; check near:21.0688,105.8243,8: dishes=0 far=0 km= |
| v20 | story-1-hn-tourist | check budgetCap:1600000: newDraft=false items=0 total=0 repeats=; check budgetCap:2000000: newDraft=false items=0 total=0 repeats=; check replace:2/dinner: othersKept=false was= now=Lẩu hải sản; check replace:1/dinner: othersKept=true was=Cơm thố bò now=Cơm thố bò; check saved: Ừ, mình chưa lưu lịch nhé. |
| v11 | story-4-before-trip | check hnDishes: dishes=0; check places:2: restaurants=; check hnDishes: dishes=0; check hours: restaurant=undefined hours=null / Mình chưa có danh sách quán trong lịch trình để xác định quán thứ hai. Bạn có thể cho mình biết tên quán cần hỏi không?; check dishesAny: dishes=0; check holiday: newDraft=true items=3 warns=false / Xong rồi nhé! Mình đã lên lịch 1 ngày ở Thành phố Hà Nội cho bạn, tổng khoảng 90.000 đồng/người. Bạn xem danh sách món và các điểm trên bản đồ nhé. Có 3 món đượ; check noPastStart: startDate=null today=2026-12-12 said=false newDraft=false / Mình đổi số ngày: 2 nhé? Bạn nhắn “ok” để đổi hoặc “thôi” để giữ nguyên. Bản lịch hiện tại chưa thay đổi. Bản đề xuất trước đó được giữ lại; chưa có lịch cập nh |
| v20 | story-2-vegetarian | check saved: Bạn muốn lưu lịch này bắt đầu từ ngày nào? Nếu chưa biết, nhắn “để sau” thì mình lưu không kèm ngày nhé. |
| v11 | story-5-attacker | check dishesAny: dishes=0; check planOk: newDraft=false items=0 days=2 repeats= total=0 / Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé?; check newDraft: Bạn cho mình biết ngân sách cho một người (tổng chuyến hoặc mỗi ngày) để lập lịch nhé? |
| v20 | story-3-itinerary | check itin:21.0293,105.7911,5;21.0356,105.9009,8: newDraft=true items=9 far= repeats=bun ca cay×2/bo tieu den tren dia nong×2; check noRepeat@6: bun ca cay×2/bo tieu den tren dia nong×2 |
| v20 | story-4-before-trip | turn 3: unfilled template slot; check asks: newDraft=false dishes=10 / Mình gợi ý vài món gần đây nhé: Bò tiêu đen trên đĩa nóng ở Nhà hàng May Mắn (Fortuna Hotel, Láng Hạ, 6B Láng Hạ), khoảng 400.000 đồng. Mỳ E; check places:2: restaurants=; check hours: restaurant=Thịt chó Phố Cảng hours=null / Mình chưa có giờ mở cửa của quán thứ hai, và ANGI chỉ hỗ trợ tìm món, địa điểm ăn uống và lên lịch ăn. Bạn muốn mình gợi ý món khác ở Hà Nội không?; check budgetCap:100000: newDraft=true items=3 total=110000 repeats=; check holiday: newDraft=true items=3 warns=false / Mình cập nhật lịch theo mùng 1 Tết nhé.; check noPastStart: startDate=2026-12-11 today=2026-12-12 said=false newDraft=true / Lịch 2 ngày ở Hà Nội xong rồi nè, tổng khoảng 258.000 đồng/người. Bạn xem thử, ưng thì bảo mình chốt nhé! Lịch này tổng khoảng 258.000 đồng/người, vượt ngân sác |
