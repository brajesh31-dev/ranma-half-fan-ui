# Schedule Overlap: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labelled time fields input, Reset button; browser-specific time editing. Output text result plus count and row highlight. Invalid branch leaves previous count stale; read result and field values first. Static row cards rebuilt, native inputs persist.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Same-day strict interval only, no overnight or timezone. Empty/reversed/equal boundaries invalid. Touching endpoints not intersection. Actual model labels fictional; no appointment creation, conflict notifications or safety planning. No export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
