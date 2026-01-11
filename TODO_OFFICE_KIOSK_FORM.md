# TODO - Office Staff Queue - Form Data Display

## Completed ✅

## In Progress 🔄

## Pending ⏳
- [ ] Create PatientDetailsModal.vue component for viewing patient form details
- [ ] Update OfficeKiosk.vue waiting queue list to show contact and purpose columns
- [ ] Add View Details button for each patient in the waiting queue
- [ ] Integrate modal into OfficeKiosk.vue
- [ ] Verify Kiosk.vue saves form data (contact, purpose) correctly
- [ ] Test the complete flow

---

## Implementation Details

### 1. PatientDetailsModal.vue
- Display patient name, contact info, purpose of visit
- Show timestamp and queue number
- Add action buttons (Call, Complete, Close)

### 2. OfficeKiosk.vue Updates
- Update waiting queue list template to show:
  - Queue number
  - Patient name
  - Contact info (phone/email)
  - Purpose of visit
  - Wait time
  - Actions (View Details, Call)
- Import and use PatientDetailsModal component
- Add state for selected patient and showModal

