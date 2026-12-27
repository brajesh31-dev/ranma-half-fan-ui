# Dojo Timetable

![Existing authorized source illustration](assets/dojo-timetable.webp)

Reserve fictional dojo room sessions in a day timetable, rejecting occupied time slots and allowing release.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Five fixed invented hours; 09:00 initially occupied. Reserve selected hour requires trimmed nonempty session and rejects already occupied hour, no overwrite. Release deletes selected occupied key; Clear removes all including initial sample. Status may remain stale after release/clear. No actual facility, reservation, combat training or scheduling.

Five ordered local time rows, status and count.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](dojo-timetable.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hour` | `HTMLSelectElement` |  |
| `#session` | `HTMLInputElement` | maxlength=30 |
| `#reserve` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |
| `#schedule` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#schedule` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution

Proposed strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; actual publication pending, public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ranma-dojo-timetable@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper, craft and group-activity models only.
