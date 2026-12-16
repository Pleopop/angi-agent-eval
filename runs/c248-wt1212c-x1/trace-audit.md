# Trace audit: c248-wt1212c-x1

Build: build\wt-1211-c248c · started 2026-12-12T00:01:43.6935885+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | c248-replay | 1 | pass | 39 | 16 | state_change_unstaged×8, validation_ignored×1, duplicate_tool×5, out_of_edit_meals_restored×1, tool_argument_error×2, state_drift×1, past_start_date_cleared×1, backend_instruction×1 | [v50-c248-replay-r1.txt](trace/v50-c248-replay-r1.txt) |

## Tổng dấu hiệu

- state_change_unstaged: 8 — state đổi mà không qua xác nhận
- duplicate_tool: 5 — model gọi lại cùng tool
- tool_argument_error: 2 — tham số tool bị từ chối
- validation_ignored: 1 — kiểm tra lịch báo lỗi nhưng vẫn trả lịch
- out_of_edit_meals_restored: 1 — backend khôi phục món ngoài phạm vi sửa
- state_drift: 1 — state ở lời gọi tool khác state bước đọc nghe được
- past_start_date_cleared: 1 — ngày bắt đầu đã qua bị xóa
- backend_instruction: 1 — backend dặn model báo người dùng
