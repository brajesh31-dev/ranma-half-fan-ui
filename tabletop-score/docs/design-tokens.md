# Tabletop Score: visual system and customization

[Stylesheet](../tabletop-score.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Two score cards colored red/blue with large monospace values, textual history and winner. Keep numeric readouts and disabled state independent of color. No actual match, competition, money or content generation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private history of point entries for two fixed named franchise labels embedded in original runtime. Each native score button adds one to respective label; counts computed from history, first score exactly7 determines winner and disables both scoring controls. Undo pops latest point, can reopen game. Reset empties history. Summary total POINTS. This held source-gallery-only; no wagering, real competitors, betting or scoring service.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
