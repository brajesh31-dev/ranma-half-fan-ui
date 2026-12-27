# Data contract: Tatami Allocation

Four decorative paper tags and two room choices cap two each; one tag initially Unassigned (not selectable as destination). Moving same tag to current room no-op, full destination rejected without snapshot. Accepted move replaces tag location and snapshots map; Undo restores. No actual rooms, people, martial arts or capacity planning.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rooms` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State belongs to ephemeral closure/input/DOM. No actual contacts, real records, storage, payment or external service. Common helper definition does not imply wired export; only explicit local Download can produce a file. Reload resets. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
