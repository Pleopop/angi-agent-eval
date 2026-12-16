# Trace audit: c1215-prov-x2

Build: build\head-b3c2e88 · started 2026-12-15T08:15:21.4677825+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | c1215-provinces | 1 | pass | 4 | 3 | state_change_unstaged×3 | [v50-c1215-provinces-r1.txt](trace/v50-c1215-provinces-r1.txt) |
| v50 | c1215-provinces | 2 | pass | 4 | 3 | state_change_unstaged×3 | [v50-c1215-provinces-r2.txt](trace/v50-c1215-provinces-r2.txt) |

## Tổng dấu hiệu

- state_change_unstaged: 6 — state đổi mà không qua xác nhận
