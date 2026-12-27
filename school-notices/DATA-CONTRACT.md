# Data contract: School Notices

One initial local fictional notice. Post trimmed nonempty text with category, duplicate allowed, monotonic ID. Pin toggles state, sort pinned first then ID among filtered rows. Remove stores exact record, Undo restores latest removed only, including pin/category, not undo post/pin. Summary visible filtered count. No actual publication/communication/school records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#notices` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State belongs to ephemeral closure/input/DOM. No actual contacts, real records, storage, payment or external service. Common helper definition does not imply wired export; only explicit local Download can produce a file. Reload resets. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
