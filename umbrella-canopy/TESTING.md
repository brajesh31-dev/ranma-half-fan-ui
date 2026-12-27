# Testing Umbrella Canopy

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test umbrella-canopy/tests/contract.test.cjs
TEST_ONLY=umbrella-canopy node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#n` with `10` → `#summary` text `10 PANELS`.
2. fill `#a` with `#123456` → `#summary` text `10 PANELS`.
3. fill `#n` with `4` → `#summary` text `4 PANELS`.

Native count/color labels, text panel count independent decorative color.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
