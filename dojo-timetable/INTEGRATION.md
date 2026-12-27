# Integrating Dojo Timetable

Verified GitHub strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ranma-dojo-timetable@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](dojo-timetable.css) and deferred [classic script](dojo-timetable.js) once after required markup exists. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hour` | `HTMLSelectElement` |  |
| `#session` | `HTMLInputElement` | maxlength=30 |
| `#reserve` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |
| `#schedule` | `HTMLDivElement` |  |

Five fixed invented hours; 09:00 initially occupied. Reserve selected hour requires trimmed nonempty session and rejects already occupied hour, no overwrite. Release deletes selected occupied key; Clear removes all including initial sample. Status may remain stale after release/clear. No actual facility, reservation, combat training or scheduling.

Host persistence/external functions are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
