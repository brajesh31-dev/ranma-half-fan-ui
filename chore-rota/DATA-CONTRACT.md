# Data contract: Chore Rota

Three fixed fictional participants and tasks, shift rotates task associations modulo three; completion Set tracks task name, not participant. Undo restores previous shift only; completion persists across rotate/undo. Clear completion resets done Set, not shift/history. Held named franchise runtime; no actual household allocation or people records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rota` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State belongs to ephemeral closure/input/DOM. No actual contacts, real records, storage, payment or external service. Common helper definition does not imply wired export; only explicit local Download can produce a file. Reload resets. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
