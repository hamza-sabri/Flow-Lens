# Flow-Lens

A Claude skill that maps a data or code pipeline from source to output as one interactive page, and shows exactly where data gets lost.

Point Claude at a codebase and ask something like *"where do we lose data in this pipeline?"*. Claude reads the code, asks a few sharp questions, traces every hop, and builds a **lens**: a zoomable map you can click into until you reach the exact lines of code behind each step.

![Flow-Lens demo: the sidebar collapsing and expanding, opening the flow map fitted to the screen, zooming into a step and down to its code, filtering by lane, filtering actions by severity and ticking one off](docs/demo.gif)

*The demo page: the sidebar collapses and expands, opening the Flow map folds it away and fits the map, a click zooms into a step and down to the exact code with its finding, the lane filter keeps one lane on screen, the severity counts filter the actions, and actions tick off as they are done.*

[![One-minute promo: from the prompt in Claude to the lens, zooming down to the code](promo/brag-output/brag.jpg)](promo/brag-output/brag.mp4)

*One-minute promo video, built with React and Framer Motion. Source in [promo/](promo/).*

## What you get

- **One standard layout.** Every report has the same numbered chapters in a sidebar: Quick insights, Actions, Flow map, Findings, Coverage, Method & notes. The main finding is always at the top and what to do is always second, so anyone can read anyone's report.
- **Actions you can tick off.** Each fix comes with an owner, an effort size and its impact, worst first.
- **A flow map when you want one.** Claude asks. Say no for a code review or an incident write-up and you get the same chapters without the map.
- **The whole landscape first.** Stages run left to right, with one lane per mode, product or region, and data visibly flowing along every wire.
- **Zoom until you hit the code.** Click any block to go one level deeper: tasks, then steps, then the query or function itself.
- **Leaks where they happen.** Red marks show confirmed losses and amber marks show unsized risks, right on the wire that loses the rows.
- **Findings tied to lines.** Each finding highlights its code lines and states the problem, the number (when measured), who it affects and the fix.
- **Every finding and honest coverage.** Every finding is listed worst first, and a coverage section says what the analysis does *not* reach yet.
- **Built for reading together.** Lane filter, fit to screen, full screen, light and dark mode, and a link to any block with `#block-id`.

![The standard page: numbered chapters in the sidebar, the main finding at the top, actions second](docs/demo-page.png)

![Zoomed into one step: the code with its findings beside it](docs/demo-code.png)

## Install

The skill is the [`flow-lens/`](flow-lens) folder.

**Claude app (claude.ai or desktop)**

1. Download this repository, or clone it.
2. Zip the `flow-lens` folder.
3. In Claude, open **Settings → Capabilities → Skills**, choose **Upload skill** and pick the zip.

**Claude Code**

```bash
git clone https://github.com/hamza-sabri/Flow-Lens.git
mkdir -p ~/.claude/skills
cp -r Flow-Lens/flow-lens ~/.claude/skills/
```

Restart Claude Code to pick it up. To share it with a team, copy the folder into a project's `.claude/skills/` instead.

**Requirements**

- Python 3 to build a lens. The build uses only the standard library.
- Optional, for the visual check: `pip install playwright && playwright install chromium`.

## Use

Open a chat with access to the code (a connected folder, a cloned repo, or attached files) and ask in plain words:

- "Analyse this flow from the source tables to the API."
- "Visualize this pipeline and show me where we lose data."
- "Map every API in this backend and where its data comes from."
- "Where do rows get dropped between ingestion and the dashboard?"

Claude will then:

1. **Look first.** It reads the entry points, jobs, tables and routes.
2. **Ask up to four questions.** For example: which branch runs in production, what "correct" means for this data, which loss hurts the business most, and whether there are known numbers to compare against.
3. **Trace every hop.** It records joins, filters, rounding, caches and averages, with exact line ranges.
4. **Build and check the lens.** It writes a spec, builds the page, and checks it in light, dark and phone views.
5. **Deliver it privately.** The page embeds your source code, so share it only with people allowed to read that code.

### Try the demo

To see a finished lens without your own code, build the included demo, a made-up orders pipeline:

```bash
python3 flow-lens/scripts/build_lens.py \
  --spec flow-lens/examples/demo-spec.json \
  --src flow-lens/examples/demo-src \
  --template flow-lens/assets/template.html \
  --out demo.html
```

Then open `demo.html` in a browser.

### Build a lens by hand

Claude normally writes the spec, but you can write or edit one yourself. The format is documented in [`flow-lens/references/spec-schema.md`](flow-lens/references/spec-schema.md), and [`flow-lens/examples/minimal-spec.json`](flow-lens/examples/minimal-spec.json) is the smallest working example.

```bash
python3 flow-lens/scripts/build_lens.py --spec spec.json --src path/to/code --template flow-lens/assets/template.html --out lens.html
python3 flow-lens/scripts/check_lens.py lens.html shots block-id another-block-id
```

The build stops on:

- broken ids, edges or line ranges
- source paths outside `--src`
- lines that look like keys, tokens, passwords or connection strings

Add `--strict` to stop on warnings too.

## Documentation

| Doc | What it covers |
|---|---|
| [How it works](docs/how-it-works.md) | The method, severity model, page anatomy, levels and layouts, reader controls |
| [Spec format](flow-lens/references/spec-schema.md) | Every field of the spec JSON |
| [Command-line reference](docs/cli.md) | `build_lens.py` and `check_lens.py`: flags, every error and warning, secret detection |
| [Customizing](docs/customizing.md) | Colours, fonts, wording, what not to change |
| [Troubleshooting](docs/troubleshooting.md) | Common symptoms and fixes |
| [Privacy and security](docs/privacy-and-security.md) | What a lens contains and how to share it safely |
| [Clarifying questions](flow-lens/references/clarify.md) | The question bank Claude draws from |
| [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) | Versions and how to contribute |
| [Promo video](promo/README.md) | How the one-minute video is built and re-rendered |

## What's in the folder

| Path | What it is |
|---|---|
| `flow-lens/SKILL.md` | The method Claude follows |
| `flow-lens/assets/template.html` | The renderer; one self-contained page |
| `flow-lens/scripts/build_lens.py` | Builds a lens from a spec and the cited code |
| `flow-lens/scripts/check_lens.py` | Screenshots and page-error check |
| `flow-lens/references/spec-schema.md` | Every spec field |
| `flow-lens/references/clarify.md` | The clarifying-question bank |
| `flow-lens/examples/` | Minimal and demo specs, plus the demo's sample code |
