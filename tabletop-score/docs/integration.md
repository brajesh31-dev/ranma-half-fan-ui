# Tabletop Score: standalone integration and software distribution

[Source](../index.html) · [DOM contract](data-contract.md) · [Package manifest](../package.json)

Serve collection on loopback HTTP and open `/tabletop-score/index.html`.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

```html
<iframe src="tabletop-score/index.html" title="Tabletop Score interactive panel"></iframe>
```

The illustrated source has sibling HTML, JS, CSS and raster assets. It is not a reusable module or custom element: its private IIFE queries the whole document. Use independent iframe documents for multiple instances, unique IDs, same-origin access for inspected fixture DOM only, and native events rather than global state writes. No cross-origin message bridge.

## Source-gallery-only boundary

Reserved historical name `@brajesh31-dev/ranma-tabletop-score` v0.1.0; existing illustrated source remains unchanged. Exact original runtime embeds franchise character labels, so this component is excluded from the strict new code-only candidate even if artwork is omitted. Do not redistribute source presets or assume an artwork-free archive resolves that boundary. The new selector declarations are source documentation only. No registry install or public npm submission offered.

## Host-specific constraints

Winner equality exactly7, not win-by-two; normal UI disabled after winner, raw point callbacks rely on disabled flags. Undo can restore prior state and clears win if below7. No independent match record, randomization or payment. Held named runtime; no actual ticket or export.

The [scenario](../tests/fixtures/scenario.json) describes the exact initial and post-action observations expected from a compatible isolated native host.
