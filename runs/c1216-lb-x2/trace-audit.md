# Trace audit: c1216-lb-x2

Build: build\wt-1216-webdays · started 2026-12-16T16:21:42.6845621+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | c1216-longbien-provinces | 1 | pass | 5 | 3 | duplicate_tool×1, state_change_unstaged×2 | [v50-c1216-longbien-provinces-r1.txt](trace/v50-c1216-longbien-provinces-r1.txt) |
| v50 | c1216-longbien-provinces | 2 | pass | 5 | 2 | state_change_unstaged×2 | [v50-c1216-longbien-provinces-r2.txt](trace/v50-c1216-longbien-provinces-r2.txt) |

## Tổng dấu hiệu

- state_change_unstaged: 4 — state đổi mà không qua xác nhận
- duplicate_tool: 1 — model gọi lại cùng tool
