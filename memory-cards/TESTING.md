# Testing Memory Cards

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test memory-cards/tests/contract.test.cjs
TEST_ONLY=memory-cards node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. named `Card 1` → `#result` text `0/4 pairs · 0 attempts`.
2. named `Card 4` → `#result` text `1/4 pairs · 1 attempts`.
3. named `Card 2` → `#result` text `1/4 pairs · 1 attempts`.
4. named `Card 3` → `#result` text `1/4 pairs · 2 attempts`.
5. click `#hide` → `#result` text `1/4 pairs · 2 attempts`.
6. click `#reset` → `#result` text `0/4 pairs · 0 attempts`.

Generated buttons name position and revealed word, disable open/matched/mismatch; redraw may lose focus, Tab to Hide/Restart.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
