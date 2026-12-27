# Paper Noughts: actual DOM state and data contract

[Implementation](../paper-noughts.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: clear most recent occupied cell |
| `#reset` | button; no declared attributes | click: empty board/history |

No native select options.

## Declared outputs

- `#summary` (span)
- `#board` (div)
- `#result` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Nine empty cells and move-index history. X begins and O alternates by parity. Win checks eight fixed rows/columns/diagonals, returns first matching line. Occupied or any cell after win native disabled; draw possible all nine turns without win. Undo clears latest index and updates turn/win; Reset empties board/history. Simple local paper game, no wagering, real player records or service.

## Edge behavior

Raw click handler relies on native disabled for occupied/won states; do not bypass. Winning line choice uses first array match; Undo after win can reopen game. Reset no history. Turn count is accepted moves not all clicks. No download.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
