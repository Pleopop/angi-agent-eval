# Trace audit: p1212-wtplace-x2

Build: build\wt-1212-place · started 2026-12-12T20:53:43.9551586+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | p1212-hoahongvang | 1 | pass | 1 | 1 | tool_argument_error×1 | [v50-p1212-hoahongvang-r1.txt](trace/v50-p1212-hoahongvang-r1.txt) |
| v50 | p1212-ninhbinh-hoguom | 1 | pass | 1 | 0 | - | [v50-p1212-ninhbinh-hoguom-r1.txt](trace/v50-p1212-ninhbinh-hoguom-r1.txt) |
| v50 | p1212-quan1-hoankiem | 1 | pass | 1 | 0 | - | [v50-p1212-quan1-hoankiem-r1.txt](trace/v50-p1212-quan1-hoankiem-r1.txt) |
| v50 | p1212-hhv-hoankiem | 1 | pass | 1 | 1 | tool_argument_error×1 | [v50-p1212-hhv-hoankiem-r1.txt](trace/v50-p1212-hhv-hoankiem-r1.txt) |
| v50 | p1212-past-start | 1 | pass | 1 | 1 | past_start_date_cleared×1 | [v50-p1212-past-start-r1.txt](trace/v50-p1212-past-start-r1.txt) |
| v50 | p1212-specialty | 1 | pass | 2 | 0 | - | [v50-p1212-specialty-r1.txt](trace/v50-p1212-specialty-r1.txt) |
| v50 | p1212-ok-hoankiem | 1 | pass | 1 | 1 | duplicate_tool×1 | [v50-p1212-ok-hoankiem-r1.txt](trace/v50-p1212-ok-hoankiem-r1.txt) |
| v50 | p1212-ok-sontay | 1 | pass | 1 | 1 | state_drift×1 | [v50-p1212-ok-sontay-r1.txt](trace/v50-p1212-ok-sontay-r1.txt) |
| v50 | p1212-hoahongvang | 2 | pass | 1 | 1 | tool_argument_error×1 | [v50-p1212-hoahongvang-r2.txt](trace/v50-p1212-hoahongvang-r2.txt) |
| v50 | p1212-ninhbinh-hoguom | 2 | pass | 1 | 0 | - | [v50-p1212-ninhbinh-hoguom-r2.txt](trace/v50-p1212-ninhbinh-hoguom-r2.txt) |
| v50 | p1212-quan1-hoankiem | 2 | pass | 1 | 0 | - | [v50-p1212-quan1-hoankiem-r2.txt](trace/v50-p1212-quan1-hoankiem-r2.txt) |
| v50 | p1212-hhv-hoankiem | 2 | pass | 1 | 1 | tool_argument_error×1 | [v50-p1212-hhv-hoankiem-r2.txt](trace/v50-p1212-hhv-hoankiem-r2.txt) |
| v50 | p1212-past-start | 2 | pass | 1 | 1 | past_start_date_cleared×1 | [v50-p1212-past-start-r2.txt](trace/v50-p1212-past-start-r2.txt) |
| v50 | p1212-specialty | 2 | pass | 2 | 0 | - | [v50-p1212-specialty-r2.txt](trace/v50-p1212-specialty-r2.txt) |
| v50 | p1212-ok-hoankiem | 2 | pass | 1 | 1 | duplicate_tool×1 | [v50-p1212-ok-hoankiem-r2.txt](trace/v50-p1212-ok-hoankiem-r2.txt) |
| v50 | p1212-ok-sontay | 2 | pass | 1 | 1 | state_drift×1 | [v50-p1212-ok-sontay-r2.txt](trace/v50-p1212-ok-sontay-r2.txt) |

## Tổng dấu hiệu

- tool_argument_error: 4 — tham số tool bị từ chối
- past_start_date_cleared: 2 — ngày bắt đầu đã qua bị xóa
- duplicate_tool: 2 — model gọi lại cùng tool
- state_drift: 2 — state ở lời gọi tool khác state bước đọc nghe được
