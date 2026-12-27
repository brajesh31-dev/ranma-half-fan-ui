# Paper Noughts: visual system and customization

[Stylesheet](../paper-noughts.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three-column square tiles, large symbols, data-win red highlight. Preserve text result and actual disabled semantics independent of color. Local symbolic puzzle only.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Nine empty cells and move-index history. X begins and O alternates by parity. Win checks eight fixed rows/columns/diagonals, returns first matching line. Occupied or any cell after win native disabled; draw possible all nine turns without win. Undo clears latest index and updates turn/win; Reset empties board/history. Simple local paper game, no wagering, real player records or service.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
