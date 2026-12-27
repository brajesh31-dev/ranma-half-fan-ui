# Testing Attendance Stamps

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test attendance-stamps/tests/contract.test.cjs
TEST_ONLY=attendance-stamps node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. click `#names button:first-child` → `#counts` text `1 present · 0 absent`.
2. click `#names button:first-child` → `#counts` text `0 present · 1 absent`.
3. click `#names button:first-child` → `#summary` text `0/5 MARKED`.
4. click `#reset` → `#summary` text `0/5 MARKED`.

Generated buttons label visible state; recreation may lose focus, text counts separate. Use neutral positional selectors for source verification.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
