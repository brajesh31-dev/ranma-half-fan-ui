# Tabletop Score: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Persistent native score buttons and Undo/Restart, static score values and rebuilt history list. Win condition disables both; Undo enabled if history nonempty. Text game-open/winner state separate from total. Named source presets are existing source-only identifiers; no new package offered.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Winner equality exactly7, not win-by-two; normal UI disabled after winner, raw point callbacks rely on disabled flags. Undo can restore prior state and clears win if below7. No independent match record, randomization or payment. Held named runtime; no actual ticket or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
