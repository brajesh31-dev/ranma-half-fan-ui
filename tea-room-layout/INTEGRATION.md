# Integrating Tea Room Layout

Verified GitHub strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ranma-tea-room-layout@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](tea-room-layout.css) and deferred [classic script](tea-room-layout.js) once after required markup exists. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#token` | `HTMLSelectElement` |  |
| `#tray` | `HTMLDivElement` |  |
| `#rotate` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Six decorative slots initially two cups and one paper card. Click writes chosen token (cup/card/empty), overwrites existing without adding count. Rotate shifts last to first, preserving counts. Clear empties all. No actual food/drink serving, order or reservation.

Host persistence/external functions are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
