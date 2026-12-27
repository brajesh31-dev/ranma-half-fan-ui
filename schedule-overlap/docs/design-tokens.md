# Schedule Overlap: visual system and customization

[Stylesheet](../schedule-overlap.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Card list with data-overlap accent, actual period text and separate intersection readout. Preserve text not only highlight and field labels. No calendar or event service.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three fixed fictional same-day intervals. Native start/end converted to integer minutes, require nonempty finite and end>start. Strict overlap computed when intersection has positive length, touching endpoints not conflict. Shows local labels and overlap intervals, native values only. Invalid clears schedule cards, sets result error but leaves previous summary. No real calendar, bookings, meeting availability or actual time planning.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
