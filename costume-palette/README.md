# Costume Palette

![Existing authorized source illustration](assets/costume-palette.webp)

Set two garment colors on an original model, compare color values and download the actual SVG design.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Two native colors set garment and trim SVG fill, displayed uppercase hex pair. Swap exchanges current colors; same colors allowed. Explicit download costume.svg handler exports current authored generic SVG markup; no actual file generated here, no tailoring or official costume copy.

Decorative garment SVG with two independent color layers.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](costume-palette.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#cloth` | `HTMLInputElement` | type=color |
| `#edge` | `HTMLInputElement` | type=color |
| `#swap` | `HTMLButtonElement` |  |
| `#export` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#garment` | `SVGSVGElement` |  |
| `#shirt` | `SVGPathElement` |  |
| `#trim` | `SVGPathElement` |  |
| `#colors` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Proposed strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; actual publication pending, public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/ranma-costume-palette@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper, craft and group-activity models only.
