# Tile Mosaic: actual DOM state and data contract

[Implementation](../tile-mosaic.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#color` | select; no declared attributes | read palette index on tile activation |
| `#sym` | input; type=checkbox; checked=None | read rotational symmetry on click |
| `#undo` | button; no declared attributes | click: previous array |
| `#reset` | button; no declared attributes | click: snapshot then clear |

- `#color`: Red (`1`), Indigo (`2`), Erase (`0`)

## Declared outputs

- `#summary` (span)
- `#tiles` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private 4×4 palette index board starts blank. Clicking assigns selected value (Red1, Indigo2, Erase0), saves full snapshot; symmetry checkbox writes rotational partner index15−i, a 180-degree local board rotation. Mirror is future-only. Summary nonzero painted count. Undo restores prior array; Clear snapshots then blanks so undoable. No physical tile production.

## Edge behavior

Changing symmetry does not retroactively transform existing cells. Each click (including same color) records history; Clear empty also creates history. Undo restores array only, not selected color/sym flag. Native disabled guards empty Undo. Decorative local board, no export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
