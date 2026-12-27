# Testing Tatami Allocation

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test tatami-allocation/tests/contract.test.cjs
TEST_ONLY=tatami-allocation node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. click `#move` → `#summary` text `3/4 ALLOCATED`.
2. select `#tag` with `Green` → `#summary` text `3/4 ALLOCATED`.
3. click `#move` → `#summary` text `4/4 ALLOCATED`.
4. select `#tag` with `Gold` → `#summary` text `4/4 ALLOCATED`.
5. click `#move` → `#status` text `Room is full.`.
6. click `#undo` → `#summary` text `3/4 ALLOCATED`.

Native tag/room selects and named room cards; summary allocated count not total tags. Undo disabled without history; status may remain stale.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
