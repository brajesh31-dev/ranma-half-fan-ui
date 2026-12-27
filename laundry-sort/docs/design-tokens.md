# Laundry Sort: visual system and customization

[Stylesheet](../laundry-sort.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four static cards, first three color border cues and text basket names. Text counts and labels independent of color, preserve row order. Decorative classification only.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed fictional paper tags and three category baskets. Place assigns selected tag to native basket; repeated assignment replaces existing key. Draw three categories plus Unsorted. Summary number of assigned keys, progress number with category matching first word in fixed label. Reset clears assignments. Pure classification model, not actual cleaning, washing methods, chemical or material guidance.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
