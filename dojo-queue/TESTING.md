# Testing Dojo Queue

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test dojo-queue/tests/contract.test.cjs
TEST_ONLY=dojo-queue node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#name` with `Sample visitor` → `#summary` text `2 WAITING`.
2. click `#join` → `#summary` text `3 WAITING`.
3. click `#call` → `#summary` text `2 WAITING`.
4. click `#undo` → `#summary` text `3 WAITING`.

Native name, Join/Call/Undo; track count and order without repeating source names. Newly entered sample name is neutral.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
