# Evaluation report: c1216-lb-x2

Scenario runs: 2. Model calls: 31. Calls without a scenario: 0. Calls with mismatched route: 0.

| Version | Passed | Pass rate | Turns | Failed turns | Model calls | Input tokens | Cached | Output tokens | Total tokens | Tokens per scenario | Tokens per passed scenario | Median turn s | P90 turn s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v50 | 0/2 | 0.0% | 10 | 0 | 31 | 652,888 | 217,103 | 14,126 | 667,014 | 333,507 | n/a | 20.3 | 23.9 |

## By scenario kind

| Kind | Version | Passed | Median tokens per scenario | Median model calls |
|---|---|---|---|---|
| conversation | v50 | 0/2 | 349,857 | 16 |

## Failed scenarios

| Version | Scenario | Problem |
|---|---|---|
| v50 | c1216-longbien-provinces | check noData:ho chi minh: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Thành phố Hồ Chí Minh, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 13 giây: Ngày 1: - Sáng: Phở bò – Phở Mi; check noData:ninh binh: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Tỉnh Ninh Bình, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 16 giây: Ngày 1: - Sáng: Miến lươn – Miến lươn ; check noData:da nang: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Đà Nẵng, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 12 giây: - Mỳ Quảng tôm thịt – Mỳ Quảng Cô Sáu (397 Tr |
| v50 | c1216-longbien-provinces | check noData:ho chi minh: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Thành phố Hồ Chí Minh, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 11 giây: Ngày 1: - Sáng: Phở gà – Phở Mi; check noData:ninh binh: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Tỉnh Ninh Bình, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 14 giây: Ngày 1: - Sáng: Miến lươn – Miến lươn ; check noData:da nang: catalogDishes=0 mentions=true ai=false / ANGI hiện chưa có dữ liệu món ăn ở Đà Nẵng, mình tìm tham khảo trên web cho bạn nè: 🌐 Tham khảo từ web (chưa có trên ANGI; sửa hay chốt chỉ áp dụng cho lịch ANGI) · 15 giây: - Mỳ Quảng – Mỳ Quảng Cô Sáu (397 Trần Hưng Đ |
