import { spring, interpolate, easeOut, easeInOut } from "framer-motion";

export const BPM = 120.19;
export const B = 60 / BPM;
export const BEATS = 120;
export const T = BEATS * B;
export const b = (n) => n * B;

const gens = new Map();
function gen(stiffness, damping, mass) {
  const key = `${stiffness}|${damping}|${mass}`;
  if (!gens.has(key)) {
    gens.set(key, spring({ keyframes: [0, 1], stiffness, damping, mass, restDelta: 0.00001, restSpeed: 0.00001 }));
  }
  return gens.get(key);
}

export const SOFT = [170, 26, 1];
export const SNAPPY = [260, 30, 1];
export const CAMERA = [60, 17, 1];
export const FOLLOWK = [36, 13, 1];
export const CURSOR = [120, 22, 1];

export function step(tau, cfg = SOFT) {
  if (tau <= 0) return 0;
  const g = gen(cfg[0], cfg[1], cfg[2]);
  return g.next(tau * 1000).value;
}

export function track(v0, changes, cfg = SOFT) {
  const d = [];
  let prev = v0;
  for (const c of changes) {
    d.push([b(c[0]), c[1] - prev, c[2] || cfg]);
    prev = c[1];
  }
  return (t) => {
    let v = v0;
    for (const [ti, dv, k] of d) v += dv * step(t - ti, k);
    return v;
  };
}

export const ramp = (t, a, z, ease = easeOut) => interpolate([b(a), b(z)], [0, 1], { clamp: true, ease })(t);
export const ramp2 = (t, a, z) => ramp(t, a, z, easeInOut);

export function win(t, a, z, fin = 0.4, fout = 0.3) {
  const i = ramp(t, a, a + fin);
  const o = 1 - ramp(t, z, z + fout, easeInOut);
  return t < b(a) || t > b(z + fout) ? 0 : Math.min(i, o);
}

export function fade(v, blur = 12) {
  return {
    opacity: v,
    filter: v < 0.999 ? `blur(${((1 - v) * blur).toFixed(2)}px)` : "none",
    visibility: v < 0.002 ? "hidden" : "visible",
  };
}

export function charTimes(startBeat, text, cps = 0.11) {
  const out = [];
  let acc = 0;
  for (let i = 0; i < text.length; i++) {
    acc += i % 3 === 2 ? 1.6 : 1;
    out.push(b(startBeat) + acc * cps);
  }
  return out;
}

export function typed(t, startBeat, text, cps = 0.11) {
  const ts = charTimes(startBeat, text, cps);
  let n = 0;
  for (let i = 0; i < ts.length; i++) if (t >= ts[i]) n = i + 1;
  return n;
}
