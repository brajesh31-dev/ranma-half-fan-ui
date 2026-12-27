# Umbrella Canopy

![Existing authorized source illustration](assets/umbrella-canopy.webp)

Alter a decorative umbrella diagram using canopy segments and alternating colors; export the exact design.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native even panel count4–12 and first/second color generate one decorative wedge path per panel using alternating colors. Count independent of colors. Explicit local canopy.svg reads current SVG outerHTML; fixture never downloads. No physical umbrella construction, equipment or weather advice.

Alternating radial ornamental SVG sectors.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](umbrella-canopy.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#n` | `HTMLInputElement` | type=range, min=4, max=12 |
| `#a` | `HTMLInputElement` | type=color |
| `#b` | `HTMLInputElement` | type=color |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#panels` | `SVGGElement` |  |
| `#umbrella` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Verified GitHub strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ranma-umbrella-canopy@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper, craft and group-activity models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ranma-half-fan-ui/releases/download/umbrella-canopy-v0.1.0/brajesh31-dev-ranma-umbrella-canopy-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
