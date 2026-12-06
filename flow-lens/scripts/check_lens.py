import asyncio
import os
import shutil
import sys

from playwright.async_api import async_playwright

VIEWS = [("light", 1440, 900, False), ("dark", 1440, 900, False), ("light", 390, 844, True)]


async def main(path, outdir, ids):
    os.makedirs(outdir, exist_ok=True)
    url = "file://" + os.path.abspath(path)
    errors = []
    async with async_playwright() as p:
        exe = next((c for c in ("/usr/bin/google-chrome", shutil.which("chromium") or "", shutil.which("google-chrome") or "") if c and os.path.exists(c)), None)
        browser = await (p.chromium.launch(executable_path=exe) if exe else p.chromium.launch())
        for scheme, w, h, mobile in VIEWS:
            tag = f"{scheme}-{w}"
            page = await browser.new_page(viewport={"width": w, "height": h}, color_scheme=scheme, is_mobile=mobile)
            page.on("pageerror", lambda e, tag=tag: errors.append(f"{tag}: {e}"))
            page.on("console", lambda m, tag=tag: errors.append(f"{tag}: console {m.text}") if m.type == "error" else None)
            await page.goto(url)
            await page.wait_for_timeout(1500)
            await page.screenshot(path=f"{outdir}/{tag}-0-root.png", full_page=mobile)
            wide = await page.evaluate("(() => { const l = document.getElementById('lens'); return [l.clientWidth, l.scrollWidth, l.clientHeight, l.scrollHeight] })()")
            print(tag, "root lens client/scroll width", wide[0], wide[1], "height", wide[2], wide[3])
            for i, node in enumerate(ids if not mobile else ids[:1], 1):
                await page.goto(f"{url}#{node}")
                await page.reload()
                await page.wait_for_timeout(1500)
                await page.screenshot(path=f"{outdir}/{tag}-{i}-{node}.png", full_page=mobile)
            await page.close()
        await browser.close()
    print("ERRORS" if errors else "no page errors", *errors, sep="\n")
    print("screenshots in", os.path.abspath(outdir))


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit("usage: check_lens.py lens.html out_dir [block-id ...]")
    asyncio.run(main(sys.argv[1], sys.argv[2], sys.argv[3:]))
