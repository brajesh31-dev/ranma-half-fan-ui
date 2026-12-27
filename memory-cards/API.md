# Memory Cards: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

Eight fixed symbol-word cards, second distinct reveal counts attempt. Matched pair visible disabled; mismatch locks all until Hide. Single reveal cannot be hidden; Restart resets attempts/open/matched while keeping fixed deck. Benign local puzzle.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#hide` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](memory-cards.js)
