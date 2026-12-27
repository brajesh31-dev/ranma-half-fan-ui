# Tabletop Score

![Original fan-inspired decorative folio illustration](assets/tabletop-score.webp)

Keep reversible score for a fictional tabletop game, with a seven-point win condition and an actual event log.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private history of point entries for two fixed named franchise labels embedded in original runtime. Each native score button adds one to respective label; counts computed from history, first score exactly7 determines winner and disables both scoring controls. Undo pops latest point, can reopen game. Reset empties history. Summary total POINTS. This held source-gallery-only; no wagering, real competitors, betting or scoring service.

## Worked interaction

Use first existing scoring control once: first score1,total1. Use other once:1 each, total2. Undo removes latest second point. Reset returns both0. Fixture uses neutral positional outcome, no new dialogue or named output assertion. No actual stakes or external records.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](tabletop-score.js), [stylesheet](tabletop-score.css) and its source illustration path. This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ranma-tabletop-score@0.1.0`. This component is held from the strict code-only v0.1.0 candidate because original JS contains named franchise characters. Existing illustrated source remains unchanged; no new package is offered. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; no publication asserted.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.
