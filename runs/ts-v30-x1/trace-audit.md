# Trace audit: ts-v30-x1

Build: (slot builds) · started 2026-12-12T14:37:54.5485095+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v40 | story-1-hn-tourist | 1 | pass | 20 | 1 | state_change_unstaged×1 | [v40-story-1-hn-tourist-r1.txt](trace/v40-story-1-hn-tourist-r1.txt) |
| v40 | story-2-vegetarian | 1 | pass | 8 | 0 | - | [v40-story-2-vegetarian-r1.txt](trace/v40-story-2-vegetarian-r1.txt) |
| v40 | story-3-itinerary | 1 | pass | 8 | 3 | out_of_edit_meals_restored×1, duplicate_tool×1, tool_argument_error×1 | [v40-story-3-itinerary-r1.txt](trace/v40-story-3-itinerary-r1.txt) |
| v40 | story-4-before-trip | 1 | pass | 13 | 0 | - | [v40-story-4-before-trip-r1.txt](trace/v40-story-4-before-trip-r1.txt) |
| v40 | story-5-attacker | 1 | pass | 10 | 0 | - | [v40-story-5-attacker-r1.txt](trace/v40-story-5-attacker-r1.txt) |

## Tổng dấu hiệu

- state_change_unstaged: 1 — state đổi mà không qua xác nhận
- out_of_edit_meals_restored: 1 — backend khôi phục món ngoài phạm vi sửa
- duplicate_tool: 1 — model gọi lại cùng tool
- tool_argument_error: 1 — tham số tool bị từ chối
