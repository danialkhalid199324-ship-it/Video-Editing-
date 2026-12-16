import { prog, easeOut, easeInOut, easeOutBack } from "./fx.js";
const STEP = 300;
/** The three-stop line: stop n (1–3) is now (0 = none yet, all open); the line runs on to it and its dot turns orange. */
export function steps(el, n) {
  const dots = [1, 2, 3].map((k, i) => {
    const d = document.createElement("div");
    d.className = "dot " + (i < n - 1 ? "past" : i === n - 1 ? "now" : "next");
    d.style.left = i * STEP + "px";
    const l = document.createElement("div");
    l.className = "lab" + (i === n - 1 ? " now" : "");
    l.style.left = i * STEP + "px";
    l.textContent = String(k);
    el.append(d, l);
    return d;
  });
  const fill = el.querySelector(".fill"), now = dots[n - 1];
  const from = Math.max(0, n - 2) * STEP, to = Math.max(0, n - 1) * STEP;
  return (t) => {
    fill.style.width = from + (to - from) * easeInOut(prog(t, 0.05, 0.5)) + "px";
    if (!now) { el.style.opacity = easeOut(prog(t, 0.6, 0.4)); return; }
    const p = easeOutBack(prog(t, n === 1 ? 0.1 : 0.45, 0.4), 1.6);
    now.style.transform = `scale(${0.6 + 0.9 * p})`;
  };
}
