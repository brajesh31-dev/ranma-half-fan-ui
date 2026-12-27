# Tea Room Layout: native DOM contract

Existing selectors, native handlers and observed outputs form the source interface, not a runtime class or SDK.

Six decorative slots initially two cups and one paper card. Click writes chosen token (cup/card/empty), overwrites existing without adding count. Rotate shifts last to first, preserving counts. Clear empties all. No actual food/drink serving, order or reservation.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#token` | `HTMLSelectElement` |  |
| `#tray` | `HTMLDivElement` |  |
| `#rotate` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tray` | `HTMLDivElement` |  |
| `#contents` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children; re-query generated elements. Assigning a value alone does not dispatch the wired event. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](tea-room-layout.js)
