# Use School Notices

Open [the source demo](index.html) from fresh state, using benign invented inputs.

1. click `#post` → `#summary` text `2 NOTICES`.
2. select `#filter` with `Club` → `#summary` text `1 NOTICES`.
3. named `Pin 2` → `#summary` text `1 NOTICES`.
4. named `Remove 2` → `#summary` text `0 NOTICES`.
5. click `#undo` → `#summary` text `1 NOTICES`.

One initial local fictional notice. Post trimmed nonempty text with category, duplicate allowed, monotonic ID. Pin toggles state, sort pinned first then ID among filtered rows. Remove stores exact record, Undo restores latest removed only, including pin/category, not undo post/pin. Summary visible filtered count. No actual publication/communication/school records.

No real school records, people, booking, communication or external actions. [Testing](TESTING.md)
