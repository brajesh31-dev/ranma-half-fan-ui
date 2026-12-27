# Use Attendance Stamps

Open [the source demo](index.html) from fresh state, using benign invented inputs.

1. click `#names button:first-child` → `#counts` text `1 present · 0 absent`.
2. click `#names button:first-child` → `#counts` text `0 present · 1 absent`.
3. click `#names button:first-child` → `#summary` text `0/5 MARKED`.
4. click `#reset` → `#summary` text `0/5 MARKED`.

Five fixed fictional names each cycle Unmarked→Present→Absent→Unmarked. Counts present/absent, summary number marked; Reset clears marks. Explicit local JSON export handler exists, fixture does not activate. Held source-only due fixed named runtime. No actual school/attendance record, tracking or communication.

No real school records, people, booking, communication or external actions. [Testing](TESTING.md)
