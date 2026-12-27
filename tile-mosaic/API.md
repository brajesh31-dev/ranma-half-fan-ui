# Tile Mosaic: native DOM API

[Source](index.html) · [Runtime](tile-mosaic.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#color` | select; no declared attributes | read palette index on tile activation |
| `#sym` | input; type=checkbox; checked=None | read rotational symmetry on click |
| `#undo` | button; no declared attributes | click: previous array |
| `#reset` | button; no declared attributes | click: snapshot then clear |

- `#color`: Red (`1`), Indigo (`2`), Erase (`0`)

Declared output nodes:

- `#summary` (span)
- `#tiles` (div)
- `#status` (p) role=status

Private 4×4 palette index board starts blank. Clicking assigns selected value (Red1, Indigo2, Erase0), saves full snapshot; symmetry checkbox writes rotational partner index15−i, a 180-degree local board rotation. Mirror is future-only. Summary nonzero painted count. Undo restores prior array; Clear snapshots then blanks so undoable. No physical tile production.

Changing symmetry does not retroactively transform existing cells. Each click (including same color) records history; Clear empty also creates history. Undo restores array only, not selected color/sym flag. Native disabled guards empty Undo. Decorative local board, no export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
