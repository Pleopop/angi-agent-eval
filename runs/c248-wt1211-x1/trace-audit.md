# Trace audit: c248-wt1211-x1

Build: build\wt-1211-c248 · started 2026-12-11T22:32:34.4984039+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | c248-replay | 1 | pass | 39 | 17 | state_change_unstaged×5, out_of_edit_meals_restored×3, duplicate_tool×9, state_drift×2, stale_replaced×1, tool_argument_error×2, past_start_date_cleared×1, backend_instruction×1 | [v50-c248-replay-r1.txt](trace/v50-c248-replay-r1.txt) |

## Tổng dấu hiệu

- duplicate_tool: 9 — model gọi lại cùng tool
- state_change_unstaged: 5 — state đổi mà không qua xác nhận
- out_of_edit_meals_restored: 3 — backend khôi phục món ngoài phạm vi sửa
- state_drift: 2 — state ở lời gọi tool khác state bước đọc nghe được
- tool_argument_error: 2 — tham số tool bị từ chối
- stale_replaced: 1 — món cũ bị thay
- past_start_date_cleared: 1 — ngày bắt đầu đã qua bị xóa
- backend_instruction: 1 — backend dặn model báo người dùng
