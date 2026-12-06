# Customizing

Everything project-specific belongs in the spec. The template is shared by every lens; change it only to change how all lenses look.

## Colours

The palette is a set of CSS variables at the top of [`flow-lens/assets/template.html`](../flow-lens/assets/template.html). Each uses `light-dark(light, dark)`, so the page follows the reader's system setting.

| Variable | Used for |
|---|---|
| `--bg`, `--sf`, `--line` | Page background, card surface, borders |
| `--ink`, `--mute` | Main and secondary text |
| `--flow`, `--flowsoft` | Wires and moving data; selection |
| `--loss`, `--risk`, `--fixed`, `--good` | The four severities |
| `--codebg`, `--kw`, `--str`, `--num`, `--com` | Code view background and syntax colours |

To brand a lens, change these values and rebuild. Keep the four severity colours clearly different from each other and from `--flow`.

## Fonts

The template loads Inter, Inter Tight and JetBrains Mono from Google Fonts. Offline, or where that host is blocked, it falls back to system fonts and still works. To avoid the outside request, remove the `<link>` to `fonts.googleapis.com`, or point it at your own font host.

## Wording

All visible content comes from the spec:

| Where on the page | Spec field |
|---|---|
| Browser tab, headline, lede | `meta.title`, `meta.headline`, `meta.lede` |
| Top cards | `meta.kpis` (up to 5) |
| Note boxes | `meta.notes` |
| Lanes and the lane filter | `tree.lanes` |
| Optional second filter | `meta.facet`, and `rt` on blocks |
| Volume unit on cards | `meta.unit`, or `vlabel` per block |
| Shown file paths | `meta.pathMap` |
| Coverage intro | `meta.coverageLede` |

Backticks in the lede, card labels and notes become inline code.

## What not to change

- Keep the `/*DATA*/null` placeholder: the build replaces it with the spec.
- Keep block ids stable once a lens is shared: `#block-id` links depend on them.
