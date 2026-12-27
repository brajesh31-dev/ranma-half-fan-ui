# Testing Dojo Timetable

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test dojo-timetable/tests/contract.test.cjs
TEST_ONLY=dojo-timetable node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. click `#reserve` → `#summary` text `2/5 RESERVED`.
2. click `#reserve` → `#status` text `Hour already reserved.`.
3. named `Release 08:00` → `#summary` text `1/5 RESERVED`.
4. click `#clear` → `#summary` text `0/5 RESERVED`.

Native hour/session labels; generated Release buttons named hour, disabled open. Redraw can lose focus. Count is model reservations only.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
