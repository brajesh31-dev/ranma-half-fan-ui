# School Notices: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

One initial local fictional notice. Post trimmed nonempty text with category, duplicate allowed, monotonic ID. Pin toggles state, sort pinned first then ID among filtered rows. Remove stores exact record, Undo restores latest removed only, including pin/category, not undo post/pin. Summary visible filtered count. No actual publication/communication/school records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#text` | `HTMLInputElement` | maxlength=65 |
| `#category` | `HTMLSelectElement` |  |
| `#post` | `HTMLButtonElement` |  |
| `#filter` | `HTMLSelectElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#notices` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#notices` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](school-notices.js)
