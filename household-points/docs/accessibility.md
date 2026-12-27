# Household Points: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled selects/number, Allocate/Undo; static cards rebuilt while controls persist. Validation status can stay after Undo/success because draw does not clear it. Read actual balance/count. Undo native disabled empty.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Blank number becomes0 invalid; no fractional or above remaining allowed. Category read on Add, selection no allocation. Rejected edits do not push history. Undo restores snapshot not native inputs, no reset except reload. Fictional arithmetic only, no purchase, money or transfer.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
