# Changelog

## 0.2.3

- The Flow map opens at full size; Fit to screen is never switched on for the reader.
- Sidebar icons stay in the same place when the rail expands: the title block keeps a fixed width, the Sections label is gone, and icons share one left offset.

## 0.2.2

- Flow map: the severity legend, the "click any block" and "drag sideways" hints, and the root title band are gone; the map starts right under the toolbar. Zoomed levels keep their title and description.

## 0.2.1

- Insight cards are written for a newcomer: the title is the takeaway as a plain sentence of 3-8 words, the number uses the unit that makes the point, and the line says what it means in everyday words. The build warns on label-like titles, titles over 8 words, and cards that are all percentages.

## 0.2.0

- Sidebar footer removed (source line and theme switch); the page follows the system light or dark setting.
- Sidebar collapses to an icon rail with a Collapse / Expand button, remembered per browser. Opening the Flow map from the sidebar collapses it and fits the map; fit can now shrink the map further so wide maps fit a laptop screen.
- Insight cards get a short title (`t`): title, number, one line. The build warns on a missing title, a title over 5 words, or a line over 80 characters.
- Page standard: every page has the same numbered chapters in a fixed order, shown in a sidebar: Quick insights, Actions, Flow map, Findings, Coverage, Method & notes. Empty chapters are left out and the rest renumber.
- Sidebar: chapter list with counts and a sliding marker for the chapter on screen, light/dark/auto switch; an icon rail that opens on hover on laptops, a menu on phones.
- Actions chapter: built from findings with a fix, worst first, with `owner`, `effort`, impact and a checkbox kept in the reader's browser. New finding fields `owner`, `effort`, `act`, `prio`.
- Flow map is optional: leave `tree` out for a report without a map; findings then show their code inline. New example `report-spec.json`.
- Quick insights shows severity counts. Clicking one filters the Actions list to that severity (click again to show all); the Findings filter is left alone. Severities with no actions show as plain counts.
- Skill always asks whether a flow map is wanted, and who owns the fixes.
- Build warns on actions without an owner, unknown effort sizes, and a missing headline or cards. New `meta.kind` and `meta.source`.
- Check script prints the chapters, reports page overflow and saves a full-page shot.

## 0.1.0

First public version.

- Skill method: look first, then up to 4 clarifying questions, inventory, trace, findings, spec, build, verify, deliver privately.
- Renderer: zoomable lens with lanes, animated flows, red and amber leaks, journey strip, code view with findings, ledger (one severity at a time, animated), coverage, top cards ranked by business impact, Fit to screen, chart-only Full screen, light and dark mode, phone layout, `#block-id` links.
- Build script: validates ids, edges, ports, ranges and coverage; refuses paths outside `--src`; stops on likely secrets; `--strict` mode.
- Check script: light, dark and phone screenshots, plus page and console errors.
- Examples: a minimal spec and a full demo with sample code.
