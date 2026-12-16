# Trace audit: dinner-wt1212e-x3b

Build: build\wt-1212-c248e · started 2026-12-12T01:11:07.6709561+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | dinner-sticky | 1 | pass | 2 | 1 | state_change_unstaged×1 | [v50-dinner-sticky-r1.txt](trace/v50-dinner-sticky-r1.txt) |
| v50 | dinner-sticky | 2 | pass | 2 | 1 | state_change_unstaged×1, duplicate_tool×1 | [v50-dinner-sticky-r2.txt](trace/v50-dinner-sticky-r2.txt) |
| v50 | dinner-sticky | 3 | pass | 2 | 1 | state_change_unstaged×1, duplicate_tool×1 | [v50-dinner-sticky-r3.txt](trace/v50-dinner-sticky-r3.txt) |

## Tổng dấu hiệu

- state_change_unstaged: 3 — state đổi mà không qua xác nhận
- duplicate_tool: 2 — model gọi lại cùng tool
