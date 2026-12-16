# Trace audit: c248-wt1212e-x1

Build: build\wt-1212-c248e · started 2026-12-12T00:51:37.0871218+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | c248-replay | 1 | pass | 39 | 11 | duplicate_tool×6, state_change_unstaged×6, tool_argument_error×2, stops_dropped×1, past_start_date_cleared×1, backend_instruction×1 | [v50-c248-replay-r1.txt](trace/v50-c248-replay-r1.txt) |

## Tổng dấu hiệu

- duplicate_tool: 6 — model gọi lại cùng tool
- state_change_unstaged: 6 — state đổi mà không qua xác nhận
- tool_argument_error: 2 — tham số tool bị từ chối
- stops_dropped: 1 — điểm lộ trình ngoài số ngày bị bỏ
- past_start_date_cleared: 1 — ngày bắt đầu đã qua bị xóa
- backend_instruction: 1 — backend dặn model báo người dùng
