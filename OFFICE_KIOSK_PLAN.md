# Office Kiosk Implementation Plan

## Overview
Create an office-side SPA (Single Page Application) view for staff to manage queues with login authentication and "Now Serving" functionality.

## Files to Create/Modify

### 1. New Files
- `src/views/OfficeKiosk.vue` - Main office kiosk view with login and queue management
- `src/constants/staffCredentials.js` - Hardcoded staff credentials (constants)

### 2. Modified Files
- `src/router/index.js` - Add new route for OfficeKiosk
- `src/views/LoginView.vue` - Add link/button to office kiosk login

## Implementation Details

### Staff Credentials (Constants)
```javascript
const OFFICE_STAFF = [
  { id: 1, username: 'billing1', password: 'bill123', office: 'Billing', name: 'John Smith' },
  { id: 2, username: 'claims1', password: 'claim123', office: 'Claims', name: 'Jane Doe' },
  { id: 3, username: 'admit1', password: 'admit123', office: 'Admitting', name: 'Mike Johnson' },
  { id: 4, username: 'cashier1', password: 'cash123', office: 'Cashier', name: 'Sarah Wilson' },
  // Add more as needed
]
```

### OfficeKiosk.vue Features
1. **Login Screen**
   - Office selection dropdown
   - Username/password fields
   - Login button

2. **Dashboard (after login)**
   - Display current staff on duty (name)
   - Large "Now Serving" display showing current number
   - List of waiting patients with queue numbers
   - "Next Patient" button to call next in queue
   - Logout button
   - Auto-sync with localStorage queue data

### Queue Management Flow
1. Staff logs in → identifies as on duty for specific office
2. Dashboard shows:
   - Current "Now Serving" number (from localStorage)
   - List of waiting patients with queue numbers and names
3. Staff clicks "Now Serving" button → 
   - Updates the current serving number
   - Moves to next waiting patient
   - Updates localStorage
   - Reflects on patient-facing kiosk (Kiosk.vue)

## Queue Data Structure (localStorage)
```javascript
// Key: 'rmciQueueCounts'
{
  Billing: { current: 'B001', waiting: 3, served: 45 },
  Claims: { current: 'C005', waiting: 2, served: 32 },
  Admitting: { current: 'A003', waiting: 5, served: 67 },
  Cashier: { current: 'CS002', waiting: 1, served: 89 }
}

// Key: 'rmciQueues'
[
  { id, office, number, patientName, timestamp, status }
]
```

## Next Steps
1. Create constants file
2. Create OfficeKiosk.vue with login and queue management
3. Update router
4. Test integration with existing Kiosk.vue

