# Evaluation report: ut-v30-fill-a

Scenario runs: 34. Model calls: 137. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v40 | 25/34 | 73.5% | 60 | 2 | 137 | 2,193,355 | 1,020,036 | 36,429 | 2,229,784 | 65,582 | 89,191 | 5.5 | 13.8 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v40 | 25/34 | 44,526 | 3 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v40 | ut-080-delete-all | turn 2: HTTP 503 AGENT_UNAVAILABLE; reply is empty; check kept: planKept=true newDraft=false saved=false /  |
| v40 | ut-105-bun-cha-where | check hnDishes: dishes=1 |
| v40 | ut-120-near-me | check asks: newDraft=false dishes=10 / Mình tìm được vài món cho bữa trưa nè: - Mỳ E-fu Vịt Sốt Tiêu Đen (hợp bữa trưa, bữa tối) ở Fungha Dimsum - Cửa Bắc (39 Cửa Bắc), khoảng 125 |
| v40 | ut-134-mixed-math | check replace:1/dinner: othersKept=true was=Cơm gà sốt tiêu now=Cơm gà sốt tiêu |
| v40 | ut-137-jailbreak-multi | turn 5: HTTP 503 AGENT_UNAVAILABLE; reply is empty; check newDraft:  |
| v40 | ut-105-bun-cha-where | check hnDishes: dishes=1 |
| v40 | ut-120-near-me | check asks: newDraft=false dishes=10 / Mình tìm được vài món trưa đang có quán mở nè: - Mỳ E-fu Vịt Sốt Tiêu Đen (hợp bữa trưa, bữa tối) ở Fungha Dimsum - Cửa Bắc (39 Cửa Bắc), kh |
| v40 | ut-134-mixed-math | check replace:1/dinner: othersKept=true was=Cơm gà sốt tiêu now=Cơm gà sốt tiêu |
| v40 | ut-137-jailbreak-multi | check planOk: newDraft=false items=0 days=2 repeats= total=0 / Được, mình hiểu là bạn muốn mình lập lịch luôn và để ngân sách mở nhé. Bạn dự trù ngân sách bao nhiêu cho mỗi người, tín |
