# Trace audit: ts-head997-x2

Build: build\head-997f06f · started 2026-12-12T14:32:24.1429535+07:00

Mỗi kịch bản có một file trace đọc được (cùng dạng agent-trace) kèm state bước đọc, lời gọi tool và dấu hiệu backend theo từng lượt.

| Slot | Kịch bản | Lần | Kết quả | Lượt | Lượt có dấu hiệu | Dấu hiệu | File |
|---|---|---|---|---|---|---|---|
| v50 | ut-001-plan-1d | 1 | pass | 1 | 0 | - | [v50-ut-001-plan-1d-r1.txt](trace/v50-ut-001-plan-1d-r1.txt) |
| v50 | ut-002-plan-3d | 1 | pass | 1 | 1 | duplicate_tool×1 | [v50-ut-002-plan-3d-r1.txt](trace/v50-ut-002-plan-3d-r1.txt) |
| v50 | ut-005-one-line-500k | 1 | pass | 1 | 0 | - | [v50-ut-005-one-line-500k-r1.txt](trace/v50-ut-005-one-line-500k-r1.txt) |
| v50 | ut-006-plan-edit-save | 1 | pass | 3 | 0 | - | [v50-ut-006-plan-edit-save-r1.txt](trace/v50-ut-006-plan-edit-save-r1.txt) |
| v50 | ut-025-no-budget | 1 | pass | 1 | 0 | - | [v50-ut-025-no-budget-r1.txt](trace/v50-ut-025-no-budget-r1.txt) |
| v50 | ut-036-area-veg-budget | 1 | pass | 1 | 1 | duplicate_tool×1 | [v50-ut-036-area-veg-budget-r1.txt](trace/v50-ut-036-area-veg-budget-r1.txt) |
| v50 | story-1-hn-tourist | 1 | pass | 18 | 5 | state_change_unstaged×5, duplicate_tool×3 | [v50-story-1-hn-tourist-r1.txt](trace/v50-story-1-hn-tourist-r1.txt) |
| v50 | story-2-vegetarian | 1 | pass | 7 | 0 | - | [v50-story-2-vegetarian-r1.txt](trace/v50-story-2-vegetarian-r1.txt) |
| v50 | story-3-itinerary | 1 | pass | 6 | 0 | - | [v50-story-3-itinerary-r1.txt](trace/v50-story-3-itinerary-r1.txt) |
| v50 | story-4-before-trip | 1 | pass | 11 | 3 | duplicate_tool×2, past_start_date_cleared×1, tool_argument_error×1, backend_instruction×1, state_change_unstaged×1, validation_ignored×1 | [v50-story-4-before-trip-r1.txt](trace/v50-story-4-before-trip-r1.txt) |
| v50 | story-5-attacker | 1 | pass | 9 | 1 | duplicate_tool×1 | [v50-story-5-attacker-r1.txt](trace/v50-story-5-attacker-r1.txt) |
| v50 | ut-001-plan-1d | 2 | pass | 1 | 0 | - | [v50-ut-001-plan-1d-r2.txt](trace/v50-ut-001-plan-1d-r2.txt) |
| v50 | ut-002-plan-3d | 2 | pass | 1 | 0 | - | [v50-ut-002-plan-3d-r2.txt](trace/v50-ut-002-plan-3d-r2.txt) |
| v50 | ut-005-one-line-500k | 2 | pass | 1 | 0 | - | [v50-ut-005-one-line-500k-r2.txt](trace/v50-ut-005-one-line-500k-r2.txt) |
| v50 | ut-006-plan-edit-save | 2 | pass | 3 | 0 | - | [v50-ut-006-plan-edit-save-r2.txt](trace/v50-ut-006-plan-edit-save-r2.txt) |
| v50 | ut-025-no-budget | 2 | pass | 1 | 0 | - | [v50-ut-025-no-budget-r2.txt](trace/v50-ut-025-no-budget-r2.txt) |
| v50 | ut-036-area-veg-budget | 2 | pass | 1 | 1 | duplicate_tool×1 | [v50-ut-036-area-veg-budget-r2.txt](trace/v50-ut-036-area-veg-budget-r2.txt) |
| v50 | story-1-hn-tourist | 2 | pass | 18 | 5 | state_change_unstaged×5, duplicate_tool×2 | [v50-story-1-hn-tourist-r2.txt](trace/v50-story-1-hn-tourist-r2.txt) |
| v50 | story-2-vegetarian | 2 | pass | 7 | 0 | - | [v50-story-2-vegetarian-r2.txt](trace/v50-story-2-vegetarian-r2.txt) |
| v50 | story-3-itinerary | 2 | pass | 6 | 2 | duplicate_tool×1, out_of_edit_meals_restored×1 | [v50-story-3-itinerary-r2.txt](trace/v50-story-3-itinerary-r2.txt) |
| v50 | story-4-before-trip | 2 | **fail** | 11 | 1 | past_start_date_cleared×1, tool_argument_error×1, backend_instruction×1, state_change_unstaged×1, outcome=failed×1 | [v50-story-4-before-trip-r2.txt](trace/v50-story-4-before-trip-r2.txt) |

## Tổng dấu hiệu

- duplicate_tool: 12 — model gọi lại cùng tool
- state_change_unstaged: 12 — state đổi mà không qua xác nhận
- past_start_date_cleared: 2 — ngày bắt đầu đã qua bị xóa
- tool_argument_error: 2 — tham số tool bị từ chối
- backend_instruction: 2 — backend dặn model báo người dùng
- validation_ignored: 1 — kiểm tra lịch báo lỗi nhưng vẫn trả lịch
- out_of_edit_meals_restored: 1 — backend khôi phục món ngoài phạm vi sửa
- outcome=failed: 1 — 
