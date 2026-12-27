# Testing Fabric Repeat

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test fabric-repeat/tests/contract.test.cjs
TEST_ONLY=fabric-repeat node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#count` with `6` → `#summary` text `18 MOTIFS`.
2. select `#shape` with `Circle` → `#summary` text `18 MOTIFS`.
3. fill `#angle` with `45` → `#summary` text `18 MOTIFS`.
4. fill `#count` with `2` → `#summary` text `6 MOTIFS`.

Native ranges/select, text motif count supplement decorative graphics. Export explicit, not actual manufacture.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
