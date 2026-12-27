# Laundry Sort: actual DOM state and data contract

[Implementation](../laundry-sort.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#tag` | select; no declared attributes | read fixed toy tag on Place |
| `#basket` | select; no declared attributes | read selected toy category |
| `#sort` | button; no declared attributes | click: assign or replace key |
| `#reset` | button; no declared attributes | click: empty object |

- `#tag`: Red scarf (`Red scarf`), Blue cloth (`Blue cloth`), Ivory towel (`Ivory towel`), Red sash (`Red sash`)
- `#basket`: Red (`Red`), Blue (`Blue`), Ivory (`Ivory`)

## Declared outputs

- `#summary` (span)
- `#baskets` (div)
- `#progress` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed fictional paper tags and three category baskets. Place assigns selected tag to native basket; repeated assignment replaces existing key. Draw three categories plus Unsorted. Summary number of assigned keys, progress number with category matching first word in fixed label. Reset clears assignments. Pure classification model, not actual cleaning, washing methods, chemical or material guidance.

## Edge behavior

Selection changes alone do not move tag; assigning again moves to new basket, not duplicate. No per-item unassign control, reset clears all. Correct model based on exact first word, not fiber, staining, dye, quality or cleaning advice. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
