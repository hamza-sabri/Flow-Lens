import asyncio
import os
import sys
import time

from playwright.async_api import async_playwright

FPS = 30
SUB = 6
HERE = os.path.dirname(os.path.abspath(__file__))


async def worker(w, nw, out):
    async with async_playwright() as p:
        exe = "/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None
        b = await (p.chromium.launch(executable_path=exe) if exe else p.chromium.launch())
        pg = await b.new_page(viewport={"width": 1920, "height": 1080})
        await pg.goto("file://" + os.path.join(HERE, "index.html"))
        await pg.wait_for_function("window.READY", timeout=60000)
        dur = await pg.evaluate("window.DURATION")
        n = round(dur * FPS)
        per = (n + nw - 1) // nw
        t0 = time.time()
        for k in range(w * per, min(n, (w + 1) * per)):
            for j in range(SUB):
                f = os.path.join(out, f"{k * SUB + j:06d}.jpg")
                if os.path.exists(f):
                    continue
                await pg.evaluate(f"window.seek({(k + j / SUB) / FPS})")
                await pg.screenshot(path=f, type="jpeg", quality=92)
            if k % 150 == 0:
                print(w, k, n, round(time.time() - t0), flush=True)
        await b.close()


async def main(nw, out):
    os.makedirs(out, exist_ok=True)
    await asyncio.gather(*(worker(w, nw, out) for w in range(nw)))


if __name__ == "__main__":
    asyncio.run(main(int(sys.argv[1]) if len(sys.argv) > 1 else 2, sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, "work", "frames")))
