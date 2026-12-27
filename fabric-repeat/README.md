# Fabric Repeat

![Existing authorized source illustration](assets/fabric-repeat.webp)

Draw a repeating fabric motif using shape, spacing and rotation, and export the precise pattern SVG.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Three fixed rows × selected columns 2–8, shape Diamond/Circle/Stripe and rotation update motif SVG nodes. Count is 3n independent of angle/shape, spacing derived from columns only. Explicit local fabric.svg handler reads current outerHTML; no actual download in new tests, no physical/textile specifications.

Repeated SVG geometric motifs, fixed fill color.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](fabric-repeat.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shape` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=range, min=2, max=8 |
| `#angle` | `HTMLInputElement` | type=range, min=0, max=90 |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#fabric` | `SVGSVGElement` |  |
| `#motifs` | `SVGGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Verified GitHub strict v0.1.0 exact original JS/CSS with software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only declarations, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/ranma-fabric-repeat@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper, craft and group-activity models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ranma-half-fan-ui/releases/download/fabric-repeat-v0.1.0/brajesh31-dev-ranma-fabric-repeat-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
