# Data contract: Attendance Stamps

Five fixed fictional names each cycle Unmarked→Present→Absent→Unmarked. Counts present/absent, summary number marked; Reset clears marks. Explicit local JSON export handler exists, fixture does not activate. Held source-only due fixed named runtime. No actual school/attendance record, tracking or communication.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#names` | `HTMLDivElement` |  |
| `#counts` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State belongs to ephemeral closure/input/DOM. No actual contacts, real records, storage, payment or external service. Common helper definition does not imply wired export; only explicit local Download can produce a file. Reload resets. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
