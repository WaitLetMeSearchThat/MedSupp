# Navigation Consolidation TODO

## Goal: Use one unified header navigation for all views except kiosks

### Changes to Make:

- [x] 1. Update LoginView.vue - Replace custom header with EnhancedNav.vue
- [x] 2. Update DoctorView.vue - Replace Navbar.vue with EnhancedNav.vue
- [x] 3. Update PatientView.vue - Replace Navbar.vue with EnhancedNav.vue
- [x] 4. NurseView.vue already uses EnhancedNav.vue (no change needed)
- [x] 5. Keep Kiosk.vue and OfficeKiosk.vue unchanged (per requirements)
- [ ] 6. Remove or deprecate Navbar.vue (optional - can be kept for reference)

### Views using navigation after changes:
- LoginView.vue → EnhancedNav.vue
- DoctorView.vue → EnhancedNav.vue
- NurseView.vue → EnhancedNav.vue (already)→ EnhancedNav.vue
- Kiosk.vue → KioskNavigation.vue (unchanged)
- OfficeKiosk.vue → Custom header (unchanged)

## Summary of Changes:
- **Unified Navigation**: All non-kiosk views now use `EnhancedNav.vue` as the single header component
- **Cleaner Code**: Removed duplicate navigation implementations
- **Consistent UX**: Same navigation experience across Login, Doctor, Nurse, and Patient views
- **Kiosks Preserved**: Kiosk and OfficeKiosk maintain their specialized navigation per requirements

