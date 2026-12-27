# Data contract: Tea Room Layout

Six decorative slots initially two cups and one paper card. Click writes chosen token (cup/card/empty), overwrites existing without adding count. Rotate shifts last to first, preserving counts. Clear empties all. No actual food/drink serving, order or reservation.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tray` | `HTMLDivElement` |  |
| `#contents` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State belongs to ephemeral closure/input/DOM. No actual contacts, real records, storage, payment or external service. Common helper definition does not imply wired export; only explicit local Download can produce a file. Reload resets. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
