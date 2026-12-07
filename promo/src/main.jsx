import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import App, { M, setupFollow, T } from "./App.jsx";
import { HOOK, PROMPT } from "./data.js";

function widths(text, fontSpec, ls = "normal") {
  const span = document.createElement("span");
  span.style.cssText = `position:absolute;visibility:hidden;white-space:pre;font:${fontSpec};letter-spacing:${ls}`;
  document.body.appendChild(span);
  const out = [];
  for (let i = 0; i <= text.length; i++) {
    span.textContent = text.slice(0, i);
    out.push(span.getBoundingClientRect().width);
  }
  span.remove();
  return out;
}

async function init() {
  await document.fonts.ready;
  await Promise.all(["700 104px Geist", "500 26px Geist", "500 21px Geist", "400 22px 'Geist Mono'"].map((f) => document.fonts.load(f)));
  M.hook = widths(HOOK, "700 104px Geist", "-0.035em");
  M.prompt = widths(PROMPT, "500 26px Geist");
  M.bubble = widths(PROMPT, "500 21px Geist").pop();
  setupFollow();
  const root = createRoot(document.getElementById("root"));
  const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  window.seek = async (t) => {
    flushSync(() => root.render(<App t={t} />));
    await frame();
  };
  window.DURATION = T;
  await window.seek(0);
  window.READY = true;
}
init();
