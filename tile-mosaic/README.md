# Tile Mosaic

![Original fan-inspired decorative folio illustration](assets/tile-mosaic.webp)

Paint a 4×4 decorative mosaic in a selected color with rotational symmetry; undo a complete operation.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private 4×4 palette index board starts blank. Clicking assigns selected value (Red1, Indigo2, Erase0), saves full snapshot; symmetry checkbox writes rotational partner index15−i, a 180-degree local board rotation. Mirror is future-only. Summary nonzero painted count. Undo restores prior array; Clear snapshots then blanks so undoable. No physical tile production.

## Worked interaction

With default Red and symmetry enabled click first tile:2 PAINTED including opposite corner. Uncheck symmetry, paint second tile:3. Erase first:2. Undo restores3. Clear0, Undo3. No physical mosaic procedure.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](tile-mosaic.js), [stylesheet](tile-mosaic.css) and its source illustration path. This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ranma-tile-mosaic@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ranma-half-fan-ui/releases/download/tile-mosaic-v0.1.0/brajesh31-dev-ranma-tile-mosaic-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
