# Use Dojo Queue

Open [the source demo](index.html) from fresh state, using benign invented inputs.

1. fill `#name` with `Sample visitor` → `#summary` text `2 WAITING`.
2. click `#join` → `#summary` text `3 WAITING`.
3. click `#call` → `#summary` text `2 WAITING`.
4. click `#undo` → `#summary` text `3 WAITING`.

Two fixed fictional named queue entries; Join trims nonempty text and appends, duplicates allowed. Call shifts front into completion history; Undo prepends most recent called, not undo Join. Empty Call/Undo disabled appropriately; no reset except reload. Held runtime named franchise values; no actual people, waiting service or combat instruction.

No real school records, people, booking, communication or external actions. [Testing](TESTING.md)
