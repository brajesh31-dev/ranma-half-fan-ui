# Integrating School Notices

Verified GitHub strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ranma-school-notices@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](school-notices.css) and deferred [classic script](school-notices.js) once after required markup exists. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#text` | `HTMLInputElement` | maxlength=65 |
| `#category` | `HTMLSelectElement` |  |
| `#post` | `HTMLButtonElement` |  |
| `#filter` | `HTMLSelectElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#notices` | `HTMLDivElement` |  |

One initial local fictional notice. Post trimmed nonempty text with category, duplicate allowed, monotonic ID. Pin toggles state, sort pinned first then ID among filtered rows. Remove stores exact record, Undo restores latest removed only, including pin/category, not undo post/pin. Summary visible filtered count. No actual publication/communication/school records.

Host persistence/external functions are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
