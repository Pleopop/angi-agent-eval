# Trace audit: c248-wt1211b-x1

Build: build\wt-1211-c248b · started 2026-12-11T23:17:35.8775553+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | c248-replay | 1 | **fail** | 39 | 19 | state_change_unstaged×8, duplicate_tool×10, out_of_edit_meals_restored×3, validation_ignored×1, state_drift×5, tool_argument_error×3, stops_dropped×1, outcome=failed×1, past_start_date_cleared×1, backend_instruction×1 | [v50-c248-replay-r1.txt](trace/v50-c248-replay-r1.txt) |

## Tổng dấu hiệu

- duplicate_tool: 10 — model gọi lại cùng tool
- state_change_unstaged: 8 — state đổi mà không qua xác nhận
- state_drift: 5 — state ở lời gọi tool khác state bước đọc nghe được
- out_of_edit_meals_restored: 3 — backend khôi phục món ngoài phạm vi sửa
- tool_argument_error: 3 — tham số tool bị từ chối
- validation_ignored: 1 — kiểm tra lịch báo lỗi nhưng vẫn trả lịch
- stops_dropped: 1 — điểm lộ trình ngoài số ngày bị bỏ
- outcome=failed: 1 — 
- past_start_date_cleared: 1 — ngày bắt đầu đã qua bị xóa
- backend_instruction: 1 — backend dặn model báo người dùng
