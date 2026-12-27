# Use Tatami Allocation

Open [the source demo](index.html) from fresh state, using benign invented inputs.

1. click `#move` → `#summary` text `3/4 ALLOCATED`.
2. select `#tag` with `Green` → `#summary` text `3/4 ALLOCATED`.
3. click `#move` → `#summary` text `4/4 ALLOCATED`.
4. select `#tag` with `Gold` → `#summary` text `4/4 ALLOCATED`.
5. click `#move` → `#status` text `Room is full.`.
6. click `#undo` → `#summary` text `3/4 ALLOCATED`.

Four decorative paper tags and two room choices cap two each; one tag initially Unassigned (not selectable as destination). Moving same tag to current room no-op, full destination rejected without snapshot. Accepted move replaces tag location and snapshots map; Undo restores. No actual rooms, people, martial arts or capacity planning.

No real school records, people, booking, communication or external actions. [Testing](TESTING.md)
