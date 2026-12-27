# Tile Mosaic: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Generated native buttons have Tile N plus color accessible label and data-color; no inner text. Each draw replaces buttons without explicit focus recovery. Native select, symmetry checkbox, Undo/Clear persist. Count and label independent of visual fill.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Changing symmetry does not retroactively transform existing cells. Each click (including same color) records history; Clear empty also creates history. Undo restores array only, not selected color/sym flag. Native disabled guards empty Undo. Decorative local board, no export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
