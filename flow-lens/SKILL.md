---
name: flow-lens
description: Map a data or code pipeline end to end as an interactive zoomable lens page, or write up any code analysis, as one standard report with sidebar chapters (insights, actions, optional flow map with animated flows and leaks, findings on exact code lines, coverage). Use for "analyse this flow", "visualize this pipeline", "where do we lose data", "audit this code", "write up this investigation".
---

# Flow Lens

Builds one HTML page in a fixed, standard layout, so every report made with this skill reads the same way, whoever made it. A sidebar splits the page into numbered chapters, the most important thing sits at the top, and what to do comes second.

When the person wants a flow map, the page also works like a zoom lens over the pipeline:

- the whole landscape first, as stages left to right with one lane per mode
- click a block to zoom in, and keep zooming until you reach the query or function behind it
- data visibly moves along every wire, labelled with volumes
- leaks drip off the wires where rows are dropped or numbers bend
- each finding is pinned to highlighted code lines, with its number, impact and fix
- every finding listed worst first, with actions to tick off
- a coverage section that says honestly what the map does not reach

The renderer and build script are in this skill. Your job is the audit and the spec.

## The page standard

Every page made with this skill follows these rules. They exist so that engineers can read each other's reports without learning a new layout each time.

1. **Fixed chapters, fixed order.** The sidebar lists them, numbered:
   1. Quick insights: the headline, up to 5 cards and the severity counts, which filter Actions. The most important thing is always here.
   2. Actions: what to do, worst first. Always second when there are any.
   3. Flow map: only when the person wants one (ask, see step 1).
   4. Findings: every finding, worst first, each tied to its code lines.
   5. Coverage: what the analysis reached and what it didn't.
   6. Method & notes: assumptions, where the numbers came from, how to read the page.

   A chapter with nothing in it is left out and the others renumber. Never rename, reorder or add chapters.
2. **Insights first, in plain words.** The headline states the main finding, not the topic. The cards are ranked by business impact, and each one states its takeaway as a sentence a newcomer understands in seconds.
3. **Actions come from findings.** Every `loss` or `risk` finding with a fix becomes an action. Give each one an `owner` and an `effort` (XS, S, M, L, XL). Readers tick actions off as they finish them.
4. **One renderer.** Never hand-build the page or add your own CSS or scripts. Everything goes through the spec and `assets/template.html`, so every page looks the same in light, dark and on a phone.
5. **Plain words.** Short sentences, numbers with their date and source, no hype.

Readers jump between chapters from the sidebar (collapsible to an icon rail that opens on hover; a menu on phones). Opening the Flow map from the sidebar collapses it; the map opens at full size, and Fit to screen is a button. The page follows the system light or dark setting. Readers tick actions off; ticks stay in their browser. On the map they can filter by lane, fit it to the screen, open it full screen (map only), drag to pan, open a details drawer, and link straight to any block with `#block-id`.

## Requirements

- Python 3 for the build. It uses only the standard library.
- Playwright with Chromium for the visual check (`pip install playwright && playwright install chromium`). The check is optional but strongly recommended.

To see what a finished lens looks like before starting, build the demo:

```bash
python3 <skill>/scripts/build_lens.py --spec <skill>/examples/demo-spec.json --src <skill>/examples/demo-src --template <skill>/assets/template.html --out demo.html
```

## Files

- `assets/template.html`: the renderer. Don't edit it per project; everything project-specific goes in the spec.
- `scripts/build_lens.py`: turns a spec plus source files into the page. It stops on broken ids, edges, ports and line ranges, on source paths outside `--src`, and on lines that look like secrets.
- `scripts/check_lens.py`: takes screenshots in light and dark mode and at phone width, and reports page errors and any overflow.
- `references/spec-schema.md`: every spec field. Read it before writing the spec.
- `references/clarify.md`: the bank of clarifying questions about the business, the codebase, what "correct" means, expected numbers, limits and audience.
- `examples/minimal-spec.json`: the smallest useful spec (one lane, three blocks). Start from it.
- `examples/demo-spec.json` with `examples/demo-src/`: a full demo with two lanes, a bubbles source group, shared blocks, red and amber leaks, findings on code lines, actions with owners, notes and coverage.
- `examples/report-spec.json`: the same standard page without a flow map, for a code review or investigation.

## Workflow

Set up a task list with these steps. Tell the person which reading you took if anything is unclear and they aren't there to ask.

### 1. Look first, then ask

Spend a few minutes on the code before asking anything. Read the README, the entry points, the schedulers or DAGs, the main tables or topics, and the API routes. Questions asked after that are specific ("`orders_v2` and `orders_clean` both feed the report. Which one do customers see?"), and they don't waste the person's time on things the code already answers.

Then ask one round of clarifying questions. One of them is always whether the person wants a flow map, unless they already said so:

- **Yes**: the page gets the Flow map chapter with the zoomable map, animated wires and leaks. Suggest yes for pipelines, data flows and anything that moves from a source to an output.
- **No**: the page has the same chapters without the map. Findings show their code inline. Suggest no for a code review, a single service, or a question that has no flow.

Ask it in the same round as the others, using `AskUserQuestion` when it's available (up to 4 questions, each with 2–4 concrete options taken from what you saw). Pick the questions whose answers would change the map or the verdict most. `references/clarify.md` is the question bank, covering:

- the codebase
- the business and market
- what "correct" means
- known expectations and numbers
- the audience
- limits on what you may run

Rules:

- Never ask what the code, the docs or an earlier answer already tells you.
- Ask a second round only when a finding depends on it, for example "Is dropping refunds here intended, or a bug?" Ask it at that point, not up front.
- If the person isn't there to answer, take the most likely reading (a map for pipelines, no map otherwise), carry on, and list every assumption in a `notes` box called "Assumptions to confirm".
- Write the answers into the spec: domain terms into block subtitles and descriptions, expected numbers into findings as the thing to compare against, and the audience into the headline and lede.

By the end of this step, these must be settled:

- what flows (orders, events, payments, sign-ups…) and the business it serves
- the lanes (modes, products, regions, customer tiers)
- start and end points: the earliest source you can see down to what customers or users get
- which branch actually runs in production, pinned to the exact commit you read (branch, short sha, date). Old default branches are often stale, so check which one is deployed.
- whether the page gets a flow map
- who owns the fixes, by team or person, if the code and docs don't say. Ask once the findings are known.

### 2. Inventory

Before tracing, list every file that reads or writes the flow's tables, topics or endpoints. Use `git grep` on the deployed branch, not a full checkout, when disk or time is tight. This list becomes the coverage section, and it is how you answer "does this cover everything?" truthfully.

### 3. Trace stage by stage

For each lane, follow the data from the source through every hop to the output. At each hop note:

- what goes in and comes out, and the exact file and line range doing it
- joins, filters, dedups, rounding, casts, caps, windows, `LIMIT`s, `try/except: pass`, defaults on missing values
- anything that silently drops or changes rows

Get the topology right. When several tasks write into one table, draw them all flowing into that table, and draw the next stage reading from it. Don't chain tasks that actually run in parallel. Check this against the code, because it is the first thing a reader who knows the system will check.

### 4. Findings

Every finding needs these parts:

- a claim
- the code lines that prove it
- a severity:
  - `loss`: certain loss or a wrong number
  - `risk`: can lose or bend data, not sized
  - `fixed`
  - `good`: worth keeping or copying
- a number with its date and source file, or an empty number field if it was not measured
- who or what is affected
- a fix written as an action, with an `owner` and an `effort` (XS, S, M, L, XL)

Rules:

- Don't sugar-coat, and don't inflate. A `risk` stays a risk until someone measures it. Never call one "not blocking" without a number.
- Take numbers from existing measurements, logs or reports, and cite them. If you'd have to run an expensive query to get one, ask first. Otherwise leave the number empty and say so in the notes.
- Record what works well too (`good`), so the team knows what to expand.
- Pick the top cards (`kpis`, at most 5) by business impact, not by how well each one is measured. A loss the business cares about most goes first, even if it is only an estimate, labelled as one. Ask the person which loss hurts the business most if the code and docs don't say.
- Write each card so a reader who doesn't know the system gets it in a few seconds:
  - `t` is the takeaway as a short plain sentence of 3-8 words, with a verb: "The cache forgets after 24 hours", "A top customer mostly gets nothing". Never a label such as "Slow tail" or "Repeat-lane misses".
  - `v` is the number in the unit that makes the point: hours, calls, rows, "2 in 3 calls". Don't make every card a percentage; cards that share one unit read as a blur.
  - `l` says what the number means in everyday words, with the count behind it: "Only 2% of calls, but they used 77% of all server time".
  - Use the reader's words, not the code's or the team's jargon: "server time", not "backend time"; "the cache forgets", not "TTL expiry".
  - Read the cards out loud. If one needs explaining, rewrite it.
- Open each cited range and read the highlighted lines before you rely on them. The build prints the first line of every highlight so you can check it.

### 5. Write the spec

Copy the minimal example (or `report-spec.json` for a page without a map) and follow `references/spec-schema.md`. Without a map, leave `tree` out: each finding's `hl` lines are shown with 3 lines of context around them, so cite the exact lines. With a map, the shape is:

- **Root:** stages × lanes. A block every lane shares (a warehouse table, one API) gets `span: true` at its stage and is drawn across all lanes.
- **Level 2:** the tasks, tables and steps inside a stage. Sources with very different volumes read best as `layout: "bubbles"`.
- **Level 3 and down:** keep nesting until each leaf is one query or one function, with `code`.
- **Ports:** in/out ports are automatic. Use `inp`/`out` when a task writes into a table that lives elsewhere in the tree.
- **Wording:** put volumes with a date on wire labels, and keep subtitles short and concrete.
- **Headline:** state the worst finding, not the topic.

### 6. Build

```bash
python3 <skill>/scripts/build_lens.py --spec spec.json --src <folder with the cited files> --template <skill>/assets/template.html --out lens.html
```

`--src` is a folder holding the cited files at the paths the spec uses, either a checkout or a small copy of only the files you cite. Fix every `ERROR`; add `--strict` to stop on warnings too. Common warnings: a highlight outside the code shown on its block (the reader can't see the line), a root block with no `modes` (it vanishes when a lane is filtered), a code range over 160 lines (split it).

Never put secrets in the page. The build stops on lines that look like keys, tokens, passwords or connection strings; cut those lines out of the cited range rather than masking the check.

### 7. Verify

```bash
python3 <skill>/scripts/check_lens.py lens.html shots <id> <id> ...
```

The check prints the chapters each view shows. Open the screenshots and check:

- the chapters are in the standard order, and the sidebar marks the one on screen
- Quick insights says the most important thing, and Actions each have an owner
- the root reads as one story
- wires join the right blocks
- no labels collide
- cards are readable at fit-to-screen and in full screen
- dark mode works, and the phone-width view stacks cleanly
- zooming the deepest blocks shows the highlighted lines and their findings next to the code

Then check the numbers against every expectation you know of (earlier reports, stakeholder figures, vendor claims). An unexplained gap goes into the notes.

### 8. Deliver

The page embeds real source code. Publish it as a private artifact, and tell the person it contains code, so they should share it only with people allowed to read that code. Don't put it at a public link unless the code is already public. If the session has no artifact tool, send the HTML file.

## Quality bar

- Someone who has never seen the system can follow one record from source to output using only the journey strip and the zoom.
- Every red or amber mark is backed by a line of code you read.
- The coverage section names what is missing: upstream producers, downstream readers, dead code, and anything not inspected, such as the database itself or run history.
- Write plain English: short sentences, no jargon without a gloss, no hype.
