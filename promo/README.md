# flow-lens promo video

The 60-second promo for flow-lens: [`brag-output/brag.mp4`](brag-output/brag.mp4).

It is a React page animated with [Framer Motion](https://www.framer.com/motion/). Every frame is a pure function of time, using Framer Motion's own spring physics sampled at that moment, so the render is exact and repeatable. The content is the made-up orders pipeline from [`../flow-lens/examples`](../flow-lens/examples); no real company code or data.

## Files

| Path | What it is |
|---|---|
| `src/time.js` | Beat grid (120.19 BPM), Framer Motion spring sampling, ramps and typing helpers |
| `src/data.js` | Palette and all on-screen content |
| `src/App.jsx` | The scenes: hook, reveal, Claude chat, the lens (overview, zoom, code, ledger, full screen), features, outro |
| `src/main.jsx` | Measures text after fonts load, mounts the app, exposes `window.seek(t)` |
| `index.html` | The 1920×1080 stage |
| `render.py` | Renders every frame with Playwright (6 samples per frame for motion blur) |
| `audio.py` | Builds the soundtrack: music cut on a downbeat, sound effects placed on their peaks, mastered to −14 LUFS |
| `brag-output/` | `brag.mp4`, the poster `brag.jpg`, the storyboard `brag-plan.md` and `share-copy.txt` |

## Re-render

Requires Node 18+, Python 3, Playwright with Chromium, ffmpeg, and numpy.

```bash
cd promo
npm install
npm run build
python3 render.py 2 work/frames
python3 audio.py path/to/happy-beats-business-moves-vol-1-by-ende-dot-app.mp3 path/to/sfx work/mix.wav
ffmpeg -framerate 180 -i work/frames/%06d.jpg \
  -vf "tmix=frames=6,select='eq(mod(n\,6)\,5)',setpts=N/30/TB,format=yuv420p" \
  -r 30 -c:v libx264 -crf 18 work/video.mp4
ffmpeg -i work/video.mp4 -i work/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest brag-output/brag.mp4
```

To preview a single moment, open `index.html` after `npm run build` and run `seek(27)` in the browser console.

## Credits

- Music: "Happy Beats / Business Moves Vol. 1" by Sascha Ende, [ende.app](https://ende.app/en), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Sound effects: [Kenney](https://kenney.nl/) (CC0).
- Fonts: Geist and Geist Mono.
