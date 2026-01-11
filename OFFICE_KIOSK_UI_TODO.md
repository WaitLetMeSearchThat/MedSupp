# OfficeKiosk.vue UI Reconstruction Plan

## ✅ Completed Changes

### 1. UI Layout Changes - ALL COMPLETED
- [x] Removed the Welcome Banner (redundant with center card)
- [x] Removed the side Stats Cards (moved stats to center card)
- [x] Created a centered card (width-4xl max-w-4xl) containing:
  - Current queue number (large display)
  - Office name
  - Call Next Patient button
  - Repeat Call button
  - Office selector dropdown
  - Statistics summary (Waiting, Served, On Duty)
- [x] Added highlight animation to center card when calling
- [x] Moved Waiting Queue List below center card
- [x] Kept Recently Served section at bottom

### 2. Functionality Updates - ALL COMPLETED
- [x] Added `selectedOffice` ref for office switching
- [x] Added `isHighlighting` ref for animation state
- [x] Added `triggerHighlight()` function to animate center card
- [x] Updated `callNextPatient()` to trigger center card highlight animation
- [x] Updated `repeatCall()` to trigger center card highlight animation
- [x] Updated `callSpecificPatient()` to trigger center card highlight animation
- [x] Added `switchOffice()` function for office switching
- [x] Kept text-to-speech functionality
- [x] Kept all existing queue management functions

### 3. Styling Updates - ALL COMPLETED
- [x] Added `call-highlight` animation for ring/pulse effect on center card
- [x] Added `pulse-scale` animation for queue number on call
- [x] Centered the main card with max-w-4xl
- [x] Added visual feedback on call (border glow, scale effect)
- [x] Made the queue number display more prominent

### 4. Keep Existing Features - ALL COMPLETED
- [x] Patient Details Modal
- [x] Login screen for staff authentication
- [x] Storage sync with Kiosk.vue
- [x] Auto-refresh queue data

---

## Summary of Changes

### New Layout Structure:
1. **Header** - Navigation with Kiosk and Login links
2. **Office Selector** - Dropdown to switch between offices (Billing, Claims, Admitting, Cashier)
3. **Center Card (Now Serving)** - Large prominent card showing:
   - Staff info
   - "Now Serving" label
   - Large queue number display
   - Stats row (Waiting, Served, On Duty)
   - Action buttons (Call Next, Repeat Call, Refresh)
4. **Waiting Queue List** - Table below center card
5. **Recently Served** - Grid at bottom

### Highlight Animation:
When staff clicks "Call Next Patient", "Repeat Call", or "Call Now":
- Center card gets a blue ring pulse animation
- Queue number scales up with pulse effect
- Duration: 2 seconds for ring, 0.5s for pulse
- Text-to-speech announces the queue number

### Office Switching:
- Staff can switch between all 4 offices using dropdown
- Queue data refreshes automatically when switching

