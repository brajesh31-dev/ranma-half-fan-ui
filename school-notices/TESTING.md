# Testing School Notices

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test school-notices/tests/contract.test.cjs
TEST_ONLY=school-notices node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. click `#post` → `#summary` text `2 NOTICES`.
2. select `#filter` with `Club` → `#summary` text `1 NOTICES`.
3. named `Pin 2` → `#summary` text `1 NOTICES`.
4. named `Remove 2` → `#summary` text `0 NOTICES`.
5. click `#undo` → `#summary` text `1 NOTICES`.

Generated Pin/Remove buttons name ID and pin aria-pressed, filter label; redraw may lose focus. Use count appropriate to current filter.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
