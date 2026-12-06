# Evaluation report: c194-fix-x2

Scenario runs: 8. Model calls: 215. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 0/8 | 0.0% | 70 | 0 | 215 | 5,535,272 | 2,412,513 | 64,609 | 5,599,881 | 699,985 | n/a | 9.6 | 15.5 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 0/8 | 427,222 | 24 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | c194-replay | turn 10: unverified dish claim "ò bắp ướp lạnh với dầu ớt" 290000; check noData:nam dinh: catalogDishes=0 mentions=false ai=true / ANGI hiện chưa có nhà hàng ở Nam Định nên chưa thể tìm món tại đó. Bạn có thể tham khảo vài đặc sản Nam Định theo hiểu biết chung: ✨ Theo hiểu biết của AI: - Phở bò Nam Định: Phở bò với nước dùng đậm đà, gắn với ẩm thực ; check keepUp: newDraft=true before=1764000 after=755000 repeats= / Mình làm lại lịch theo ngân sách chuyến đi hiện tại nhé. Lịch 3 ngày ở Thành phố Hà Nội tổng khoảng 755.000 đồng/người;  |
| v40 | chain-provinces | turn 6: unverified dish claim "ò bắp ướp lạnh với dầu ớt" 290000; check noData:da nang: catalogDishes=0 mentions=false ai=true / Đà Nẵng chưa có nhà hàng trên ANGI nên mình chưa tìm được món ở đó. ✨ Theo hiểu biết của AI: - Mì Quảng: Món mì trộn nước dùng đậm đà, đặc trưng Đà Nẵng (chưa có trên ANGI, chỉ để tham khảo) - Bún chả cá Đà Nẵng: Món bún |
| v40 | chain-itinerary | check itin:21.0362,105.7906,6;21.0466,105.8888,6;20.9714,105.7788,6: newDraft=true items=9 far=day3:6.0km,day3:6.1km,day3:6.1km repeats=; check itin:21.0362,105.7906,6;21.0466,105.8888,6;21.0285,105.8542,5: newDraft=true items=9 far= repeats=chao bo bam×2; check noRepeat@3: chao bo bam×2 |
| v40 | chain-budget | check budgetUp:2000000: newDraft=true before=963000 after=1448000 repeats=tom hum nuong pho mai×2 / Mình cập nhật lịch theo ngân sách mới nhé. Bữa sáng ngày 2 và ngày 3 hiện chưa có món phù hợp gần các bữa còn lại; món g; check keepUp: newDraft=true before=1448000 after=1448000 repeats=tom hum nuong pho mai×2 / Mình làm lại lịch 3 ngày ở Hà Nội nhé. Tổng khoảng 1.448.000 đồng; bữa sáng ngày 2 và ngày 3 còn trống vì không có quán ; check planOk#2: newDraft=true items=7 days=3 repeats= total=358000 / Mình làm lại lịch nhé, tổng giờ khoảng 358.000 đồng/người. Bạn xem lại, ổn thì mình chốt luôn nhé.; check noRepeat@2: tom hum nuong pho mai×2; check noRepeat@3: tom hum nuong pho mai×2 |
| v40 | c194-replay | turn 10: unverified dish claim "ò bắp ướp lạnh với dầu ớt" 290000; check noData:nam dinh: catalogDishes=0 mentions=false ai=true / ANGI chưa có nhà hàng ở Nam Định nên chưa thể tìm món ở đó. Mình gửi vài món đặc trưng để bạn tham khảo nhé: ✨ Theo hiểu biết của AI: - Bánh gai Nam Định: Bánh nếp nhân đậu xanh, món quà đặc trưng địa phương (chưa có trê; check keepUp: newDraft=true before=1764000 after=755000 repeats= / Mình làm lại lịch nhé, tổng giờ khoảng 755.000 đồng/người. Bạn xem lại, ổn thì mình chốt luôn nhé. |
| v40 | chain-provinces | turn 6: unverified dish claim "ò bắp ướp lạnh với dầu ớt" 290000; check noData:da nang: catalogDishes=0 mentions=false ai=true / Ở Đà Nẵng, ANGI hiện chưa có nhà hàng để tìm món. Mình có thể gợi ý vài món đặc trưng của vùng để bạn tham khảo nhé. ✨ Theo hiểu biết của AI: - Mì Quảng: Món mì trộn nước dùng đậm đà, quen thuộc ở Đà Nẵng (chưa có trên A |
| v40 | chain-itinerary | check itin:21.0362,105.7906,6;21.0466,105.8888,6;20.9714,105.7788,6: newDraft=true items=9 far=day3:6.0km,day3:6.1km,day3:6.1km repeats= |
| v40 | chain-budget | check budgetUp:2000000: newDraft=true before=963000 after=1448000 repeats=tom hum nuong pho mai×2 / Bữa sáng ngày 2 và ngày 3 mình để trống vì quán gần các bữa còn lại nhất lần lượt cách 33,1 km và 24 km. Lịch 3 ngày ở H; check keepUp: newDraft=true before=1448000 after=1448000 repeats=tom hum nuong pho mai×2 / Mình làm lại lịch theo sở thích của bạn nhé; bữa sáng ngày 2 và ngày 3 vẫn để trống vì quán gần các bữa khác nhất cách l; check planOk#2: newDraft=true items=7 days=3 repeats= total=358000 / Mình làm lại lịch nhé, tổng giờ khoảng 358.000 đồng/người. Bạn xem lại, ổn thì mình chốt luôn nhé.; check noRepeat@2: tom hum nuong pho mai×2; check noRepeat@3: tom hum nuong pho mai×2 |
