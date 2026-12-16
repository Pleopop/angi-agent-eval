# Evaluation report: ts-v30-x1

Scenario runs: 5. Model calls: 0. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 1/5 | 20.0% | 59 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2.6 | 11.5 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 1/5 | 0 | 0 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | story-1-hn-tourist | check budgetCap:1600000: newDraft=false items=0 total=0 repeats=; check budgetCap:2000000: newDraft=false items=0 total=0 repeats=; check replace:2/dinner: othersKept=false was= now=Buffet Signature – Hải sản cao cấp; check askMeal: Bạn muốn đổi món nào trong lịch? Hiện có bò tiêu đen và mì E-fu vịt ngày 1, bún riêu và cơm gà ngày 2, cùng bu; check replace:1/dinner: othersKept=true was=Cơm thố bò now=Cơm thố bò; check daysNow:4: numDays=3 daysWithDishes=3 repeats=; check saved: Mình chưa lưu được vì lịch còn thiếu ngày bắt đầu. Bạn cho mình ngày khởi hành nhé, hoặc nói “để sau” để lưu lịch không  |
| v40 | story-2-vegetarian | check saved: Lịch chưa được lưu vì mình cần ngày bắt đầu chuyến đi. Bạn muốn bắt đầu ngày nào? Nếu chưa biết, nhắn “để sau” nhé. |
| v40 | story-3-itinerary | check near:21.0688,105.8243,8: dishes=10 far=4 km=13.0,9.0,9.1,3.4,7.1,9.1,5.1,5.7,5.3,7.1 |
| v40 | story-4-before-trip | turn 1: unverified dish claim "ợp bữa trưa, bữa tối, bữa phụ)" 45000; check asks: newDraft=false dishes=10 / Mình tìm được vài món đang có quán mở quanh đây nè: - Mực chiên xù (Fried Squid) (hợp bữa trưa, bữa tối, bữa phụ) ở OMA Nhà Hàng Nhật Bản (6; check places:2: restaurants=Yến Bún Chả; check hours: restaurant=Quán Nhỏ Vĩnh Tuy hours=null / Mình chưa có giờ mở cửa của quán thứ hai trong thông tin hiện có, nên chưa dám đoán bạn nhé.; check holiday: newDraft=false items=3 warns=false / Mình chưa rõ bạn muốn giữ lịch hiện tại hay đổi sang lịch mùng 1 Tết. Bạn muốn mình giữ nguyên lịch nhé? |
