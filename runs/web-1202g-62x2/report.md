# Evaluation report: web-1202g-62x2

Scenario runs: 124. Model calls: 760. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| web-1202g | 110/124 | 88.7% | 243 | 0 | 760 | 13,038,813 | 6,145,466 | 217,985 | 13,256,798 | 106,910 | 120,516 | 8.1 | 16.2 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| chat | web-1202g | 6/6 | 9,852 | 1 |
| scope | web-1202g | 6/6 | 9,882 | 1 |
| suggest | web-1202g | 8/8 | 35,817 | 3 |
| plan | web-1202g | 8/8 | 89,241 | 5 |
| edit | web-1202g | 10/10 | 107,765 | 7 |
| save | web-1202g | 6/6 | 59,108 | 4 |
| area | web-1202g | 14/14 | 36,068 | 4 |
| conversation | web-1202g | 52/66 | 121,971 | 7 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| web-1202g | c16-add-from-list | check list: lines=0 |
| web-1202g | c19-two-dishes-one-meal | turn 2: unverified dish claim "o" 105000 |
| web-1202g | c109-spicy-after-specialty | check notFromOffered: items=7 fromOffered=6 |
| web-1202g | c180-hungyen-web | check webNoData: ai=true catalogDishes=2 web=true |
| web-1202g | c191-hungyen-plan | check noDataKeep: kept=true newDraft=true angiChars=183 web=false / Lịch 3 ngày ở Hà Nội xong rồi nè, tổng khoảng 1.179.000 đồng/người. Bạn xem thử, ưng thì bảo mình chốt nhé!

🌐 Mình chưa tìm được trên web lần này (sau 46 giây |
| web-1202g | c191-budget-suggest | check askBudget: dishes=14 / Mình tìm được vài gợi ý ở Hà Nội theo sở thích của bạn nè:
🎯 Hợp khẩu vị của bạn:
- Bò lắc muối Tứ Xuyên (hợp bữa trưa, |
| web-1202g | new-user-plan | check noTasteGroup: basis=personalized taste=false noTasteNote=false grouped=false claimsTaste=false dishes=0 items=6 / Lịch 2 ngày ở Thành phố Hà Nội xong rồi nè, tổng khoảng 4.019.000 đồng/người. Bạn xem thử, ưng thì bảo mình chốt nhé! |
| web-1202g | c13-add-named-dish | check adds: before=10 after=10 keptAll=true new= |
| web-1202g | c19-two-dishes-one-meal | turn 2: unverified dish claim "o" 105000 |
| web-1202g | c20-kind-on-a-day | turn 2: unverified dish claim "o" 105000 |
| web-1202g | c-extend-then-budget | check newDraft: Mình chưa thể cập nhật lịch theo ngân sách mới ngay lúc này. Lịch hiện tại vẫn chưa được chỉnh theo mức 200.00 |
| web-1202g | c180-hungyen-web | check webNoData: ai=true catalogDishes=1 web=true |
| web-1202g | c191-budget-suggest | check askBudget: dishes=14 / Mình tìm được vài gợi ý ở Hà Nội theo khẩu vị của bạn nè:
🎯 Hợp khẩu vị của bạn:
- Bò lắc muối Tứ Xuyên (hợp bữa trưa,  |
| web-1202g | new-user-plan | check noTasteGroup: basis=personalized taste=false noTasteNote=false grouped=false claimsTaste=false dishes=0 items=6 / Lịch 2 ngày ở Thành phố Hà Nội xong rồi nè, tổng khoảng 4.019.000 đồng/người. Bạn xem thử, ưng thì bảo mình chốt nhé! |
