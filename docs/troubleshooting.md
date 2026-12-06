# Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| A wire is missing | An edge names an id that isn't a sibling, or a typo | Rebuild and read the `ERROR` lines; edges connect siblings only. |
| A block disappears when filtering a lane | The root block has no `modes` | Add `modes` with its lane ids (all lanes for a shared block). |
| A finding points at the wrong line | The code moved since the audit | Re-read the file; the build prints the first highlighted line for each finding. |
| The red/amber mark isn't on the wire | The finding isn't in the edge's `leak` list | Add its id to that edge's `leak`. |
| A level overflows to the right | Many columns at natural size | Readers can drag or turn on Fit to screen; or split the level into more depth. |
| Cards look small | Fit to screen is on for a wide level | Turn it off, or give the level fewer columns. |
| Labels touch cards | Very long wire labels | Shorten `l` on the edge; keep chip text (`leak`) under ~20 characters. |
| The page looks unstyled | Web fonts blocked | Expected offline; it falls back to system fonts. |
| `check_lens.py` can't start a browser | Playwright browsers not installed | `playwright install chromium`. |
| `possible secret` stops the build | A cited line contains a credential | Cut that line out of the range. Don't work around the check. |
