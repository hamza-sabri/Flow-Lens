# Command-line reference

Both scripts live in [`flow-lens/scripts/`](../flow-lens/scripts).

## build_lens.py

Builds one self-contained HTML page from a spec and the source files it cites. Standard library only.

```bash
python3 flow-lens/scripts/build_lens.py \
  --spec spec.json \
  --src path/to/code \
  --template flow-lens/assets/template.html \
  --out lens.html \
  [--strict]
```

| Flag | Required | Meaning |
|---|---|---|
| `--spec` | yes | The spec JSON ([format](../flow-lens/references/spec-schema.md)). |
| `--src` | yes | Folder the spec's `code` and `hl` paths are relative to: a checkout, or a small copy holding only the cited files. |
| `--template` | yes | The renderer, normally `flow-lens/assets/template.html`. |
| `--out` | yes | Where to write the page. |
| `--strict` | no | Treat warnings as errors. |

### What it prints

- One line per highlight: the finding id, file, line, and the first highlighted line of code, so you can check each finding points where you think it does.
- `WARN` lines, then `ERROR` lines.
- On success: `OK lens.html <size>, <n> blocks, <n> actions, <n> findings (<n> confirmed, <n> risk, <n> fixed, <n> good), <n> warnings`. Without a `tree` it says `no flow map` instead of the block count.

It exits with code 1 on any error, or on any warning with `--strict`.

### Errors (the build stops)

| Message | Cause | Fix |
|---|---|---|
| `spec is not valid JSON` | Syntax error in the spec | Fix the JSON at the reported position. |
| `spec.tree must be an object with "id": "root"` | Misnamed root | Give the top block `"id": "root"`, or leave `tree` out for a page without a map. |
| `duplicate id` / `duplicate finding id` | Two blocks or findings share an id | Ids are global; rename one. |
| `a child of a flow layout needs at` | A flow child has no position | Add `at: [col, row]` (or `[lane, stage]` at the root). |
| `mode X is not a lane id` | A root block names an unknown lane | Use an id from `tree.lanes`. |
| `edge end X is not a child of Y` | An edge points outside its block | Edges connect siblings only; use `inp` / `out` to reach elsewhere. |
| `inp/out points at unknown block` | Port override with a bad id | Fix the id. |
| `missing source file` | A cited file isn't under `--src` | Copy it in, or fix the path. |
| `source path escapes --src` | A path like `../x` leaves the source folder | Cite files inside `--src` only. |
| `bad range f:a-b` | Start after end, or below 1 | Fix the line numbers. |
| `highlight ... is outside the file` | A highlight runs past the last line | Re-check the lines; code may have moved. |
| `possible secret at f:line` | A line looks like a key, token, password or connection string | Cut that line out of the cited range. Never ship it. |
| `sev must be one of loss\|risk\|fixed\|good` | Unknown severity | Use one of the four. |
| `unknown node` | A finding points at a missing block | Fix `node`. |
| `edge leak X is not a finding id` | An edge's `leak` names a missing finding | Fix the id. |
| `coverage entry ... needs [title, status, [items]]` | Malformed coverage row | Status is one of `deep`, `mapped`, `gap`, `other`, `dead`, `none`. |
| `the template has no /*DATA*/null placeholder` | Wrong or edited template | Use the template from this repo. |

### Warnings (the build continues)

| Message | Meaning |
|---|---|
| `highlight ... is outside the code shown on <block>` | The reader can't see the line the finding points at. Widen the block's code range or move the finding. |
| `root block has no modes` | With more than one lane it vanishes when a lane is filtered. |
| `code block ... is N lines` | Over 160 lines; split it so readers can follow. |
| `rt value X is not a facet option` | The block won't match any facet button. |
| `tag X is not a lane id, a facet option or 'shared'` | The findings list's lane filter won't pick the finding up as expected. |
| `empty t / p / x` | A confirmed or risk finding is missing its title, problem or fix. |
| `no title (t)` | A block has no title. |
| `kpi N: title ... reads like a label` / `title has N words` | Write the card's takeaway as a plain sentence of 3-8 words with a verb. |
| `every card's number is a percentage` | Give each card the unit that makes its point: hours, calls, rows, "2 in 3 calls". |
| `N kpis: only the first 5 are shown` | Put the biggest business impact first. |
| `no kpis` / `no headline` | Quick insights would be empty; the standard needs the main finding at the top. |
| `N action(s) have no owner` | Set `owner` on each listed finding so readers know who acts, or ask the person. |
| `effort X is not one of XS\|S\|M\|L\|XL` | Use one of the five sizes. |
| `no hl` | Without a map, a finding's code is shown from `hl`, so cite the lines. |

### Secret detection

Every cited line is scanned before it is embedded. The build stops on:

- AWS access key ids, private key blocks, Slack tokens, GitHub tokens, `sk-…` style API keys
- assignments like `password = "…"`, `api_key: "…"`, `secret`, `access_token`, `auth_token` with a quoted value of 6+ characters
- database URLs with credentials (`postgres://user:pass@…`, `mysql://`, `mongodb://`, `mongodb+srv://`, `redis://`)

It is a safety net, not a guarantee. Read what you cite.

## check_lens.py

Opens a built lens in headless Chromium and takes screenshots. Needs Playwright (`pip install playwright && playwright install chromium`); it uses an installed Google Chrome or Chromium when it finds one.

```bash
python3 flow-lens/scripts/check_lens.py lens.html out_dir [block-id ...]
```

For each view it saves the root and every listed block, plus a full-page shot on desktop, then prints the chapters on the page, the map frame size, any page overflow and any page or console errors.

| View | Size | Notes |
|---|---|---|
| `light-1440` | 1440 × 900 | Light mode |
| `dark-1440` | 1440 × 900 | Dark mode |
| `light-390` | 390 × 844, phone | Full-page shots, root and the first listed block |

Look at every screenshot: the root reads as one story, wires join the right blocks, labels don't collide, and the deepest blocks show their highlighted lines with findings beside them.
