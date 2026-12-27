# Household Diary: native DOM API

[Source](index.html) · [Runtime](household-diary.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#title` | input; maxlength=40; value=A quiet afternoon | read trimmed neutral heading |
| `#body` | textarea; rows=3; maxlength=300 | read trimmed neutral text |
| `#save` | button; no declared attributes | click: create or update currently editing ID |
| `#undo` | button; no declared attributes | click: restore latest removed record |
| `#export` | button; no declared attributes | click: existing local JSON request |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#entries` (div)
- `#status` (p) role=status

Private entries start empty, stable increasing ID and trimmed title/body. Edit loads values and mode Save edit; valid edit changes same object and mode Add. Add appends new ID; Remove pushes object history and clears edit mode if removing edited entry. Undo re-adds last removed object at end, not original position, and does not undo additions/edits. Existing export local array in insertion/current restoration order. No actual personal diary or sharing.

Title/body trim and both required. Add fields remain after save. Remove editing entry clears mode, fields remain. Undo restores removed object at end without changing edit selection, ID not reused. Existing optional JSON export contains local entered text, no actual output created; keep only neutral examples.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
