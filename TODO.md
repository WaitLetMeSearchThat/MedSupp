# TODO - Medicine Details Modal Feature

## Completed ✅
- [x] Create PLAN.md with implementation details
- [x] Create MedicineDetailsModal.vue component

## In Progress 🔄
- [ ] Update MedicineRoutine.vue to add "View Details" button
- [ ] Update MedicineCalendar.vue to add "View Details" button
- [ ] Add comprehensive medicine details data

## Pending ⏳
- [ ] Test the implementation

---

# TODO - Office Kiosk Implementation

## Completed ✅
- [x] Create src/constants/staffCredentials.js with hardcoded staff credentials
- [x] Create src/views/OfficeKiosk.vue with login and queue management
- [x] Update src/router/index.js to add /office-kiosk route
- [x] Update src/views/LoginView.vue to add staff access card

## Features Implemented
- Staff login with office selection
- Session persistence via localStorage
- Large "Now Serving" display
- "Call Next Patient" functionality
- Waiting queue list
- Real-time auto-refresh
- Audio notification on call
- Statistics display (waiting, served, avg wait time)
- Recently served list
- All Offices Queue Status with auto-reorder (busiest offices sorted to top)
- Position-based visual highlighting (gold, silver, bronze for top 3)
- Recent activity indicators on office cards
- Smooth card reordering animations

## Kiosk.vue Current Queues Layout
- 1 big full-width card at top for most recently active office
- 3 full-width small cards stacked below for remaining offices
- Auto-reorder when any office gets new queue (most recent moves to top)
- Smooth transition animations (500ms)
- Last activity office tracked in localStorage
- Landscape layout: w-full for all cards stacked vertically

## Demo Credentials
- Billing: billing1 / bill123
- Claims: claims1 / claim123
- Admitting: admit1 / admit123
- Cashier: cashier1 / cash123

## Pending ⏳
- [ ] Test integration between Kiosk.vue and OfficeKiosk.vue
- [ ] Verify queue synchronization works correctly

## Separation of Concerns ✅
- [x] Kiosk.vue - Patient-facing: view queues, get queue numbers, print tickets
- [x] OfficeKiosk.vue - Staff-facing: call patients, manage queue, view all office statuses
- [x] Removed admin/staff functions from patient-facing Kiosk.vue

