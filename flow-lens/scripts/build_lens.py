import argparse
import json
import os
import re
import sys

SEVS = ("loss", "risk", "fixed", "good")
COVER = ("deep", "mapped", "gap", "other", "dead", "none")
EFFORTS = ("XS", "S", "M", "L", "XL")
CONTEXT = 3
SECRET = re.compile(r"(AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|xox[abpr]-[0-9A-Za-z-]{10,}|gh[pousr]_[0-9A-Za-z]{30,}|sk-[0-9A-Za-z_-]{20,}|(?i:(password|passwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token)\s*[:=]\s*['\"][^'\"\s]{6,}['\"])|(?i:(postgres|postgresql|mysql|mongodb(\+srv)?|redis)://[^\s'\"]+:[^\s'\"@]+@))")


def is_action(f):
    if f.get("act") is True:
        return True
    return f.get("act") is not False and f.get("sev") in ("loss", "risk") and bool(f.get("x")) and f.get("x") != "—"


def main():
    ap = argparse.ArgumentParser(description="Build a flow lens page from a spec and the source files it cites.")
    ap.add_argument("--spec", required=True)
    ap.add_argument("--src", required=True)
    ap.add_argument("--template", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--strict", action="store_true", help="treat warnings as errors")
    args = ap.parse_args()

    try:
        spec = json.load(open(args.spec, encoding="utf-8"))
    except json.JSONDecodeError as e:
        sys.exit(f"ERROR spec is not valid JSON: {e}")
    tree, findings = spec.get("tree"), spec.get("findings", [])
    has_map = tree is not None
    if has_map and (not isinstance(tree, dict) or tree.get("id") != "root"):
        sys.exit('ERROR spec.tree must be an object with "id": "root", or left out for a report without a flow map')
    meta = spec.setdefault("meta", {})
    path_map = meta.get("pathMap", [])
    src_root = os.path.realpath(args.src)
    cache, ids, errors, warnings = {}, {}, [], []
    lanes = [l.get("id") for l in (tree or {}).get("lanes", [])]
    facet_ids = {o[0] for o in (meta.get("facet") or {}).get("options", [])}

    def lines(f):
        if f not in cache:
            p = os.path.realpath(os.path.join(src_root, f))
            if os.path.commonpath([p, src_root]) != src_root:
                errors.append(f"source path escapes --src: {f}")
                cache[f] = []
            elif not os.path.isfile(p):
                errors.append(f"missing source file: {f}")
                cache[f] = []
            else:
                cache[f] = open(p, encoding="utf-8", errors="replace").read().split("\n")
        return cache[f]

    def display(f):
        for a, b in path_map:
            if f.startswith(a):
                return b + f[len(a):]
        return f

    def walk(n, parent):
        nid = n.get("id")
        if not nid:
            errors.append(f"a block under {parent['id'] if parent else 'the root'} has no id")
            return
        if nid in ids:
            errors.append(f"duplicate id: {nid}")
        ids[nid] = n
        if not n.get("t"):
            warnings.append(f"{nid}: no title (t)")
        kids = n.get("kids", [])
        kid_ids = [k.get("id") for k in kids]
        if kids and n.get("layout", "flow") == "flow":
            for k in kids:
                if "at" not in k:
                    errors.append(f"{k.get('id')}: a child of a flow layout needs at")
        if parent is None:
            for k in kids:
                if len(lanes) > 1 and not k.get("modes"):
                    warnings.append(f"{k.get('id')}: root block has no modes, so it disappears when a lane is filtered")
                for m in k.get("modes", []):
                    if m not in lanes:
                        errors.append(f"{k.get('id')}: mode {m} is not a lane id")
        for r in n.get("rt", []):
            if facet_ids and r not in facet_ids:
                warnings.append(f"{nid}: rt value {r} is not a facet option")
        for blk in n.get("code", []):
            L = lines(blk.get("f", ""))
            if not L:
                continue
            a, b = blk.get("a", 0), min(blk.get("b", 0), len(L))
            if a < 1 or a > b:
                errors.append(f"{nid}: bad range {blk.get('f')}:{blk.get('a')}-{blk.get('b')}")
                continue
            if b - a > 160:
                warnings.append(f"{nid}: code block {blk['f']}:{a}-{b} is {b - a + 1} lines; split it so readers can follow")
            for i, line in enumerate(L[a - 1:b], a):
                if SECRET.search(line):
                    errors.append(f"{nid}: possible secret at {blk['f']}:{i}; cut that line out of the range or mask it in the spec's source copy")
            blk["b"], blk["src"], blk["path"] = b, L[a - 1:b], display(blk["f"])
        for e in n.get("edges", []):
            for end in (e.get("a"), e.get("b")):
                if end not in kid_ids:
                    errors.append(f"{nid}: edge end {end} is not a child of {nid}")
        for k in kids:
            walk(k, n)

    if has_map:
        walk(tree, None)
    for n in ids.values():
        for port in ("inp", "out"):
            v = n.get(port)
            if v and v not in ids:
                errors.append(f"{n['id']}: {port} points at unknown block {v}")

    fids, no_owner = set(), []
    for f in findings:
        fid = f.get("id")
        if not fid:
            errors.append("a finding has no id")
            continue
        if fid in fids:
            errors.append(f"duplicate finding id: {fid}")
        fids.add(fid)
        if f.get("sev") not in SEVS:
            errors.append(f"{fid}: sev must be one of {'|'.join(SEVS)}")
        for k in ("t", "p", "x"):
            if f.get("sev") in ("loss", "risk") and not f.get(k):
                warnings.append(f"{fid}: empty {k}")
        for tag in f.get("tags", []):
            if tag != "shared" and lanes and tag not in lanes and tag not in facet_ids:
                warnings.append(f"{fid}: tag {tag} is not a lane id, a facet option or 'shared'")
        if has_map and f.get("node") not in ids:
            errors.append(f"{fid}: unknown node {f.get('node')}")
            continue
        if not has_map and not f.get("hl"):
            warnings.append(f"{fid}: no hl; without a flow map the finding's code is shown from hl, so cite the lines")
        hl = []
        for h in f.get("hl", []):
            h = {"f": h[0], "a": h[1], "b": h[2]} if isinstance(h, list) else h
            L = lines(h["f"])
            if L and not (1 <= h["a"] <= h["b"] <= len(L)):
                errors.append(f"{fid}: highlight {h['f']}:{h['a']}-{h['b']} is outside the file ({len(L)} lines)")
            elif L:
                print(f'{fid:22} {h["f"].split("/")[-1]}:{h["a"]}  {L[h["a"] - 1].strip()[:90]}')
            if has_map:
                shown = any(b.get("f") == h["f"] and b.get("a", 0) <= h["a"] <= b.get("b", 0) for b in ids[f["node"]].get("code", []))
                if not shown:
                    warnings.append(f"{fid}: highlight {h['f']}:{h['a']} is outside the code shown on {f['node']}")
            hl.append(h)
        f["hl"] = hl
        if not has_map:
            ctx = []
            for h in hl:
                L = lines(h["f"])
                if not L or not (1 <= h["a"] <= h["b"] <= len(L)):
                    continue
                a, b = max(1, h["a"] - CONTEXT), min(len(L), h["b"] + CONTEXT)
                for i, line in enumerate(L[a - 1:b], a):
                    if SECRET.search(line):
                        errors.append(f"{fid}: possible secret at {h['f']}:{i}; cut that line out of the cited range")
                ctx.append({"f": h["f"], "a": a, "b": b, "src": L[a - 1:b], "path": display(h["f"])})
            f["ctx"] = ctx
        if is_action(f):
            if not f.get("owner"):
                no_owner.append(fid)
            if f.get("effort") and str(f["effort"]) not in EFFORTS:
                warnings.append(f"{fid}: effort {f['effort']} is not one of {'|'.join(EFFORTS)}")
    for n in ids.values():
        for e in n.get("edges", []):
            for lk in e.get("leak", []):
                if lk not in fids:
                    errors.append(f"{n['id']}: edge leak {lk} is not a finding id")
    if no_owner:
        warnings.append(f"{len(no_owner)} action(s) have no owner ({', '.join(no_owner)}); set owner so readers know who acts, or ask the person")
    if not meta.get("kpis"):
        warnings.append("no kpis: the Quick insights chapter needs at least one card with the biggest business impact")
    if not meta.get("headline"):
        warnings.append("no headline: state the main finding in one sentence")
    cards = meta.get("kpis", [])[:5]
    for i, k in enumerate(cards, 1):
        if not k.get("t"):
            warnings.append(f"kpi {i}: no t; write the card's takeaway as a plain sentence of 3-8 words with a verb")
        else:
            words = len(str(k["t"]).split())
            if words < 3:
                warnings.append(f"kpi {i}: title '{k['t']}' reads like a label; write the takeaway as a plain sentence of 3-8 words with a verb")
            elif words > 8:
                warnings.append(f"kpi {i}: title has {words} words; keep the takeaway to 8 words or fewer")
        if len(str(k.get("l", ""))) > 80:
            warnings.append(f"kpi {i}: l is {len(str(k['l']))} characters; keep it to one short line and move detail to the finding")
    if len(cards) >= 3 and all(str(k.get("v", "")).strip().endswith("%") for k in cards):
        warnings.append("every card's number is a percentage; give each card the unit that makes its point (hours, calls, rows, '2 in 3 calls')")
    if len(meta.get("kpis", [])) > 5:
        warnings.append(f"{len(meta['kpis'])} kpis: only the first 5 are shown, so put the biggest business impact first")
    for c in spec.get("coverage", []):
        if len(c) != 3 or c[1] not in COVER:
            errors.append(f"coverage entry {c[:1]} needs [title, one of {'|'.join(COVER)}, [items]]")

    for w in warnings:
        print("WARN", w)
    for e in errors:
        print("ERROR", e)
    if errors or (args.strict and warnings):
        sys.exit(1)
    data = json.dumps({"meta": meta, "tree": tree if has_map else None, "findings": findings, "coverage": spec.get("coverage", [])}, ensure_ascii=False)
    html = open(args.template, encoding="utf-8").read()
    if "/*DATA*/null" not in html:
        sys.exit("ERROR the template has no /*DATA*/null placeholder")
    html = html.replace("/*DATA*/null", data.replace("</", "<\\/"))
    open(args.out, "w", encoding="utf-8").write(html)
    counts = {s: sum(1 for f in findings if f.get("sev") == s) for s in SEVS}
    acts = sum(1 for f in findings if is_action(f))
    shape = f"{len(ids)} blocks" if has_map else "no flow map"
    print(f"OK {args.out} {len(html):,} bytes, {shape}, {acts} action{'' if acts == 1 else 's'}, {len(findings)} findings "
          f"({counts['loss']} confirmed, {counts['risk']} risk, {counts['fixed']} fixed, {counts['good']} good), {len(warnings)} warnings")


main()
