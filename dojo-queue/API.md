# Dojo Queue: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

Two fixed fictional named queue entries; Join trims nonempty text and appends, duplicates allowed. Call shifts front into completion history; Undo prepends most recent called, not undo Join. Empty Call/Undo disabled appropriately; no reset except reload. Held runtime named franchise values; no actual people, waiting service or combat instruction.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=25 |
| `#join` | `HTMLButtonElement` |  |
| `#call` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#line` | `HTMLOListElement` |  |
| `#next` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](dojo-queue.js)
