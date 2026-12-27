# Accessibility: School Notices

Generated Pin/Remove buttons name ID and pin aria-pressed, filter label; redraw may lose focus. Use count appropriate to current filter.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#text` | `HTMLInputElement` | maxlength=65 |
| `#category` | `HTMLSelectElement` |  |
| `#post` | `HTMLButtonElement` |  |
| `#filter` | `HTMLSelectElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#notices` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary separate from status and not necessarily automatically announced. Review focus after redraw, readable label/outputs, 930/390/320 CSS pixels, zoom and reduced motion. Review criteria are not full compliance certification.

[Markup](index.html) · [CSS](school-notices.css) · [Testing](TESTING.md)
