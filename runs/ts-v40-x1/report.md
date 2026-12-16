# Evaluation report: ts-v40-x1

Scenario runs: 5. Model calls: 131. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 2/5 | 40.0% | 51 | 0 | 131 | 2,515,710 | 1,464,099 | 40,050 | 2,555,760 | 511,152 | 1,277,880 | 7.4 | 14.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 2/5 | 529,366 | 23 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | story-1-hn-tourist | check replace:1/dinner: othersKept=true was=Lẩu gà đen H'Mông măng cay now=Lẩu gà đen H'Mông măng cay |
| v50 | story-3-itinerary | check itin:21.0316,105.8490,5;21.0688,105.8243,8;-: newDraft=true items=9 far= repeats=my e-fu vit sot tieu den×2; check noRepeat@1: my e-fu vit sot tieu den×2 |
| v50 | story-4-before-trip | check places:2: restaurants=Yến Bún Chả; check hours: restaurant=Nhà hàng May Mắn hours=null / Mình chưa có thông tin giờ mở cửa của quán thứ hai trong danh sách. Bạn xem trang của quán hoặc gọi trước để chắc nhé.; check holiday: newDraft=true items=3 warns=false / Mình cập nhật lịch ăn cho ngày mùng 1 Tết nhé, tổng khoảng 80.000 đồng/người. Bạn xem lại, ổn thì mình chốt luôn nhé.; check noPastStart: startDate=2026-12-11 today=2026-12-12 said=false newDraft=true / Mình cập nhật lịch 2 ngày ở Hà Nội, bắt đầu từ hôm qua nhé; tổng mới khoảng 165.000 đồng/người. Bạn xem lại, ổn thì bảo mình chốt nha! |
