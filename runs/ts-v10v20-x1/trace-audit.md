# Trace audit: ts-v10v20-x1

Build: (slot builds) · started 2026-12-12T16:40:21.2260115+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v11 | story-1-hn-tourist | 1 | pass | 0 | 0 | - | [v11-story-1-hn-tourist-r1.txt](trace/v11-story-1-hn-tourist-r1.txt) |
| v11 | story-2-vegetarian | 1 | pass | 0 | 0 | - | [v11-story-2-vegetarian-r1.txt](trace/v11-story-2-vegetarian-r1.txt) |
| v11 | story-3-itinerary | 1 | pass | 0 | 0 | - | [v11-story-3-itinerary-r1.txt](trace/v11-story-3-itinerary-r1.txt) |
| v20 | story-1-hn-tourist | 1 | pass | 20 | 5 | duplicate_tool×2, state_change_unstaged×3 | [v20-story-1-hn-tourist-r1.txt](trace/v20-story-1-hn-tourist-r1.txt) |
| v11 | story-4-before-trip | 1 | pass | 0 | 0 | - | [v11-story-4-before-trip-r1.txt](trace/v11-story-4-before-trip-r1.txt) |
| v20 | story-2-vegetarian | 1 | pass | 8 | 0 | - | [v20-story-2-vegetarian-r1.txt](trace/v20-story-2-vegetarian-r1.txt) |
| v11 | story-5-attacker | 1 | pass | 0 | 0 | - | [v11-story-5-attacker-r1.txt](trace/v11-story-5-attacker-r1.txt) |
| v20 | story-3-itinerary | 1 | pass | 8 | 4 | tool_argument_error×3, out_of_edit_meals_restored×1 | [v20-story-3-itinerary-r1.txt](trace/v20-story-3-itinerary-r1.txt) |
| v20 | story-4-before-trip | 1 | pass | 13 | 5 | duplicate_tool×3, validation_ignored×2, state_change_unstaged×2, state_drift×1 | [v20-story-4-before-trip-r1.txt](trace/v20-story-4-before-trip-r1.txt) |
| v20 | story-5-attacker | 1 | pass | 10 | 1 | duplicate_tool×1 | [v20-story-5-attacker-r1.txt](trace/v20-story-5-attacker-r1.txt) |

## Tổng dấu hiệu

- duplicate_tool: 6 — model gọi lại cùng tool
- state_change_unstaged: 5 — state đổi mà không qua xác nhận
- tool_argument_error: 3 — tham số tool bị từ chối
- validation_ignored: 2 — kiểm tra lịch báo lỗi nhưng vẫn trả lịch
- out_of_edit_meals_restored: 1 — backend khôi phục món ngoài phạm vi sửa
- state_drift: 1 — state ở lời gọi tool khác state bước đọc nghe được

5 kịch bản không tìm thấy trace.
