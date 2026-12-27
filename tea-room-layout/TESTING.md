# Testing Tea Room Layout

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test tea-room-layout/tests/contract.test.cjs
TEST_ONLY=tea-room-layout node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. click `#rotate` → `#summary` text `3/6 FILLED`.
2. select `#token` with `` → `#summary` text `3/6 FILLED`.
3. named `Slot 2 cup` → `#summary` text `2/6 FILLED`.
4. click `#clear` → `#summary` text `0/6 FILLED`.

Generated buttons name slot/type, text contents/count distinct; redraw lacks explicit focus restore.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
