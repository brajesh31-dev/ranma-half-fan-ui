# Schedule Overlap

![Original fan-inspired decorative folio illustration](assets/schedule-overlap.webp)

Check a fictional appointment range against existing activities and display genuine overlap intervals.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Three fixed fictional same-day intervals. Native start/end converted to integer minutes, require nonempty finite and end>start. Strict overlap computed when intersection has positive length, touching endpoints not conflict. Shows local labels and overlap intervals, native values only. Invalid clears schedule cards, sets result error but leaves previous summary. No real calendar, bookings, meeting availability or actual time planning.

## Worked interaction

Default one toy slot intersection with Study and Tea room:2 CONFLICTS. Set start10:00 then end10:15, touching endpoints gives0. Set end09:00, invalid clears rows; summary previous0 remains. Reset restores sample2. No real scheduling.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](schedule-overlap.js), [stylesheet](schedule-overlap.css) and its source illustration path. This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ranma-schedule-overlap@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ranma-half-fan-ui/releases/download/schedule-overlap-v0.1.0/brajesh31-dev-ranma-schedule-overlap-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
