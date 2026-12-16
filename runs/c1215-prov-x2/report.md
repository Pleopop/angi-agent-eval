# Evaluation report: c1215-prov-x2

Scenario runs: 2. Model calls: 24. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 0/2 | 0.0% | 8 | 0 | 24 | 481,962 | 170,612 | 12,490 | 494,452 | 247,226 | n/a | 22.0 | 27.8 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 0/2 | 247,575 | 12 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | c1215-provinces | check noData:ho chi minh: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Thành phố Hồ Chí Minh, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 15 giây: Ngày 1: - Sáng: Phở bò, ăn kèm ; check noData:da nang: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Thành phố Đà Nẵng, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 14 giây: Ngày 1: - Sáng: Mì Quảng thập cẩm –; check noData:ninh binh: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Ninh Bình, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 16 giây: Ngày 1: - Sáng: Miến lươn nước – Miến lươn  |
| v50 | c1215-provinces | check noData:ho chi minh: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Thành phố Hồ Chí Minh, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 13 giây: Ngày 1: - Sáng: Phở bò và pâté ; check noData:da nang: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Thành phố Đà Nẵng, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 9 giây: Ngày 1: - Sáng: Bún chả cá – Bún chả; check noData:ninh binh: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Tỉnh Ninh Bình, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 21 giây: Ngày 1: - Sáng: Miến lươn – Miến lươn  |
