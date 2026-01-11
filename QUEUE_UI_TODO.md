# Office Queue UI Implementation - TODO

## Task: 1 Card Above + 3 Cards Below with Auto-Reorder

### Implementation Steps:

1. [ ] Create new layout structure in OfficeKiosk.vue
   - [ ] Top Card (Above): Current staff's office "Now Serving" display
   - [ ] Bottom Grid: 2x2 cards showing all offices with queue status

2. [ ] Implement auto-reorder logic
   - [ ] Create `sortedOffices` computed property
   - [ ] Sort by waiting count (highest first - busiest first)
   - [ ] Add reactivity for data changes

3. [ ] Update the Office Dashboard section
   - [ ] Remove old layout (Office Selector → Center Card → Waiting List → Recently Served)
   - [ ] Add new layout with top card and bottom grid

4. [ ] Add visual indicators for card reordering
   - [ ] Highlight cards when they move position
   - [ ] Add smooth transitions

5. [ ] Test the implementation
   - [ ] Verify auto-reorder works when waiting counts change
   - [ ] Verify all functionality still works (call next, refresh, etc.)

