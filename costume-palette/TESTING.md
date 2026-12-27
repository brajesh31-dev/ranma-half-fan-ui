# Testing Costume Palette

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test costume-palette/tests/contract.test.cjs
TEST_ONLY=costume-palette node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#cloth` with `#123456` → `#colors` text `#123456 / #E6C39A`.
2. click `#swap` → `#colors` text `#E6C39A / #123456`.
3. fill `#edge` with `#e6c39a` → `#colors` text `#E6C39A / #E6C39A`.

Labelled color inputs and independent textual hex pair, Swap native button; color differences not sole cue.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
