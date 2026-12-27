# Integrating Costume Palette

Verified GitHub strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ranma-costume-palette@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](costume-palette.css) and deferred [classic script](costume-palette.js) once after required markup exists. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#cloth` | `HTMLInputElement` | type=color |
| `#edge` | `HTMLInputElement` | type=color |
| `#swap` | `HTMLButtonElement` |  |
| `#export` | `HTMLButtonElement` |  |

Two native colors set garment and trim SVG fill, displayed uppercase hex pair. Swap exchanges current colors; same colors allowed. Explicit download costume.svg handler exports current authored generic SVG markup; no actual file generated here, no tailoring or official costume copy.

Host persistence/external functions are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
