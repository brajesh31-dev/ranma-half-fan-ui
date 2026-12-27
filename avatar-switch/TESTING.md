# Testing Avatar Switch

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test avatar-switch/tests/contract.test.cjs
TEST_ONLY=avatar-switch node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. select `#form` with `red` → `#caption` text `Red pigtail`.
2. select `#accessory` with `#274d82` → `#caption` text `Red pigtail`.
3. click `#undo` → `#caption` text `Red pigtail`.
4. click `#undo` → `#caption` text `Dark pigtail`.
5. click `#reset` → `#caption` text `Dark pigtail`.

Native selects and textual color caption; Undo disabled empty. Use change event/underlying option values.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
