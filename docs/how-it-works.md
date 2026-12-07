# How it works

Flow-Lens has two halves: a **method** Claude follows to audit a pipeline or any piece of code, and a **renderer** that turns the audit into one interactive page in a fixed, standard layout.

```
your code ──► Claude reads, asks, traces ──► spec.json ──► build_lens.py ──► lens.html
                                                  ▲               │
                                    cited code lines ┘               └─► check_lens.py (screenshots)
```

## The method

The full method is in [`flow-lens/SKILL.md`](../flow-lens/SKILL.md). In short:

| Step | What happens | Why |
|---|---|---|
| 1. Look, then ask | Claude reads the entry points, jobs, tables and routes, then asks up to 4 clarifying questions, always including whether you want a flow map. | Questions grounded in real names; nothing the code already answers. |
| 2. Inventory | Every file that reads or writes the flow's tables, topics or endpoints is listed. | Becomes the coverage section, so "does this cover everything?" has an honest answer. |
| 3. Trace | Each lane is followed hop by hop, with exact file and line ranges. | Joins, filters, rounding, caches and averages are where data is lost. |
| 4. Findings | Each finding gets a severity, the proving lines, a number (or none), who is affected, and a fix with an owner and an effort. | Actionable, and never inflated or sugar-coated. |
| 5. Spec | The map is written as JSON (see [spec format](../flow-lens/references/spec-schema.md)). | Content is separate from the renderer. |
| 6. Build | `build_lens.py` embeds the cited lines and validates every reference. | Broken links, missing files and secrets stop the build. |
| 7. Verify | `check_lens.py` takes screenshots; numbers are compared to known expectations. | What the reader sees is checked, not assumed. |
| 8. Deliver | Published privately, because the page contains source code. | Sharing stays a deliberate choice. |

The question bank Claude draws from is [`flow-lens/references/clarify.md`](../flow-lens/references/clarify.md).

## The page standard

Every page made with Flow-Lens has the same numbered chapters in the same order, listed in a sidebar, so a reader who has seen one report can read any other:

| # | Chapter | What it holds |
|---|---|---|
| 01 | Quick insights | The headline (the main finding, not the topic), up to 5 cards ranked by business impact, and the severity counts. |
| 02 | Actions | What to do, worst first. Each action is a finding's fix with its owner, effort, impact and who it affects, and a checkbox. |
| 03 | Flow map | The zoomable map. Only when you asked for one. |
| 04 | Findings | Every finding, worst first, tied to its code lines. |
| 05 | Coverage | What the analysis reached and what it didn't. |
| 06 | Method & notes | Assumptions to confirm, where the numbers came from, how to read the page. |

![The demo page: sidebar chapters, Quick insights and Actions](demo-page.png)

A chapter with nothing in it is left out and the others renumber. Chapters are never renamed, reordered or added, and the page always comes from the same renderer, so it looks the same whoever made it.

## Severity model

| Severity | Colour | Meaning |
|---|---|---|
| `loss` (Confirmed) | red | The code certainly loses or bends data. Sized when measured. |
| `risk` | amber | The code can lose or bend data depending on input. Not sized yet. |
| `fixed` | blue | Was a problem, now fixed; keep watching. |
| `good` | green | Works well; worth copying elsewhere. |

A risk stays a risk until someone measures it.

## Anatomy of a lens page

![The overview of the demo lens](demo-map.png)

| Part | What it shows |
|---|---|
| Sidebar | The chapters, numbered, with counts, a marker on the chapter on screen, and a light/dark/auto switch. Collapse folds it to an icon rail that opens on hover (the default below 1600px wide, and remembered per browser); on phones a menu button opens it. Opening the Flow map from the sidebar collapses it and fits the map to the screen. |
| Quick insights | A headline that states the worst finding, a short lede, the severity counts (click one to show only that severity in Actions; click it again to show all), and up to 5 top cards ranked by business impact. The first card spans the full width when the count is odd. |
| Actions | One card per fix, worst first, with owner, effort, impact and who it affects. Ticks are kept in the reader's browser, and a progress bar counts them. Show opens the step on the map, or the code when there is no map. |
| Control bar | Back, breadcrumbs, lane filter, Fit to screen, Full screen, the Details drawer, and an optional second filter (facet). |
| Legend | The severity colours and the flowing-data marker. |
| Journey strip | Where the current block sits in its lane, from source to output. Click any step to jump to it. |
| The map | Blocks and wires. Wires carry animated dots in the direction data flows, volume labels, and red or amber drips where findings leak data. |
| Code view | The deepest level: the cited lines with highlights, and the findings for that code beside them. |
| Findings | Every finding, worst first, one severity at a time. Show opens the step on the map; without a map, Code opens the cited lines inline. |
| Coverage | What the map reads line by line, what it only maps as blocks, and what it doesn't reach. |
| Method & notes | Free boxes, typically for where numbers came from and assumptions to confirm. |

## Levels and layouts

- **Root**: a grid of stages (columns) × lanes (rows). A block shared by every lane gets `span: true` and is drawn across all lanes.
- **Flow layout** (default): a sequence or grid of blocks joined by edges. A long single sequence wraps into a snake when Fit to screen is on.
- **Bubbles layout**: parallel sources sized by volume, all flowing into the next stage.
- **Leaf with code**: zooms into the code view.

In/out ports are drawn automatically from the parent's edges, so every level shows where its data came from and where it goes next. `inp` / `out` override them when a task writes into a table that lives elsewhere in the tree.

## Reader controls

| Control | What it does |
|---|---|
| Click a block | Zoom one level in. |
| Back, or Esc | Zoom one level out. Esc also closes the Details drawer and leaves full screen. |
| Sidebar | Jump to any chapter; Collapse / Expand at the bottom. |
| Action checkbox | Mark an action done; kept in this browser. |
| Severity count | Show only that severity in Actions; click it again for all. |
| Lane filter | Keep one lane on screen; the findings list follows the same filter. |
| Fit to screen | Scale the level to fit the frame (remembered per browser). |
| Full screen | Show only the map. A minimise icon and a back arrow float in the corner; Esc also exits. |
| Drag or scroll | Pan when the level is wider than the frame. |
| Details | Open the side drawer with the selected block's description and findings. |
| `#block-id` in the URL | Open the lens straight at that block. |

The page follows the system's light or dark setting unless the reader picks one in the sidebar, and stacks into one column on phones.

## Without a flow map

Leave `tree` out of the spec and the page keeps the same chapters without the map: Quick insights, Actions, Findings, Coverage, Method & notes. Each finding shows its cited lines inline, with 3 lines of context. Use this for code reviews, incident write-ups and anything that isn't a flow. See [`report-spec.json`](../flow-lens/examples/report-spec.json).
