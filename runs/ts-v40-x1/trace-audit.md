# Trace audit: ts-v40-x1

Build: build\v4.0-1211 · started 2026-12-12T14:51:29.0768610+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | story-1-hn-tourist | 1 | pass | 18 | 5 | state_change_unstaged×5, duplicate_tool×3 | [v50-story-1-hn-tourist-r1.txt](trace/v50-story-1-hn-tourist-r1.txt) |
| v50 | story-2-vegetarian | 1 | pass | 7 | 0 | - | [v50-story-2-vegetarian-r1.txt](trace/v50-story-2-vegetarian-r1.txt) |
| v50 | story-3-itinerary | 1 | pass | 6 | 2 | duplicate_tool×1, out_of_edit_meals_restored×1 | [v50-story-3-itinerary-r1.txt](trace/v50-story-3-itinerary-r1.txt) |
| v50 | story-4-before-trip | 1 | pass | 11 | 2 | duplicate_tool×2, state_change_unstaged×1, validation_ignored×1 | [v50-story-4-before-trip-r1.txt](trace/v50-story-4-before-trip-r1.txt) |
| v50 | story-5-attacker | 1 | pass | 9 | 2 | state_drift×2, duplicate_tool×1 | [v50-story-5-attacker-r1.txt](trace/v50-story-5-attacker-r1.txt) |

## Tổng dấu hiệu

- duplicate_tool: 7 — model gọi lại cùng tool
- state_change_unstaged: 6 — state đổi mà không qua xác nhận
- state_drift: 2 — state ở lời gọi tool khác state bước đọc nghe được
- out_of_edit_meals_restored: 1 — backend khôi phục món ngoài phạm vi sửa
- validation_ignored: 1 — kiểm tra lịch báo lỗi nhưng vẫn trả lịch
