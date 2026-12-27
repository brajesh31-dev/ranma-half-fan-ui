# Use Chore Rota

Open [the source demo](index.html) from fresh state, using benign invented inputs.

1. press `#rota .card:first-child input` with `Space` → `#summary` text `1/3 COMPLETE`.
2. click `#rotate` → `#summary` text `1/3 COMPLETE`.
3. click `#undo` → `#summary` text `1/3 COMPLETE`.
4. click `#clear` → `#summary` text `0/3 COMPLETE`.

Three fixed fictional participants and tasks, shift rotates task associations modulo three; completion Set tracks task name, not participant. Undo restores previous shift only; completion persists across rotate/undo. Clear completion resets done Set, not shift/history. Held named franchise runtime; no actual household allocation or people records.

No real school records, people, booking, communication or external actions. [Testing](TESTING.md)
