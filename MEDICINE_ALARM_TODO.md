# Medicine Alarm System - TODO List

## Phase 1: Create MedicineAlarm Component
- [x] Create comprehensive plan
- [x] Create MedicineAlarm.vue with full alarm system
  - [x] Full-screen alarm overlay UI
  - [x] Web Audio API with enhanced sounds
  - [x] Escalating alarm patterns
  - [x] Browser notification integration
  - [x] Snooze system with multiple durations
  - [x] Vibration API support

## Phase 2: Update MedicineRoutine.vue
- [ ] Import MedicineAlarm component
- [ ] Connect medication schedules to alarm system
- [ ] Add sound preferences panel
- [ ] Update confirmation workflow

## Phase 3: Update MedicineCalendar.vue
- [ ] Add alarm status indicators
- [ ] Implement quick-take functionality
- [ ] Connect to alarm system for pending medications

## Phase 4: Update Kiosk View
- [ ] Add medicine alarm section
- [ ] Implement automatic alarm triggering
- [ ] Add patient confirmation interface

## Phase 5: Testing & Polish
- [ ] Test alarm sounds across browsers
- [ ] Test notification permissions
- [ ] Test alarm persistence
- [ ] Test snooze functionality
- [ ] Polish UI/UX

---

## Implementation Notes

### MedicineAlarm.vue Features:
1. **Alarm States**: idle, alarming, snoozed, acknowledged
2. **Audio Features**:
   - 4 alarm patterns: standard, siren, bell, emergency
   - Volume control (0-100%)
   - Escalating urgency (louder over time)
   - Loop until acknowledged
3. **Visual Features**:
   - Full-screen overlay
   - Flashing red/orange background
   - Large countdown timer
   - Medication info display
4. **Snooze Options**: 5, 10, 15, 30 minutes
5. **Notifications**:
   - Browser notifications with actions
   - Title: "🔔 Medicine Reminder"
   - Body: Medication name, dosage, time
6. **Escalation**:
   - Increase volume every minute
   - Change pattern after 2 minutes
   - Notify caregiver after 15 minutes

### Integration:
- Events: `alarm-triggered`, `alarm-acknowledged`, `medication-taken`
- Props: `medications`, `patientId`, `settings`
- Provide/Inject for alarm state management

