# Integrating Tatami Allocation

Verified GitHub strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ranma-tatami-allocation@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](tatami-allocation.css) and deferred [classic script](tatami-allocation.js) once after required markup exists. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tag` | `HTMLSelectElement` |  |
| `#room` | `HTMLSelectElement` |  |
| `#move` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Four decorative paper tags and two room choices cap two each; one tag initially Unassigned (not selectable as destination). Moving same tag to current room no-op, full destination rejected without snapshot. Accepted move replaces tag location and snapshots map; Undo restores. No actual rooms, people, martial arts or capacity planning.

Host persistence/external functions are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
