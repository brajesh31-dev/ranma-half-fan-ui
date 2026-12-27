# Testing Chore Rota

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and errors. From root with existing browser setup:

```sh
node --test chore-rota/tests/contract.test.cjs
TEST_ONLY=chore-rota node tools/test-components.cjs
```

New static contract checks exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. press `#rota .card:first-child input` with `Space` → `#summary` text `1/3 COMPLETE`.
2. click `#rotate` → `#summary` text `1/3 COMPLETE`.
3. click `#undo` → `#summary` text `1/3 COMPLETE`.
4. click `#clear` → `#summary` text `0/3 COMPLETE`.

Native generated labelled checkboxes and Rotate/Undo/Clear. Redraw reconstructs checkbox controls; neutral positional fixture tracks counts and completion.

New fixture source-derived, hosted/browser verification pending. No download/audio/real-world actions executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
