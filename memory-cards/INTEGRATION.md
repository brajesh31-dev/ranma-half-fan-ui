# Integrating Memory Cards

Verified GitHub strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ranma-memory-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](memory-cards.css) and deferred [classic script](memory-cards.js) once after required markup exists. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#hide` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Eight fixed symbol-word cards, second distinct reveal counts attempt. Matched pair visible disabled; mismatch locks all until Hide. Single reveal cannot be hidden; Restart resets attempts/open/matched while keeping fixed deck. Benign local puzzle.

Host persistence/external functions are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
