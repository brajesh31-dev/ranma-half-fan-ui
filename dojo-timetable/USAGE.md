# Use Dojo Timetable

Open [the source demo](index.html) from fresh state, using benign invented inputs.

1. click `#reserve` → `#summary` text `2/5 RESERVED`.
2. click `#reserve` → `#status` text `Hour already reserved.`.
3. named `Release 08:00` → `#summary` text `1/5 RESERVED`.
4. click `#clear` → `#summary` text `0/5 RESERVED`.

Five fixed invented hours; 09:00 initially occupied. Reserve selected hour requires trimmed nonempty session and rejects already occupied hour, no overwrite. Release deletes selected occupied key; Clear removes all including initial sample. Status may remain stale after release/clear. No actual facility, reservation, combat training or scheduling.

No real school records, people, booking, communication or external actions. [Testing](TESTING.md)
