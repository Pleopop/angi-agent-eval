# Trace audit: ts04-wt1211-x1

Build: build\wt-1211-ut3c · started 2026-12-11T18:40:20.1167089+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | story-4-before-trip | 1 | pass | 11 | 1 | past_start_date_cleared×1, tool_argument_error×1, backend_instruction×1, state_change_unstaged×1, validation_ignored×1 | [v50-story-4-before-trip-r1.txt](trace/v50-story-4-before-trip-r1.txt) |

## Tổng dấu hiệu

- past_start_date_cleared: 1 — ngày bắt đầu đã qua bị xóa
- tool_argument_error: 1 — tham số tool bị từ chối
- backend_instruction: 1 — backend dặn model báo người dùng
- state_change_unstaged: 1 — state đổi mà không qua xác nhận
- validation_ignored: 1 — kiểm tra lịch báo lỗi nhưng vẫn trả lịch
