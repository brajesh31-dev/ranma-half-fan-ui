# Paper Noughts: native DOM API

[Source](index.html) · [Runtime](paper-noughts.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: clear most recent occupied cell |
| `#reset` | button; no declared attributes | click: empty board/history |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#board` (div)
- `#result` (p)
- `#status` (p) role=status

Nine empty cells and move-index history. X begins and O alternates by parity. Win checks eight fixed rows/columns/diagonals, returns first matching line. Occupied or any cell after win native disabled; draw possible all nine turns without win. Undo clears latest index and updates turn/win; Reset empties board/history. Simple local paper game, no wagering, real player records or service.

Raw click handler relies on native disabled for occupied/won states; do not bypass. Winning line choice uses first array match; Undo after win can reopen game. Reset no history. Turn count is accepted moves not all clicks. No download.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
