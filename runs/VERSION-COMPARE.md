# So sánh 4 version Agent (V1.0 → V4.0)

Một lệnh in lại toàn bộ số liệu so sánh, chạy từ thư mục gốc của repo, không gọi model, không cần DB:

```
node tools/compare/show.cjs
```

Kết quả (đo 11–12/12/2026, model gpt-6-luna, cùng một bản sao DB production):

| Bộ test | V1.0 | V2.0 | V3.0 | V4.0 |
|---|---|---|---|---|
| tc-core: 40 ca trọng điểm của test script, mỗi ca 2 lần | 35/80 (43,8%) | 57/80 (71,3%) | 66/80 (82,5%) | 76/80 (95,0%) |
| ut: 46 ca Critical/High của Sheet test hợp nhất, mỗi ca 2 lần | 47/92 (51,1%) | 56/92 (60,9%) | 61/90 (67,8%) | 79/92 (85,9%) |
| TS-01 → TS-05: các bước của 5 kịch bản liền mạch, đã sửa theo trace | 16/43 (37,2%) | 29/43 (67,4%) | 29/43 (67,4%) | 114/129 (88,4%, 3 lần) |

## Version là commit nào

Trong các file run, version được ghi theo tên slot, không theo tên version:

| Slot trong file | Version | Commit angi-backend |
|---|---|---|
| `v11` | V1.0 | 9106735 |
| `v20` | V2.0 | 0706765 |
| `v40` | **V3.0** | 16efd35 |
| `v50` | **V4.0** | build `v4.0-1211` = c1d7723 (tc-core, ut); build `head-997f06f` = 997f06f (TS) |

Với slot `v50`, `run-info.json` ghi `7e7517a`, nhưng đó chỉ là tên mặc định của slot. Commit thật nằm ở trường `build`.

## Thư mục nào cho bộ nào

| Bộ | Lần chạy chính | Chạy bù |
|---|---|---|
| tc-core | `tc-core-old-x2` (V1.0, V2.0, V3.0), `tc-core-v40-x2` (V4.0) | `tc-core-v30-fill`, `tc-core-v40-fill` |
| ut | `ut-old-x2` (V1.0, V2.0, V3.0), `ut-v40-x2` (V4.0) | `ut-v30-fill-a`, `ut-v30-fill-b`, `ut-old-fill-c`, `ut-v40-fill-d` |
| TS | `ts-v10v20-x1` (V1.0, V2.0), `ts-v30-x1` (V3.0), `ts-head997-x1`, `ts-head997-x2` (V4.0) | `ts-head997-x3s5` (TS-05 lần 3) |

`tc-core-v40-r1` dùng bản kịch bản cũ và không được tính.

## Vì sao report.md trong từng thư mục khác số cuối

`report.md` là số thô của **một** lần chạy. Số cuối được gộp như sau:

1. **Bỏ hội thoại hỏng do nhà cung cấp.** Hội thoại có lượt HTTP 5xx, HTTP 0 hoặc `AGENT_UNAVAILABLE` bị bỏ, rồi chạy bù trong thư mục `*-fill*`. Ví dụ `tc-core-v40-x2` ghi 65/80 vì có 30 lượt bị 503; sau khi chạy bù được 76/80.
2. **Chỉ lấy 2 lần chạy sạch đầu tiên mỗi ca** (bộ ut). V3.0 chỉ có 90 lần chạy, vì lần chạy `ut-old-x2` dừng giữa chừng do mất kết nối.
3. **TS được sửa tay theo trace.** Bộ chấm tự động cho đạt 18/30/30/119 bước. Đọc trace từng bước thì có 9 bước đạt sai. Danh sách bước và lý do nằm ở `tools/compare/ts-overrides.json`. Chạy `RAW=1` để xem số chưa sửa.

Các script: `tools/compare/tc-core.cjs`, `tools/compare/ut.cjs`, `tools/compare/ts.cjs`. Mỗi script in thêm chi tiết:
- `node tools/compare/ut.cjs`: kết quả từng ca trên từng version (1 = đạt, 0 = trượt);
- `STORIES=1 node tools/compare/ts.cjs V1.0=ts-v10v20-x1:v11 V2.0=ts-v10v20-x1:v20 V3.0=ts-v30-x1 V4.0=ts-head997-x1,ts-head997-x2,ts-head997-x3s5`: từng bước TS kèm lý do trượt.

## Xem một hội thoại cụ thể

| Muốn xem | File |
|---|---|
| Kịch bản: câu người dùng nói, điều kiện đạt | `tools/scenarios.json` (id `tc-*`, `ut-*`, `story-*`) |
| Câu trả lời của Agent từng lượt | `runs/<thư mục>/results.jsonl` |
| Kiểm tra nào đạt, kiểm tra nào trượt | `runs/<thư mục>/scored.jsonl` |
| Trace từng lượt: bước đọc, tool, state (chỉ TS) | `runs/ts-*/trace/<slot>-<kịch bản>-r<lần>.txt`, mục lục ở `trace-audit.md` |
| Token và chi phí từng lần gọi model | `runs/<thư mục>/calls.jsonl` |

Chi phí tính theo giá gpt-6-luna (USD mỗi triệu token: 0,10 input, 0,01 input cache, 0,50 output). Lần chạy `ts-v30-x1` không có `calls.jsonl`: các lần gọi của nó được ghi vào `ts-head997-x2/calls.jsonl`, vì hai lần chạy dùng chung proxy.
