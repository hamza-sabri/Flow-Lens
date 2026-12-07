# Lens spec format

One JSON file: `{"meta": {...}, "tree": {...}, "findings": [...], "coverage": [...]}`. `scripts/build_lens.py` reads it, pulls the cited code lines from `--src`, checks every reference and writes one self-contained HTML page. `examples/minimal-spec.json` is a working three-block example.

Leave `tree` out for a page without a flow map (`examples/report-spec.json`). The page then has the same chapters minus the map, and each finding's `hl` lines are shown inline with 3 lines of context.

## How the spec fills the chapters

| Chapter | Comes from |
|---|---|
| 01 Quick insights | `meta.headline`, `meta.lede`, `meta.kpis`, plus severity counts worked out from `findings` |
| 02 Actions | every finding with `sev` `loss` or `risk` and a fix in `x`, unless it has `act: false`; any other finding with `act: true` |
| 03 Flow map | `tree`; left out when there is no `tree` |
| 04 Findings | `findings` |
| 05 Coverage | `coverage` and `meta.coverageLede` |
| 06 Method & notes | `meta.notes` |

Chapters with nothing in them are left out and the rest renumber.

## meta

| Field | Meaning |
|---|---|
| `title` | Browser tab title and the name at the top of the sidebar. |
| `kind` | Small label under the name in the sidebar, e.g. `"Pipeline audit"`, `"Code review"`, `"Incident write-up"`. |
| `headline` | One sentence that states the main finding, not the topic. "Orders lose 3% between checkout and the warehouse" beats "Orders pipeline overview". |
| `lede` | 1–3 sentences: scope, the code version it was read from (branch + short sha + date), how to use the page. Backticks become `code`. |
| `kpis` | Up to 5 cards at the top, `{"t": "Orders vanish in the store join", "v": "12,400 orders", "l": "2% of orders on 3 Mar disappeared, and nothing counted them", "loss": true}`. `t` is the takeaway as a plain sentence of 3-8 words with a verb, never a label. `v` is the number in the unit that makes the point (hours, rows, calls, "2 in 3 calls"); vary the units across cards instead of making them all percentages. `l` is one short line (under 80 characters) saying what the number means in everyday words, with its date or source; longer detail belongs in the finding. Order them by business impact, biggest first: the first card is drawn full width when the count is odd. A business-critical loss that hasn't been measured still belongs here, with an honest estimate and its source ("~50%, team lead's estimate, not measured yet"). Each needs a number and a date or source. `loss: true` colours it red. |
| `notes` | The Method & notes chapter, `[{"h": "Read this before acting", "items": ["..."]}]`. Use one box for where the numbers came from and what is not measured, and one called "Assumptions to confirm" when you had to guess. |
| `facet` | Optional second filter that dims blocks, e.g. `{"name": "Channel", "allLabel": "Web + app", "options": [["web", "Web"], ["app", "App"]]}`. Blocks opt in with `rt: ["web"]`. Omit to hide the control. |
| `unit` | Volume label on cards, default `rows/day`. |
| `pathMap` | `[["etl/", "data-pipelines/"]]` rewrites the short source paths into the path shown above each code block. |
| `coverageLede` | One honest paragraph answering "does this cover everything?". |

## tree (the root)

The root is a stage × lane grid.

| Field | Meaning |
|---|---|
| `id` | Must be `"root"`. |
| `t`, `kind`, `d` | Title, small label, one-paragraph description shown in the header band. |
| `lanes` | `[{"id": "eu", "name": "Europe", "short": "EU"}]`. One lane hides the lane filter. |
| `rows` | Stage names left to right, e.g. `["Sources", "Ingest", "Warehouse", "Load", "Store", "Serve"]`. |
| `kids` | Stage blocks. Each has `at: [laneIndex, stageIndex]` and `modes: [laneId]`. A block shared by every lane (a warehouse table, an API) gets `"span": true` and `at: [0, stageIndex]` at any stage, with `modes` listing every lane; it is drawn across all visible lanes. |
| `edges` | Wires between root kids (see Edges). |

## Blocks (every level below the root)

| Field | Meaning |
|---|---|
| `id` | Unique across the whole spec, used in links (`page.html#id`). |
| `t`, `s` | Title and one-line subtitle (what it does, in a few words). |
| `kind` | Small label: `Task`, `Table`, `SQL`, `API route`, `Step`, `Source`. |
| `d` | 1–2 sentences, plain words, shown when zoomed in. |
| `v`, `vlabel` | Optional volume number and its label. Edges with `v` get thicker. |
| `modes`, `rt` | Lane ids and facet ids. Inherited from the parent when missing. |
| `code` | `[{"f": "path/under/src.py", "a": 120, "b": 168, "title": "The join"}]`. Line ranges are 1-based and inclusive. Keep each block under ~120 lines; split long files into several blocks. A block with code and no kids zooms into the code viewer. |
| `kids` | Child blocks. Zooming in shows them. |
| `layout` | `"flow"` (default) or `"bubbles"`. Bubbles is for a set of parallel sources sized by `v`, all flowing into the next stage. |
| `rows`, `cols` | For flow layouts. One column (the default) is a single sequence that wraps into a snake when it is too wide; child `at` is `[0, step]`. Several columns make a grid; child `at` is `[col, row]`, optionally `[col, row, w, h]`. `colh: true` prints the column names. |
| `edges` | Wires between this block's kids. |
| `entry`, `exit` | Kid ids that connect to the parent's incoming and outgoing ports. By default kids with no incoming edge get the in-port and kids with no outgoing edge get the out-port. |
| `inp`, `out` | Force the in/out port to a specific block id anywhere in the tree; `""` removes it. Use this when several tasks write into one table: each task's `out` is that table's id. |
| `nowire`, `noout` | This kid is a side branch: no port wires (`nowire`) or no outgoing port (`noout`), e.g. a monitoring task. |

## Edges

`{"a": "fromId", "b": "toId", "l": "3.67M rows · 19 Nov", "v": 3667297, "leak": ["findingId"]}`

Both ends must be kids of the same block. `l` is the label on the wire: a volume with a date, or what passes ("valid spec", "orders paid today"). `leak` lists finding ids that drop or bend data on this wire. The wire then shows a drip and a chip with each finding's `leak` text.

## findings

```json
{"id": "eu-join", "sev": "loss", "node": "eu-enrich", "leak": "−12,400/day",
 "tags": ["eu"], "hl": [["sql/enrich_orders.sql", 86, 93]],
 "t": "INNER JOIN drops orders with unknown store codes",
 "p": "Orders whose store code has no match in the stores table disappear in the join, and nothing counts them.",
 "n": "12,400 rows on 3 Mar (2.0%), from reports/row_counts_0303.md",
 "w": "Revenue for any newly opened store",
 "x": "LEFT JOIN, write unmatched rows to a rejects table, alert on count > 0"}
```

| Field | Meaning |
|---|---|
| `sev` | `loss` = certain loss or wrong number. `risk` = can lose or bend data depending on input, not sized. `fixed` = fixed, keep watching. `good` = works well, worth copying elsewhere. |
| `node` | The block whose code shows the problem. Not used without a `tree`. |
| `hl` | Lines to highlight. They must fall inside that block's `code` ranges, or the build warns. |
| `leak` | Short chip text for wires (≤ 20 chars). Use the measured number when there is one. |
| `tags` | Lane ids, plus `"shared"` for findings that apply to every lane. They drive the ledger's lane filter. |
| `t` | Finding title, a full claim. |
| `p` | The problem in plain words. |
| `n` | The number and where it came from, with a date. Empty when not measured. |
| `w` | Who or what is affected. |
| `x` | The fix, as an action. It becomes the action's title in the Actions chapter. |
| `owner` | Team or person who should do the fix. Shown on the action; the build warns when an action has none. |
| `effort` | `XS`, `S`, `M`, `L` or `XL`. |
| `act` | `false` keeps a `loss`/`risk` finding out of Actions; `true` puts any other finding in (e.g. a `good` one worth copying elsewhere). |
| `prio` | Optional number to order actions by hand (lower comes first). Without it, actions follow severity and then the order of `findings`. |

## coverage

`[["Upstream producers", "gap", ["job_a.py — writes the source table, not traced", "..."]]]`

Status is one of `deep` (traced to the line), `mapped` (on the map, not line-level), `gap` (known, not on the map), `other` (out of scope by agreement), `dead` (unused code), `none` (could not be checked, e.g. no database access).
