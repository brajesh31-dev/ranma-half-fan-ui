# Tabletop Score: actual DOM state and data contract

[Implementation](../tabletop-score.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#ranma` | button; no declared attributes | click: first legacy source score button |
| `#akane` | button; no declared attributes | click: second legacy source score button |
| `#undo` | button; no declared attributes | click: remove latest local point |
| `#reset` | button; no declared attributes | click: empty score history |

No native select options.

## Declared outputs

- `#summary` (span)
- `#a` (strong)
- `#b` (strong)
- `#winner` (p)
- `#history` (ol)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private history of point entries for two fixed named franchise labels embedded in original runtime. Each native score button adds one to respective label; counts computed from history, first score exactly7 determines winner and disables both scoring controls. Undo pops latest point, can reopen game. Reset empties history. Summary total POINTS. This held source-gallery-only; no wagering, real competitors, betting or scoring service.

## Edge behavior

Winner equality exactly7, not win-by-two; normal UI disabled after winner, raw point callbacks rely on disabled flags. Undo can restore prior state and clears win if below7. No independent match record, randomization or payment. Held named runtime; no actual ticket or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
