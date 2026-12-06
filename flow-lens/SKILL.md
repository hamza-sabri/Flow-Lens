---
name: flow-lens
description: Map a data or code pipeline end to end as an interactive zoomable lens page with animated flows, data-loss leaks, findings tied to exact code lines, a ledger and coverage. Use for "analyse this flow", "visualize this pipeline", "where do we lose data", "map this from source to API".
---

# Flow Lens

Builds one HTML page that works like a zoom lens over a pipeline:

- the whole landscape first, as stages left to right with one lane per mode
- click a block to zoom in, and keep zooming until you reach the query or function behind it
- data visibly moves along every wire, labelled with volumes
- leaks drip off the wires where rows are dropped or numbers bend
- each finding is pinned to highlighted code lines, with its number, impact and fix
- a ledger of every finding, worst first
- a coverage section that says honestly what the map does not reach

The renderer and build script are in this skill. Your job is the audit and the spec.

Readers can filter by lane, fit the map to the screen, open it full screen (chart only), drag to pan, open a details drawer, and link straight to any block with `#block-id`.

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
- `examples/demo-spec.json` with `examples/demo-src/`: a full demo with two lanes, a bubbles source group, shared blocks, red and amber leaks, findings on code lines, notes and coverage.

## Workflow

Set up a task list with these steps. Tell the person which reading you took if anything is unclear and they aren't there to ask.

### 1. Look first, then ask

Spend a few minutes on the code before asking anything. Read the README, the entry points, the schedulers or DAGs, the main tables or topics, and the API routes. Questions asked after that are specific ("`orders_v2` and `orders_clean` both feed the report. Which one do customers see?"), and they don't waste the person's time on things the code already answers.

Then ask one round of clarifying questions, using `AskUserQuestion` when it's available (up to 4 questions, each with 2–4 concrete options taken from what you saw). Pick the questions whose answers would change the map or the verdict most. `references/clarify.md` is the question bank, covering:

- the codebase
- the business and market
- what "correct" means
- known expectations and numbers
- the audience
- limits on what you may run

Rules:

- Never ask what the code, the docs or an earlier answer already tells you.
- Ask a second round only when a finding depends on it, for example "Is dropping refunds here intended, or a bug?" Ask it at that point, not up front.
- If the person isn't there to answer, take the most likely reading, carry on, and list every assumption in a `notes` box called "Assumptions to confirm".
- Write the answers into the spec: domain terms into block subtitles and descriptions, expected numbers into findings as the thing to compare against, and the audience into the headline and lede.

By the end of this step, these must be settled:

- what flows (orders, events, payments, sign-ups…) and the business it serves
- the lanes (modes, products, regions, customer tiers)
- start and end points: the earliest source you can see down to what customers or users get
- which branch actually runs in production, pinned to the exact commit you read (branch, short sha, date). Old default branches are often stale, so check which one is deployed.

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
- a fix written as an action

Rules:

- Don't sugar-coat, and don't inflate. A `risk` stays a risk until someone measures it. Never call one "not blocking" without a number.
- Take numbers from existing measurements, logs or reports, and cite them. If you'd have to run an expensive query to get one, ask first. Otherwise leave the number empty and say so in the notes.
- Record what works well too (`good`), so the team knows what to expand.
- Pick the top cards (`kpis`, at most 5) by business impact, not by how well each one is measured. A loss the business cares about most goes first, even if it is only an estimate, labelled as one. Ask the person which loss hurts the business most if the code and docs don't say.
- Open each cited range and read the highlighted lines before you rely on them. The build prints the first line of every highlight so you can check it.

### 5. Write the spec

Copy the minimal example and follow `references/spec-schema.md`. Shape:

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

Open the screenshots and check:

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
