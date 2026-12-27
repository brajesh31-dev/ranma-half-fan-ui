# Household Diary: actual DOM state and data contract

[Implementation](../household-diary.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#title` | input; maxlength=40; value=A quiet afternoon | read trimmed neutral heading |
| `#body` | textarea; rows=3; maxlength=300 | read trimmed neutral text |
| `#save` | button; no declared attributes | click: create or update currently editing ID |
| `#undo` | button; no declared attributes | click: restore latest removed record |
| `#export` | button; no declared attributes | click: existing local JSON request |

No native select options.

## Declared outputs

- `#summary` (span)
- `#entries` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private entries start empty, stable increasing ID and trimmed title/body. Edit loads values and mode Save edit; valid edit changes same object and mode Add. Add appends new ID; Remove pushes object history and clears edit mode if removing edited entry. Undo re-adds last removed object at end, not original position, and does not undo additions/edits. Existing export local array in insertion/current restoration order. No actual personal diary or sharing.

## Edge behavior

Title/body trim and both required. Add fields remain after save. Remove editing entry clears mode, fields remain. Undo restores removed object at end without changing edit selection, ID not reused. Existing optional JSON export contains local entered text, no actual output created; keep only neutral examples.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
