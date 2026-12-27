# Laundry Sort

![Original fan-inspired decorative folio illustration](assets/laundry-sort.webp)

Sort fictional fabric tags into matching baskets, report correct placements, and restore the sample.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Four fixed fictional paper tags and three category baskets. Place assigns selected tag to native basket; repeated assignment replaces existing key. Draw three categories plus Unsorted. Summary number of assigned keys, progress number with category matching first word in fixed label. Reset clears assignments. Pure classification model, not actual cleaning, washing methods, chemical or material guidance.

## Worked interaction

Place default Red scarf in Red →1/4 SORTED,1/4 correctly matched. Choose Blue basket and Place same tag →1/4 sorted but0 correct. Restore Red →1 correct. Reset →0 assigned and correct. No actual household cleaning.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](laundry-sort.js), [stylesheet](laundry-sort.css) and its source illustration path. This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ranma-laundry-sort@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ranma-half-fan-ui/releases/download/laundry-sort-v0.1.0/brajesh31-dev-ranma-laundry-sort-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
