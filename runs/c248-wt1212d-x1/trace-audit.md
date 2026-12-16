# Trace audit: c248-wt1212d-x1

Build: build\wt-1212-c248d · started 2026-12-12T00:31:07.9957169+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | c248-replay | 1 | **fail** | 39 | 25 | outcome=failed×9, state_change_unstaged×6, duplicate_tool×8, stops_dropped×2, out_of_edit_meals_restored×1, tool_argument_error×2, state_drift×3, past_start_date_cleared×1, backend_instruction×1 | [v50-c248-replay-r1.txt](trace/v50-c248-replay-r1.txt) |

## Tổng dấu hiệu

- outcome=failed: 9 — 
- duplicate_tool: 8 — model gọi lại cùng tool
- state_change_unstaged: 6 — state đổi mà không qua xác nhận
- state_drift: 3 — state ở lời gọi tool khác state bước đọc nghe được
- stops_dropped: 2 — điểm lộ trình ngoài số ngày bị bỏ
- tool_argument_error: 2 — tham số tool bị từ chối
- out_of_edit_meals_restored: 1 — backend khôi phục món ngoài phạm vi sửa
- past_start_date_cleared: 1 — ngày bắt đầu đã qua bị xóa
- backend_instruction: 1 — backend dặn model báo người dùng
