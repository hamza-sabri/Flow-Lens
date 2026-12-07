import React from "react";
import { motion } from "framer-motion";
import { B, b, T, track, ramp, ramp2, win, fade, typed, charTimes, step, SOFT, SNAPPY, CAMERA, CURSOR, FOLLOWK } from "./time.js";
import { C, TINT, HOOK, PROMPT, FILES, QUESTIONS, MAP, CODE, LEDGER, FEATURES } from "./data.js";

export const M = {};

const SHAPES = {
  none: [360, 70, 35, 960, 640],
  chat: [1500, 880, 28, 960, 505],
  lens: [1780, 900, 28, 960, 505],
  ledger: [1500, 860, 28, 960, 505],
  full: [1920, 1080, 0, 960, 540],
  feat: [1180, 800, 32, 960, 505],
  outro: [1300, 620, 40, 960, 505],
};
const SCH = [[16, "chat"], [45.6, "lens"], [80, "ledger"], [88, "lens"], [90.2, "full"], [94.2, "lens"], [96, "feat"], [112, "outro"]];
const shapeTrack = (i) => track(SHAPES.none[i], SCH.map(([bt, k]) => [bt, SHAPES[k][i]]), SOFT);
const SW = shapeTrack(0), SH = shapeTrack(1), SR = shapeTrack(2), SX = shapeTrack(3), SY = shapeTrack(4);
const SOP = track(0, [[15.8, 1]], SNAPPY);

const CL = { x: 960 - 750, y: 505 - 440 };
const LL = { x: 960 - 890, y: 505 - 450 };
const LG = { x: 960 - 750, y: 505 - 430 };

const COL = [160, 570, 980, 1390];
const LANEY = [250, 575];
const CW = 250, CH = 190;
const WY = [LANEY[0] + 85, LANEY[1] + 85];
const SPY = (LANEY[0] + LANEY[1] + CH) / 2;
const OPTX = 740;
const optW = (s) => Math.round(s.length * 9.6 + 40);
const optPos = (qi, oi) => {
  let x = OPTX;
  for (let k = 0; k < oi; k++) x += optW(QUESTIONS[qi][1][k]) + 10;
  return x;
};
const QY = [318, 388, 458];

const CODELINE = 38, CODETOP = 140 + 48;
const HL = { x: LL.x + 60 + 520, y: LL.y + CODETOP + 7 * CODELINE + 57 };

const CAM = [[5.6, 1, 960, 540], [16.5, 1.4, 960, 862], [23.6, 1, 960, 540], [56.7, 2.3, LL.x + 980 + 125, LL.y + SPY], [58.2, 1, 960, 540], [63.7, 2.3, LL.x + 1150, LL.y + 470], [65.2, 1, 960, 540], [67.6, 1.4, HL.x, HL.y], [70.4, 1, 960, 540], [76, 0.86, 960, 540], [76.6, 1, 960, 540], [78, 0.86, 960, 540], [78.6, 1, 960, 540]];
const CS = track(1.55, CAM.map((k) => [k[0], k[1]]), CAMERA);
const CX = track(960, CAM.map((k) => [k[0], k[2]]), CAMERA);
const CY = track(470, CAM.map((k) => [k[0], k[3]]), CAMERA);

let FOLLOW = null;
function setupFollow() {
  const ch = [];
  const hx0 = 960 - M.hook[M.hook.length - 1] / 2;
  charTimes(0.6, HOOK, 0.085).forEach((tt, i) => ch.push([tt / B, hx0 + M.hook[i + 1] - 40]));
  ch.push([5.8, 960]);
  ch.push([16.4, CL.x + 290 + 200]);
  charTimes(17.4, PROMPT, 0.085).forEach((tt, i) => ch.push([tt / B, CL.x + 290 + M.prompt[i + 1] - 60]));
  ch.push([23.8, 960]);
  FOLLOW = track(hookCenter(), ch, FOLLOWK);
}
function hookCenter() {
  return 960 - M.hook[M.hook.length - 1] / 2 + 200;
}

const CUR = [[16.3, 1660, 960], [30.4, CL.x + optPos(0, 0) + 50, CL.y + QY[0] + 16], [31, CL.x + optPos(0, 0) + 50, CL.y + QY[0] + 16], [32.4, CL.x + optPos(1, 0) + 60, CL.y + QY[1] + 16], [33, CL.x + optPos(1, 0) + 60, CL.y + QY[1] + 16], [34.4, CL.x + optPos(2, 0) + 70, CL.y + QY[2] + 16], [35, CL.x + optPos(2, 0) + 70, CL.y + QY[2] + 16], [36, 1600, 900], [44.2, CL.x + 280 + 200, CL.y + 664 + 40], [45, CL.x + 280 + 200, CL.y + 664 + 40], [47, 1640, 900], [56.2, LL.x + 980 + 125, LL.y + SPY], [57, LL.x + 980 + 125, LL.y + SPY], [59.2, 1600, 940], [63.2, LL.x + 1150, LL.y + 470], [64, LL.x + 1150, LL.y + 470], [65.6, 1700, 960], [75.2, LL.x + 90, LL.y + 50], [76, LL.x + 90, LL.y + 50], [78, LL.x + 90, LL.y + 50], [79.6, 1600, 920], [81.4, LG.x + 40 + 180 + 90, LG.y + 128], [82, LG.x + 40 + 180 + 90, LG.y + 128], [83.4, LG.x + 40 + 540 + 90, LG.y + 128], [84, LG.x + 40 + 540 + 90, LG.y + 128], [85, 1600, 940], [89.4, LL.x + 1716, LL.y + 52], [90, LL.x + 1716, LL.y + 52], [93.4, 1786, 92], [94, 1786, 92], [95.4, 1640, 980]];
const CURX = track(1900, CUR.map((c) => [c[0], c[1]]), CURSOR);
const CURY = track(1100, CUR.map((c) => [c[0], c[2]]), CURSOR);
const CLICKS = [31, 33, 35, 45, 57, 64, 76, 78, 82, 84, 90, 94];
const PRESS = track(1, CLICKS.flatMap((c) => [[c - 0.08, 0.82, SNAPPY], [c + 0.16, 1, SNAPPY]]), SNAPPY);
const HOVER = track(1, [[44, 1.3], [45.3, 1], [56.3, 1.3], [57.2, 1], [63.3, 1.3], [64.2, 1], [89.5, 1.3], [90.2, 1]], SNAPPY);
const CURV = (t) => win(t, 16.2, 96.4, 0.6, 0.5);

const TABL = track(0, [[86, 0]]);
const LEDL = track(0, [[82, 180, [240, 30, 1]], [84, 540, [120, 22, 1]]]);
const LEDR = track(180, [[82, 360, [120, 22, 1]], [84, 720, [240, 30, 1]]]);

const CAPS = [[16.6, 23.6, "Use it from Claude, in plain words"], [29.4, 36.6, "It asks before it maps"], [37, 45.2, "Then traces every hop and builds the lens"], [48.4, 55.8, "Data flows along every wire. Leaks drip where it's lost"], [56.3, 63.8, "Click any block to zoom in"], [64.6, 75.8, "Down to the exact line, with the fix"], [76.2, 79.8, "Back zooms out one level at a time"], [80.4, 87.8, "The ledger: every finding, worst first"], [88.4, 95.8, "Full screen: just the chart"]];

const abs = (x, y, w, h, extra = {}) => ({ position: "absolute", left: x, top: y, width: w, height: h, ...extra });
const font = (w, s, f = "Geist") => ({ fontFamily: `${f}, system-ui, sans-serif`, fontWeight: w, fontSize: s });

function Tally({ tal, x, y, w }) {
  const segs = [];
  for (const k of ["loss", "risk", "fixed", "good"]) for (let i = 0; i < (tal[k] || 0); i++) segs.push(k);
  const txt = ["loss", "risk", "fixed", "good"].filter((k) => tal[k]);
  const names = { loss: "confirmed", risk: "risk", fixed: "fixed", good: "good" };
  return (
    <>
      <div style={abs(x, y, w, 6, { display: "flex", gap: 4 })}>
        {segs.map((k, i) => <i key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: C[k], display: "block" }} />)}
      </div>
      <div style={abs(x, y + 16, w, 22, { ...font(500, 15), color: C.mute, whiteSpace: "nowrap" })}>
        {txt.length ? txt.map((k, i) => <span key={k}>{i ? " · " : ""}<b style={{ color: C[k], fontWeight: 600 }}>{tal[k]}</b> {names[k]}</span>) : "no findings"}
      </div>
    </>
  );
}

function Card({ x, y, w, h, title, sub, tal, link, sel = 0, lift = 0, dashed }) {
  return (
    <motion.div style={{ ...abs(x, y, w, h), background: dashed ? "#f7f8fb" : C.sf, border: `${sel > 0.5 ? 2 : 1}px ${dashed ? "dashed" : "solid"} ${sel > 0.5 ? C.flow : C.line}`, borderRadius: 18, boxShadow: lift ? `0 ${20 * lift}px ${40 * lift}px -22px rgba(29,35,48,${0.35 * lift})` : "0 1px 2px rgba(29,35,48,.04)", y: -6 * lift, overflow: "hidden" }}>
      <div style={abs(20, 16, w - 40, 30, { ...font(600, 21), color: C.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" })}>{title}</div>
      <div style={abs(20, 48, w - 40, 40, { ...font(400, 15), color: C.mute, lineHeight: 1.35 })}>{sub}</div>
      {tal && <Tally tal={tal} x={20} y={h - 74} w={w - 40} />}
      {link && <div style={abs(20, h - 34, w - 40, 22, { ...font(600, 15), color: C.flow })}>{link} ›</div>}
    </motion.div>
  );
}

function Wire({ x1, y1, x2, y2, t, k = 0, pr = 1, curve = false, w = 4 }) {
  const d = curve ? `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}` : `M${x1} ${y1} L${x2} ${y2}`;
  const len = curve ? Math.hypot(x2 - x1, y2 - y1) * 1.15 : Math.hypot(x2 - x1, y2 - y1);
  const dots = [0, 1, 2].map((i) => {
    const u = ((t / 1.6 + i / 3 + k * 0.13) % 1 + 1) % 1;
    const bez = (a, b2, c, d2, s) => (1 - s) ** 3 * a + 3 * (1 - s) ** 2 * s * b2 + 3 * (1 - s) * s * s * c + s ** 3 * d2;
    const px = curve ? bez(x1, (x1 + x2) / 2, (x1 + x2) / 2, x2, u) : x1 + (x2 - x1) * u;
    const py = curve ? bez(y1, y1, y2, y2, u) : y1 + (y2 - y1) * u;
    const o = Math.min(1, u / 0.15, (1 - u) / 0.15);
    return <circle key={i} cx={px} cy={py} r={5} fill={C.flow} opacity={pr >= 1 ? o : 0} />;
  });
  return (
    <g>
      <path d={d} fill="none" stroke={C.flowsoft} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${len * pr} ${len + 10}`} />
      <path d={d} fill="none" stroke={C.flow} strokeWidth={w * 0.6} strokeDasharray="5 11" strokeDashoffset={-t * 44} opacity={pr >= 1 ? 0.85 : 0} />
      {dots}
    </g>
  );
}

function Drip({ x, y1, y2, t, sev, a }) {
  const u = ((t / 1.1) % 1 + 1) % 1;
  return (
    <g opacity={a}>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke={C[sev]} strokeWidth={2.5} strokeDasharray="3 6" />
      <circle cx={x} cy={y1 + (y2 - y1) * u} r={4.5} fill={C[sev]} opacity={1 - u} />
    </g>
  );
}

function Chip({ x, y, text, sev, a, solid }) {
  const [bg, bd] = sev ? TINT[sev] : ["#fff", C.line];
  return (
    <motion.div style={{ position: "absolute", left: x, top: y, x: "-50%", scale: 0.9 + 0.1 * a, opacity: a, background: solid ? "#fff" : bg, border: `1px solid ${bd}`, color: sev ? C[sev] : C.mute, borderRadius: 999, padding: "6px 14px", ...font(600, 15), whiteSpace: "nowrap" }}>{text}</motion.div>
  );
}

function Hook({ t }) {
  const v = win(t, 0, 8.1, 0.01, 0.35);
  const n = typed(t, 0.6, HOOK, 0.085);
  const full = M.hook[M.hook.length - 1];
  const x0 = 960 - full / 2;
  const pr = ramp(t, 5.2, 6.6);
  const dripA = ramp(t, 6.8, 7.2);
  return (
    <div style={{ ...abs(0, 0, 1920, 1080), ...fade(v) }}>
      <div style={abs(x0, 410, full + 40, 130, { ...font(700, 104), letterSpacing: "-0.035em", color: C.ink, whiteSpace: "pre" })}>{HOOK.slice(0, n)}</div>
      <div style={abs(x0 + M.hook[n] + 6, 425, 6, 108, { background: C.flow, borderRadius: 3, opacity: n < HOOK.length ? 1 : (Math.floor(t / 0.45) % 2 ? 0 : 1) })} />
      <svg width={1920} height={1080} style={abs(0, 0, 1920, 1080)}>
        <Wire x1={560} y1={640} x2={1360} y2={640} t={t} pr={pr} w={6} />
        <Drip x={1080} y1={644} y2={720} t={t} sev="loss" a={dripA} />
      </svg>
      <Chip x={1080} y={726} text="silently dropped" sev="loss" a={ramp(t, 7.1, 7.5)} />
    </div>
  );
}

function Reveal({ t }) {
  const v = win(t, 8.3, 16, 0.4, 0.3);
  const s = 0.9 + 0.1 * step(t - b(8.3), SOFT);
  return (
    <div style={{ ...abs(0, 0, 1920, 1080), ...fade(v) }}>
      <motion.div style={{ ...abs(0, 330, 1920, 60, { display: "flex", justifyContent: "center" }), opacity: ramp(t, 9, 9.5), y: 10 * (1 - ramp(t, 9, 9.5)) }}>
        <span style={{ ...font(600, 22), color: C.flow, background: "#eef1fe", border: "1px solid #d5dcfb", borderRadius: 999, padding: "8px 18px" }}>a Claude skill</span>
      </motion.div>
      <motion.div style={{ ...abs(0, 400, 1920, 180, { ...font(700, 168), letterSpacing: "-0.05em", color: C.ink, textAlign: "center" }), scale: s }}>flow-lens</motion.div>
      <div style={{ ...abs(260, 610, 1400, 100, { ...font(500, 36), color: C.mute, textAlign: "center", lineHeight: 1.35 }), opacity: ramp(t, 10.4, 11), filter: `blur(${(1 - ramp(t, 10.4, 11)) * 6}px)` }}>
        Maps any pipeline from source to API,<br />and shows exactly where data is lost.
      </div>
    </div>
  );
}

function Chat({ t }) {
  const n = typed(t, 17.4, PROMPT, 0.085);
  const sent = t >= b(24);
  const box = (a) => ({ opacity: a, transform: `translateY(${(1 - a) * 14}px)`, filter: a < 1 ? `blur(${(1 - a) * 6}px)` : "none" });
  return (
    <>
      <div style={abs(0, 0, 1500, 60, { borderBottom: `1px solid ${C.line}` })}>
        <div style={abs(28, 16, 300, 28, { ...font(600, 20), color: C.ink })}>Claude</div>
        <div style={abs(1260, 14, 220, 32, { ...font(500, 15), color: C.mute, textAlign: "right" })}>orders-pipeline repo</div>
      </div>
      {sent && (
        <motion.div style={{ ...abs(1240 - M.bubble - 44, 84, M.bubble + 44, 52, { background: "#eef0f4", borderRadius: 18, ...font(500, 21), color: C.ink, padding: "13px 22px", whiteSpace: "nowrap" }), ...box(ramp(t, 24, 24.5)) }}>{PROMPT}</motion.div>
      )}
      <div style={{ ...abs(260, 160, 980, 30, { ...font(500, 20), color: C.ink }), ...box(ramp(t, 24.9, 25.4)) }}>
        <span style={{ color: C.flow, fontWeight: 600 }}>Claude</span>&nbsp;&nbsp;Reading the code first…
      </div>
      {FILES.map((f, i) => {
        const a = ramp(t, 25.6 + i, 26.1 + i);
        const x = 260 + FILES.slice(0, i).reduce((s, q) => s + q.length * 10.2 + 70, 0);
        return (
          <div key={f} style={{ ...abs(x, 204, f.length * 10.2 + 56, 40, { background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, ...font(500, 16, "Geist Mono"), color: C.ink, padding: "9px 14px", whiteSpace: "nowrap" }), ...box(a) }}>
            <span style={{ color: C.good, marginRight: 8 }}>✓</span>{f}
          </div>
        );
      })}
      <div style={{ ...abs(260, 270, 980, 30, { ...font(500, 20), color: C.ink }), ...box(ramp(t, 29.6, 30.1)) }}>Before I map it, three quick questions:</div>
      {QUESTIONS.map(([q, opts, pick], qi) => {
        const a = ramp(t, 30 + qi * 0.3, 30.5 + qi * 0.3);
        const chosen = t >= b(31 + qi * 2);
        return (
          <div key={q} style={{ ...abs(260, QY[qi] - 8, 980, 52, { background: "#fafbfc", border: `1px solid ${C.line}`, borderRadius: 14 }), ...box(a) }}>
            <div style={abs(20, 14, 440, 26, { ...font(500, 18), color: C.ink, whiteSpace: "nowrap" })}>{q}</div>
            {opts.map((o, oi) => {
              const on = chosen && oi === pick;
              return <div key={o} style={abs(optPos(qi, oi) - 260, 9, optW(o), 34, { borderRadius: 999, border: `1px solid ${on ? C.ink : C.line}`, background: on ? C.ink : "#fff", color: on ? "#fff" : C.mute, ...font(500, 16), display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${on ? 1 + 0.06 * (1 - step(t - b(31 + qi * 2), SNAPPY)) : 1})` })}>{o}</div>;
            })}
          </div>
        );
      })}
      <div style={{ ...abs(260, 538, 980, 30, { ...font(500, 20), color: C.ink }), ...box(ramp(t, 37.2, 37.7)) }}><span style={{ color: C.good }}>✓</span>&nbsp; Read 4 files and traced every hop</div>
      <div style={{ ...abs(260, 576, 980, 30, { ...font(500, 20), color: C.ink }), ...box(ramp(t, 39, 39.5)) }}>
        <span style={{ color: C.good }}>✓</span>&nbsp; <b style={{ color: C.loss }}>2 confirmed losses</b> · <b style={{ color: C.risk }}>5 risks</b> · <b style={{ color: C.good }}>1 good</b>
      </div>
      <div style={{ ...abs(260, 614, 980, 30, { ...font(500, 20), color: C.ink }), ...box(ramp(t, 40.6, 41.1)) }}>
        Building the lens…
        <div style={abs(220, 11, 320, 8, { background: "#eceef3", borderRadius: 4 })}>
          <div style={abs(0, 0, 320 * ramp2(t, 41, 43.4), 8, { background: C.flow, borderRadius: 4 })} />
        </div>
      </div>
      <motion.div style={{ ...abs(280, 664, 460, 80, { background: "#fff", border: `${t > b(44) && t < b(45.6) ? 2 : 1}px solid ${t > b(44) && t < b(45.6) ? C.flow : C.line}`, borderRadius: 16, boxShadow: "0 12px 30px -18px rgba(29,35,48,.35)" }), ...box(ramp(t, 43.6, 44.1)) }}>
        <svg width={54} height={40} style={abs(18, 20, 54, 40)}>
          <rect x={0} y={4} width={16} height={12} rx={3} fill={C.ink} />
          <rect x={0} y={24} width={16} height={12} rx={3} fill={C.ink} />
          <rect x={34} y={14} width={18} height={14} rx={3} fill={C.flow} />
          <path d="M16 10 C26 10 26 21 34 21 M16 30 C26 30 26 21 34 21" stroke={C.flow} strokeWidth={2} fill="none" />
        </svg>
        <div style={abs(88, 14, 340, 26, { ...font(600, 21), color: C.ink })}>Orders Lens</div>
        <div style={abs(88, 44, 340, 22, { ...font(400, 16), color: C.mute })}>Interactive page · private</div>
      </motion.div>
      <div style={abs(260, 764, 980, 84, { border: `1px solid ${sent ? C.line : C.flow}`, borderRadius: 20, background: "#fff", boxShadow: sent ? "none" : "0 0 0 4px #eef1fe" })}>
        <div style={abs(30, 26, 900, 34, { ...font(500, 26), color: C.ink, whiteSpace: "pre" })}>{sent ? "" : PROMPT.slice(0, n)}</div>
        {!sent && <div style={abs(30 + M.prompt[n] + 3, 24, 3, 36, { background: C.flow, borderRadius: 2 })} />}
        {sent && <div style={abs(30, 28, 400, 30, { ...font(400, 22), color: "#a3a9b8" })}>Reply…</div>}
      </div>
    </>
  );
}

function LensMap({ t, fsA = 0, tabSel = 0 }) {
  const draw = (lane, col) => ramp(t, 47.2 + lane * 0.8 + col * 0.25, 47.8 + lane * 0.8 + col * 0.25);
  const cards = MAP.cards;
  const whSel = t > b(56.3) && t < b(57.6);
  const head = 1 - fsA;
  return (
    <>
      <div style={{ ...abs(36, 26, 700, 80), opacity: head }}>
        <div style={{ ...font(600, 32), color: C.ink, letterSpacing: "-0.015em" }}>Orders pipeline</div>
        <div style={{ ...font(400, 17), color: C.mute, marginTop: 6 }}>Web and app orders, from raw events to the revenue API</div>
      </div>
      <div style={{ ...abs(1180, 26, 360, 52, { background: "#f6f7fa", border: `1px solid ${C.line}`, borderRadius: 16 }), opacity: head }}>
        <div style={abs(5 + tabSel * 120, 5, 110, 40, { background: C.ink, borderRadius: 12 })} />
        {["All", "Web", "App"].map((s, i) => <div key={s} style={abs(i * 120, 0, 120, 50, { display: "flex", alignItems: "center", justifyContent: "center", ...font(500, 18), color: i === tabSel ? "#fff" : C.mute })}>{s}</div>)}
      </div>
      <FsIcon t={t} />
      <div style={{ ...abs(36, 100, 1400, 30, { ...font(400, 16), color: C.mute, display: "flex", gap: 26 }), opacity: head }}>
        {[["loss", "Confirmed loss"], ["risk", "Silent risk, not sized"], ["fixed", "Fixed, keep watching"], ["good", "Works well"], ["flow", "Data moving along a wire"]].map(([k, l]) => <span key={k}><i style={{ display: "inline-block", width: 10, height: 10, borderRadius: 5, background: C[k], marginRight: 8 }} />{l}</span>)}
      </div>
      {MAP.stages.map((s, c) => <div key={s} style={{ ...abs(COL[c], 152, CW, 30, { ...font(500, 17), color: C.mute, borderBottom: `1px solid ${C.line}` }), opacity: ramp(t, 46.8 + c * 0.12, 47.3 + c * 0.12) }}>{s}</div>)}
      {MAP.lanes.map((l, i) => <div key={l} style={{ ...abs(36, LANEY[i] + 72, 100, 26, { ...font(600, 19), color: C.ink }), opacity: draw(i, 0) }}>{l}</div>)}
      <svg width={1780} height={900} style={abs(0, 0, 1780, 900)}>
        <Wire x1={COL[0] + CW} y1={WY[0]} x2={COL[1]} y2={WY[0]} t={t} k={0} pr={draw(0, 1)} />
        <Wire x1={COL[1] + CW} y1={WY[0]} x2={COL[2]} y2={SPY - 40} t={t} k={1} pr={draw(0, 2)} curve />
        <Wire x1={COL[0] + CW} y1={WY[1]} x2={COL[1]} y2={WY[1]} t={t} k={2} pr={draw(1, 1)} />
        <Wire x1={COL[1] + CW} y1={WY[1]} x2={COL[2]} y2={SPY + 40} t={t} k={3} pr={draw(1, 2)} curve />
        <Wire x1={COL[2] + CW} y1={SPY} x2={COL[3]} y2={SPY} t={t} k={4} pr={draw(1, 3)} />
        <Drip x={COL[1] + CW + 36} y1={WY[0] + 8} y2={WY[0] + 62} t={t} sev="loss" a={ramp(t, 51.6, 52)} />
        <Drip x={COL[1] + CW + 36} y1={WY[1] + 4} y2={WY[1] + 52} t={t} sev="loss" a={ramp(t, 52.6, 53)} />
      </svg>
      {Object.entries(cards).map(([id, c]) => {
        const a = c.span ? draw(1, c.col) : draw(c.lane, c.col);
        const y = c.span ? LANEY[0] : LANEY[c.lane];
        const h = c.span ? LANEY[1] + CH - LANEY[0] : CH;
        const lift = id === "wh" ? win(t, 56.2, 57.6, 0.3, 0.2) : 0;
        return (
          <div key={id} style={{ position: "absolute", left: 0, top: 0, opacity: a, transform: `translateY(${(1 - a) * 16}px)` }}>
            <Card x={COL[c.col]} y={c.span ? SPY - 105 : y} w={CW} h={c.span ? 210 : h} title={c.t} sub={c.s} tal={c.tal} link={c.link} sel={id === "wh" && whSel ? 1 : 0} lift={lift} />
          </div>
        );
      })}
      <Chip x={COL[0] + CW + 80} y={WY[0] - 46} text="120k orders/day" a={draw(0, 1)} solid />
      <Chip x={COL[0] + CW + 80} y={WY[1] - 46} text="45k events/day" a={draw(1, 1)} solid />
      <Chip x={COL[2] + CW + 80} y={SPY - 46} text="orders in USD" a={draw(1, 3)} solid />
      <Chip x={COL[1] + CW + 36} y={WY[0] + 66} text="stores dropped" sev="loss" a={ramp(t, 51.8, 52.2)} />
      <Chip x={COL[1] + CW + 36} y={WY[1] + 56} text="cents cut off" sev="loss" a={ramp(t, 52.8, 53.2)} />
    </>
  );
}

function FsIcon({ t }) {
  const m = track(0, [[90.2, 1], [94.2, 0]], SNAPPY)(t);
  const hover = win(t, 89.5, 90.3, 0.3, 0.2) + win(t, 93.5, 94.3, 0.3, 0.2);
  const d = m < 0.5 ? "M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" : "M6 2.5V6H2.5M13.5 6H10V2.5M10 13.5V10h3.5M2.5 10H6v3.5";
  return (
    <motion.div style={{ ...abs(1690, 26, 52, 52, { border: `1px solid ${C.line}`, borderRadius: 16, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }), scale: 1 + 0.08 * Math.min(1, hover), rotate: m * 90 }}>
      <svg width={24} height={24} viewBox="0 0 16 16" fill="none" stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
    </motion.div>
  );
}

function Back({ t, at }) {
  const p = at.reduce((s, c) => s + win(t, c - 0.1, c + 0.15, 0.08, 0.15), 0);
  return (
    <motion.div style={{ ...abs(36, 26, 110, 48, { border: `1px solid ${C.line}`, borderRadius: 14, background: "#fff", display: "flex", alignItems: "center", gap: 8, padding: "0 16px", ...font(600, 18), color: C.ink }), scale: 1 - 0.06 * Math.min(1, p) }}>
      <svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M10 3L5 8l5 5" /></svg>Back
    </motion.div>
  );
}

function Level2({ t }) {
  const a = (i) => ramp(t, 58.4 + i * 0.25, 58.9 + i * 0.25);
  const conv = t > b(63.3) && t < b(64.6);
  return (
    <>
      <Back t={t} at={[78]} />
      <div style={abs(170, 26, 1200, 60)}>
        <span style={{ ...font(600, 30), color: C.ink }}>build_orders.sql</span>
        <span style={{ ...font(400, 18), color: C.mute, marginLeft: 16 }}>Both channels meet here: dedup, then convert to USD</span>
      </div>
      <svg width={1780} height={900} style={abs(0, 0, 1780, 900)}>
        <Wire x1={320} y1={348} x2={520} y2={470} t={t} curve pr={a(1)} />
        <Wire x1={320} y1={568} x2={520} y2={470} t={t} k={1} curve pr={a(1)} />
        <Wire x1={860} y1={470} x2={980} y2={470} t={t} k={2} pr={a(2)} />
        <Wire x1={1320} y1={470} x2={1450} y2={470} t={t} k={3} pr={a(3)} />
      </svg>
      <div style={{ opacity: a(0) }}><Card x={60} y={300} w={260} h={96} title="from web_orders.sql" sub="stores we know" dashed /></div>
      <div style={{ opacity: a(0) }}><Card x={60} y={520} w={260} h={96} title="from app_orders.py" sub="whole units only" dashed /></div>
      <div style={{ opacity: a(1) }}><Card x={520} y={380} w={340} h={180} title="Union + dedup" sub="latest version per order_id" tal={{ good: 1 }} link="Open the code" /></div>
      <Chip x={920} y={430} text="one row per order" a={a(2)} solid />
      <div style={{ opacity: a(2) }}><Card x={980} y={380} w={340} h={180} title="Convert to USD" sub="INNER JOIN ref.fx_daily" tal={{ risk: 1 }} link="Open the code" sel={conv ? 1 : 0} lift={conv ? 1 : 0} /></div>
      <div style={{ opacity: a(3) }}><Card x={1450} y={422} w={260} h={96} title="to Revenue API" sub="orders in USD" dashed /></div>
    </>
  );
}

function CodeView({ t }) {
  const hl = ramp2(t, 66.4, 67.4);
  const fa = step(t - b(70), SOFT);
  return (
    <>
      <Back t={t} at={[76]} />
      <div style={abs(170, 26, 1400, 60)}>
        <span style={{ ...font(600, 30), color: C.ink }}>Convert to USD</span>
        <span style={{ ...font(400, 18), color: C.mute, marginLeft: 16 }}>warehouse/build_orders.sql · lines 11–20</span>
      </div>
      <div style={abs(60, 140, 1040, 520, { background: C.codebg, border: `1px solid ${C.line}`, borderRadius: 22, overflow: "hidden" })}>
        <div style={abs(0, 0, 1040, 44, { borderBottom: `1px solid ${C.line}`, ...font(500, 15, "Geist Mono"), color: C.mute, padding: "12px 22px" })}>demo-src/warehouse/build_orders.sql:11-20</div>
        <div style={abs(0, 48 + 7 * CODELINE, 1040 * hl, 3 * CODELINE, { background: "rgba(185,124,34,.13)", borderLeft: `5px solid ${C.risk}` })} />
        {CODE.map(([n, s], i) => {
          const a = ramp(t, 65.2 + i * 0.12, 65.6 + i * 0.12);
          const html = s.replace(/\b(SELECT|FROM|AS|INNER|JOIN|ON|AND|DATE)\b/g, "\u0000$1\u0001");
          return (
            <div key={n} style={{ ...abs(0, 48 + i * CODELINE, 1040, CODELINE, { ...font(400, 22, "Geist Mono"), color: C.ink, whiteSpace: "pre", lineHeight: `${CODELINE}px` }), opacity: a, transform: `translateX(${(1 - a) * -14}px)` }}>
              <span style={{ display: "inline-block", width: 70, textAlign: "right", color: "#8a93a3", marginRight: 26 }}>{n}</span>
              {html.split(/(\u0000[A-Z]+\u0001)/).map((p, j) => p.startsWith("\u0000") ? <span key={j} style={{ color: C.kw, fontWeight: 500 }}>{p.slice(1, -1)}</span> : <span key={j}>{p}</span>)}
            </div>
          );
        })}
      </div>
      <motion.div style={{ ...abs(1130, 140, 590, 520, { background: "#fff", border: `1px solid ${C.line}`, borderRadius: 22, padding: 30 }), opacity: Math.min(1, fa), x: (1 - fa) * 60 }}>
        {[
          <span key="p" style={{ ...font(600, 16), color: C.risk, background: TINT.risk[0], border: `1px solid ${TINT.risk[1]}`, borderRadius: 999, padding: "6px 14px" }}>Risk</span>,
          <div key="t" style={{ ...font(600, 30), color: C.ink, lineHeight: 1.25, marginTop: 24, letterSpacing: "-0.01em" }}>Orders in a currency with no FX rate that day vanish</div>,
          <div key="n" style={{ ...font(400, 20), color: C.mute, lineHeight: 1.45, marginTop: 16 }}>The FX join is INNER, so a missing rate removes the order. Nobody has sized it yet.</div>,
          <div key="x" style={{ marginTop: 26, paddingTop: 20, borderTop: `1px solid ${C.line}` }}><div style={{ ...font(600, 15), color: C.good, letterSpacing: "0.05em" }}>FIX</div><div style={{ ...font(500, 20), color: C.ink, lineHeight: 1.45, marginTop: 6 }}>LEFT JOIN and fall back to the last known rate, flagged.</div></div>,
        ].map((el, i) => {
          const a = ramp(t, 70.6 + i * 1.1, 71.1 + i * 1.1);
          return <div key={i} style={{ opacity: a, transform: `translateY(${(1 - a) * 10}px)`, filter: a < 1 ? `blur(${(1 - a) * 5}px)` : "none" }}>{el}</div>;
        })}
      </motion.div>
    </>
  );
}

function Ledger({ t }) {
  const left = LEDL(t), right = LEDR(t);
  const sel = t < b(82) ? 0 : t < b(84) ? 1 : 3;
  const sets = [["loss", 80.4, 82], ["risk", 82, 84], ["good", 84, 88.3]];
  const pill = (k) => ({ loss: "Confirmed", risk: "Risk", good: "Good" }[k]);
  return (
    <>
      <div style={abs(40, 28, 900, 60)}>
        <span style={{ ...font(600, 32), color: C.ink }}>Ledger</span>
        <span style={{ ...font(400, 18), color: C.mute, marginLeft: 16 }}>every finding, worst first</span>
      </div>
      <div style={abs(40, 100, 720, 56, { background: "#f6f7fa", border: `1px solid ${C.line}`, borderRadius: 16 })}>
        <div style={abs(left + 5, 5, right - left - 10, 44, { background: C.ink, borderRadius: 12 })} />
        {[["Confirmed", 2], ["Risk", 5], ["Fixed", 0], ["Good", 1]].map(([n, c], i) => <div key={n} style={abs(i * 180, 0, 180, 54, { display: "flex", alignItems: "center", justifyContent: "center", ...font(500, 18), color: i === sel ? "#fff" : C.mute })}>{n} · {c}</div>)}
      </div>
      {sets.map(([k, a0, a1]) => LEDGER[k].map(([title, sub], i) => {
        const v = win(t, a0 + 0.15 + i * 0.12, a1, 0.35, 0.2);
        return (
          <div key={k + i} style={{ ...abs(40, 190 + i * 130, 1420, 112, { borderBottom: `1px solid ${C.line}` }), ...fade(v, 8), transform: `translateY(${(1 - v) * 16}px)` }}>
            <span style={{ ...abs(0, 6, 120, 32), ...font(600, 15), color: C[k], background: TINT[k][0], border: `1px solid ${TINT[k][1]}`, borderRadius: 999, padding: "6px 14px", width: "auto" }}>{pill(k)}</span>
            <div style={abs(160, 2, 1200, 34, { ...font(600, 26), color: C.ink })}>{title}</div>
            <div style={abs(160, 44, 1200, 28, { ...font(400, 19), color: C.mute })}>{sub}</div>
          </div>
        );
      }))}
    </>
  );
}

function Features({ t }) {
  return (
    <>
      <div style={{ ...abs(60, 44, 1000, 50, { ...font(600, 36), color: C.ink, letterSpacing: "-0.015em" }), opacity: ramp(t, 96.4, 97) }}>Why it's different</div>
      {FEATURES.map(([ti, sub, k], i) => {
        const a = step(t - b(97.6 + i * 2), SOFT);
        return (
          <motion.div key={ti} style={{ ...abs(60, 130 + i * 158, 1060, 136, { background: "#fafbfc", border: `1px solid ${C.line}`, borderRadius: 22 }), opacity: Math.min(1, a * 1.4), y: (1 - a) * 60, scale: 0.96 + 0.04 * a }}>
            <div style={abs(34, 44, 48, 48, { borderRadius: 14, background: C[k], opacity: 0.16 })} />
            <div style={abs(50, 60, 16, 16, { borderRadius: 8, background: C[k] })} />
            <div style={abs(112, 30, 900, 40, { ...font(600, 30), color: C.ink })}>{ti}</div>
            <div style={abs(112, 76, 920, 30, { ...font(400, 20), color: C.mute })}>{sub}</div>
          </motion.div>
        );
      })}
    </>
  );
}

function Outro({ t }) {
  const a = step(t - b(112.3), SOFT);
  return (
    <>
      <motion.div style={{ ...abs(0, 120, 1300, 170, { ...font(700, 150), letterSpacing: "-0.05em", color: C.ink, textAlign: "center" }), scale: 0.92 + 0.08 * a, opacity: Math.min(1, a * 1.3) }}>flow-lens</motion.div>
      <div style={{ ...abs(0, 320, 1300, 50, { ...font(500, 32), color: C.mute, textAlign: "center" }), opacity: ramp(t, 113.6, 114.2) }}>Ask Claude: “where do we lose data?”</div>
      <div style={{ ...abs(0, 410, 1300, 70, { display: "flex", justifyContent: "center" }), opacity: ramp(t, 115, 115.6), transform: `translateY(${(1 - ramp(t, 115, 115.6)) * 12}px)` }}>
        <span style={{ ...font(500, 26, "Geist Mono"), color: C.ink, background: "#f6f7fa", border: `1px solid ${C.line}`, borderRadius: 14, padding: "14px 26px" }}>github.com/hamza-sabri/Flow-Lens</span>
      </div>
    </>
  );
}

function Layer({ t, w, h, windows, zin = [], anchorTop, children }) {
  let v = 0;
  for (const [a, z] of windows) v = Math.max(v, win(t, a, z, 0.35, 0.25));
  if (v < 0.002) return null;
  let s = 1;
  for (const [te, from] of zin) {
    const tau = t - b(te);
    if (tau > -0.001 && tau < 3) s *= from + (1 - from) * step(tau, [120, 24, 1]);
  }
  const cx = SX(t), cy = SY(t);
  return (
    <motion.div style={{ ...abs(cx - w / 2, cy - h / 2, w, h), ...fade(v, 7), scale: s }}>
      {children}
    </motion.div>
  );
}

function Hud({ t }) {
  return CAPS.map(([a, z, txt]) => {
    const v = win(t, a, z, 0.25, 0.25);
    if (v < 0.002) return null;
    const n = typed(t, a + 0.05, txt, 0.045);
    return (
      <div key={txt} style={{ ...abs(0, 984, 1920, 64, { display: "flex", justifyContent: "center" }), ...fade(v, 8) }}>
        <div style={{ background: "rgba(29,35,48,.94)", color: "#fff", borderRadius: 18, padding: "13px 26px", ...font(500, 26), whiteSpace: "pre", minWidth: 40 }}>
          {txt.slice(0, n)}<span style={{ display: "inline-block", width: 3, height: 28, background: "#fff", marginLeft: 3, marginRight: -6, verticalAlign: -5, opacity: n < txt.length ? 1 : 0 }} /><span style={{ color: "transparent" }}>{txt.slice(n)}</span>
        </div>
      </div>
    );
  });
}

function cam(t) {
  const cs = CS(t), cy = CY(t);
  let cx = CX(t);
  const fw = FOLLOW(t);
  const f1 = 1 - ramp(t, 4.6, 5.8);
  const f2 = win(t, 16.5, 23.4, 0.8, 0.4);
  cx = cx + (fw - cx) * Math.max(f1, f2);
  return [cs, cx, cy];
}

function camBlur(t) {
  const h = 1 / 30;
  const [a, ax, ay] = cam(t), [c, cx2, cy2] = cam(t + h);
  let m = 0;
  for (const [sx, sy] of [[0, 0], [1920, 0], [0, 1080], [1920, 1080], [960, 540]]) {
    const wx = (sx - (960 - ax * a)) / a, wy = (sy - (540 - ay * a)) / a;
    const nx = 960 - cx2 * c + wx * c, ny = 540 - cy2 * c + wy * c;
    m = Math.max(m, Math.hypot(nx - sx, ny - sy));
  }
  return Math.min(7, Math.max(0, (m - 6) * 0.12));
}

export default function App({ t }) {
  const [cs, cx, cy] = cam(t);
  const mb = camBlur(t);
  const fsA = win(t, 90.2, 94.2, 0.35, 0.3);
  const sw = SW(t), sh = SH(t), sr = SR(t), sx = SX(t), sy = SY(t);
  const curA = CURV(t);
  return (
    <div style={abs(0, 0, 1920, 1080, { background: C.bg, overflow: "hidden" })}>
      <motion.div style={{ ...abs(0, 0, 1920, 1080), originX: 0, originY: 0, x: 960 - cx * cs, y: 540 - cy * cs, scale: cs, filter: mb > 0.05 ? `blur(${mb.toFixed(2)}px)` : "none" }}>
        <motion.div style={{ ...abs(sx - sw / 2, sy - sh / 2, sw, sh, { background: C.sf, border: `1px solid ${C.line}`, boxShadow: "0 40px 80px -40px rgba(29,35,48,.25), 0 2px 6px rgba(29,35,48,.05)" }), borderRadius: Math.max(0, sr), opacity: SOP(t) }} />
        <Hook t={t} />
        <Reveal t={t} />
        <Layer t={t} w={1500} h={880} windows={[[16.3, 45.6]]} zin={[[16.2, 0.9]]}><Chat t={t} /></Layer>
        <Layer t={t} w={1780} h={900} windows={[[45.8, 57.6], [78.1, 80.1], [88.1, 96]]} zin={[[45.8, 0.7], [78.1, 1.2]]}><LensMap t={t} fsA={fsA} /></Layer>
        <Layer t={t} w={1780} h={900} windows={[[57.3, 64.5], [76.1, 78]]} zin={[[57.3, 0.72], [76.1, 1.2]]}><Level2 t={t} /></Layer>
        <Layer t={t} w={1780} h={900} windows={[[64.2, 76]]} zin={[[64.2, 0.72]]}><CodeView t={t} /></Layer>
        <Layer t={t} w={1500} h={860} windows={[[80.2, 88]]} zin={[[80.2, 0.94]]}><Ledger t={t} /></Layer>
        <Layer t={t} w={1180} h={800} windows={[[96.2, 112]]} zin={[[96.2, 0.94]]}><Features t={t} /></Layer>
        <Layer t={t} w={1300} h={620} windows={[[112.2, 121]]}><Outro t={t} /></Layer>
        <motion.svg width={30} height={36} viewBox="0 0 30 36" style={{ position: "absolute", left: 0, top: 0, originX: "3px", originY: "2px", x: CURX(t) - 3, y: CURY(t) - 2, scale: (PRESS(t) * HOVER(t)) / cs, opacity: curA, overflow: "visible" }}>
          <path d="M3 2 L3 27 L9.2 21.4 L13.6 31.2 L18 29.2 L13.6 19.6 L22.4 19.4 Z" fill="#1d2330" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
        </motion.svg>
      </motion.div>
      <Hud t={t} />
    </div>
  );
}

export { setupFollow, T };
