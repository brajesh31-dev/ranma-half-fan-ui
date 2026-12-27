# Testing Dialogue Editor

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test dialogue-editor/tests/contract.test.cjs
TEST_ONLY=dialogue-editor node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#a` with `Sample question` → `#summary` text `41 CHARACTERS`.
2. fill `#b` with `Sample reply` → `#summary` text `27 CHARACTERS`.
3. click `#swap` → `#summary` text `27 CHARACTERS`.
4. select `#shape` with `square` → `#summary` text `27 CHARACTERS`.

Textarea labels and preview; shape not communication status. Avoid copying fixed names to new source docs; use input and summary for verification.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
