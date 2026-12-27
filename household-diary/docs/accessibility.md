# Household Diary: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Persistent fields and Add/Save edit button; generated Edit/Remove buttons named stable IDs. Rebuild replaces them with no explicit focus restoration. Undo disabled if removal history empty. Error on blank input may remain after valid edits/removal; count and rows authoritative.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Title/body trim and both required. Add fields remain after save. Remove editing entry clears mode, fields remain. Undo restores removed object at end without changing edit selection, ID not reused. Existing optional JSON export contains local entered text, no actual output created; keep only neutral examples.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
