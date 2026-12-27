# Household Diary: visual system and customization

[Stylesheet](../household-diary.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Existing paper-lined cards, pre-wrapped body, labeled Edit/Remove controls and mode text. Preserve row text, focus and actual count. No private household data or communication.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private entries start empty, stable increasing ID and trimmed title/body. Edit loads values and mode Save edit; valid edit changes same object and mode Add. Add appends new ID; Remove pushes object history and clears edit mode if removing edited entry. Undo re-adds last removed object at end, not original position, and does not undo additions/edits. Existing export local array in insertion/current restoration order. No actual personal diary or sharing.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
