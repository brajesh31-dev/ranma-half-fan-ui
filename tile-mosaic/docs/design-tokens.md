# Tile Mosaic: visual system and customization

[Stylesheet](../tile-mosaic.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column square buttons with red/indigo data-color styles and cream base, visible count and named controls. Preserve focus and state names; no literal physical tiles or craft production.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private 4×4 palette index board starts blank. Clicking assigns selected value (Red1, Indigo2, Erase0), saves full snapshot; symmetry checkbox writes rotational partner index15−i, a 180-degree local board rotation. Mirror is future-only. Summary nonzero painted count. Undo restores prior array; Clear snapshots then blanks so undoable. No physical tile production.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
