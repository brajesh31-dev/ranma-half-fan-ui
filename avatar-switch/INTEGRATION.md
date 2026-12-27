# Integrating Avatar Switch

Verified GitHub strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ranma-avatar-switch@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](avatar-switch.css) and deferred [classic script](avatar-switch.js) once after required markup exists. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#form` | `HTMLSelectElement` |  |
| `#accessory` | `HTMLSelectElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Two fictional fully clothed color states, native form values dark/red and accessory actual hex options. Change snapshots state even repeated dispatch, draw synchronizes both selects and color fills. Undo restores both state fields; reset defaults dark/gold and clears history. No real identity or transformation.

Host persistence/external functions are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
