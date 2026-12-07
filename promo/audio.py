import subprocess
import sys

import numpy as np

SR = 48000
BPM = 120.19
B = 60 / BPM
T = 120 * B
MUSIC_START = 3.0186 + 8 * B


def load(path, ch=2):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, ch).copy()


def char_times(start_beat, text, cps):
    out, acc = [], 0
    for i in range(len(text)):
        acc += 1.6 if i % 3 == 2 else 1
        out.append(start_beat * B + acc * cps)
    return out


def main(music, sfx_dir, out_wav):
    n = int(round(T * SR))
    mix = load(music)
    i0 = int(round(MUSIC_START * SR))
    out = mix[i0:i0 + n].copy() * 0.9
    cache = {}

    def place(name, sec, gain):
        if name not in cache:
            a = load(f"{sfx_dir}/{name}")
            cache[name] = (a, int(np.argmax(np.abs(a).max(axis=1))))
        a, pk = cache[name]
        st = int(round(sec * SR)) - pk
        s0, e0 = max(0, st), min(n, st + len(a))
        if e0 > s0:
            out[s0:e0] += a[s0 - st:e0 - st] * gain

    for c in [31, 33, 35, 45, 57, 64, 76, 78, 82, 84, 90, 94]:
        place("ui/click2.ogg", c * B, 0.5)
    for c in [8.3, 16, 45.6, 57.6, 64.5, 76, 78, 80, 88, 90.2, 94.2, 96, 112.2]:
        place("impact/impactSoft_medium_001.ogg", c * B, 0.42)
    for c in [6.8, 51.8, 52.8]:
        place("interface/bong_001.ogg", c * B, 0.4)
    for c in [25.6, 26.6, 27.6, 28.6, 37.2, 39, 97.6, 99.6, 101.6, 103.6]:
        place("interface/select_008.ogg", c * B, 0.16)
    k = 0
    for start, text, cps in [(0.6, "Where does your data leak?", 0.085), (17.4, "/flow-lens  where do we lose data in this pipeline?", 0.085)]:
        for i, tt in enumerate(char_times(start, text, cps)):
            if text[i] == " ":
                continue
            k += 1
            place(f"keyboard/keypress-{(k % 10) + 1:03d}.wav", tt, 0.14)
    place("keyboard/keypress-003.wav", 24 * B, 0.35)
    fade = int(1.4 * SR)
    out[-fade:] *= np.linspace(1, 0, fade)[:, None] ** 1.5
    fin = int(0.03 * SR)
    out[:fin] *= np.linspace(0, 1, fin)[:, None]
    out.astype(np.float32).tofile(out_wav + ".f32")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", out_wav + ".f32", "-af", "loudnorm=I=-14:TP=-1:LRA=11", "-ar", str(SR), "-c:a", "pcm_s16le", out_wav], check=True)
    print("audio", round(n / SR, 3), "s ->", out_wav)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3])
