# Integrating Fabric Repeat

Verified GitHub strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ranma-fabric-repeat@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](fabric-repeat.css) and deferred [classic script](fabric-repeat.js) once after required markup exists. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shape` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=range, min=2, max=8 |
| `#angle` | `HTMLInputElement` | type=range, min=0, max=90 |
| `#save` | `HTMLButtonElement` |  |

Three fixed rows × selected columns 2–8, shape Diamond/Circle/Stripe and rotation update motif SVG nodes. Count is 3n independent of angle/shape, spacing derived from columns only. Explicit local fabric.svg handler reads current outerHTML; no actual download in new tests, no physical/textile specifications.

Host persistence/external functions are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
