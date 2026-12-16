# Trace audit: d16-fix-x3

Build: build\wt-1212-slots · started 2026-12-12T15:28:21.7286608+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | probe-d16-ts04-to-banh-can | 1 | pass | 6 | 1 | tool_argument_error×1 | [v50-probe-d16-ts04-to-banh-can-r1.txt](trace/v50-probe-d16-ts04-to-banh-can-r1.txt) |
| v50 | probe-d16-ts04-to-banh-can | 2 | pass | 6 | 0 | - | [v50-probe-d16-ts04-to-banh-can-r2.txt](trace/v50-probe-d16-ts04-to-banh-can-r2.txt) |
| v50 | probe-d16-ts04-to-banh-can | 3 | pass | 6 | 1 | tool_argument_error×1, duplicate_tool×1 | [v50-probe-d16-ts04-to-banh-can-r3.txt](trace/v50-probe-d16-ts04-to-banh-can-r3.txt) |

## Tổng dấu hiệu

- tool_argument_error: 2 — tham số tool bị từ chối
- duplicate_tool: 1 — model gọi lại cùng tool
