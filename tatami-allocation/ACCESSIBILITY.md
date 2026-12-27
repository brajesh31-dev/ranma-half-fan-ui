# Accessibility: Tatami Allocation

Native tag/room selects and named room cards; summary allocated count not total tags. Undo disabled without history; status may remain stale.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tag` | `HTMLSelectElement` |  |
| `#room` | `HTMLSelectElement` |  |
| `#move` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary separate from status and not necessarily automatically announced. Review focus after redraw, readable label/outputs, 930/390/320 CSS pixels, zoom and reduced motion. Review criteria are not full compliance certification.

[Markup](index.html) · [CSS](tatami-allocation.css) · [Testing](TESTING.md)
