# Bookshelf Index: visual system and customization

[Stylesheet](../bookshelf-index.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Static card stack with decorative book-spine border, actual titles/page labels and explicit button text. Preserve visible filter and state cues. No actual book content or records.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed fictional book labels/page counts. Set holds checked-out titles. Query lowercase literal substring of title, available-only hides checked-out, sort copy title localeCompare or ascending numeric pages. Check out/Return toggles label in Set. Clear filters resets query/sort/available only, not checkout Set. No actual library, books, loan, account or borrowing service.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
