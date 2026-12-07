import asyncio, os, sys
from playwright.async_api import async_playwright
async def main(beats):
    async with async_playwright() as p:
        exe = "/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None
        b = await (p.chromium.launch(executable_path=exe) if exe else p.chromium.launch())
        pg = await b.new_page(viewport={"width": 1920, "height": 1080})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        await pg.goto("file://" + os.path.join(os.path.dirname(os.path.abspath(__file__)), "index.html"))
        await pg.wait_for_function("window.READY", timeout=30000)
        B = 60 / 120.19
        for bt in beats:
            await pg.evaluate(f"window.seek({bt * B})")
            await pg.screenshot(path=os.path.join(os.path.dirname(os.path.abspath(__file__)), "work", f"st_{bt:06.2f}.jpg"), type="jpeg", quality=80)
        print(errs[:5])
        await b.close()
asyncio.run(main([float(x) for x in sys.argv[1:]]))
