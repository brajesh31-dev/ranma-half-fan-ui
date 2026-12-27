# Paper Noughts

![Original fan-inspired decorative folio illustration](assets/paper-noughts.webp)

Play two-player local tic-tac-toe on a paper board with winning-line detection, draw recognition and undo.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Nine empty cells and move-index history. X begins and O alternates by parity. Win checks eight fixed rows/columns/diagonals, returns first matching line. Occupied or any cell after win native disabled; draw possible all nine turns without win. Undo clears latest index and updates turn/win; Reset empties board/history. Simple local paper game, no wagering, real player records or service.

## Worked interaction

From blank click cells1,4,2,5,3 sequentially. X wins at fifth turn; all cells disabled. Undo restores four turns with X to move and nonwinning empties available. Restart returns0 TURNS.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](paper-noughts.js), [stylesheet](paper-noughts.css) and its source illustration path. This is a fictional independent household stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ranma-paper-noughts@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ranma-half-fan-ui/releases/download/paper-noughts-v0.1.0/brajesh31-dev-ranma-paper-noughts-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
