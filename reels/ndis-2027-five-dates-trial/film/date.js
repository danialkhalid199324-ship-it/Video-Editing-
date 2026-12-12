import { prog, easeOut, easeInOut, easeOutBack } from "./fx.js";
const LABELS = ["Feb", "Apr", "Jul", "Oct", "Jan ’28"];
const STEP = 195;
/** The five-stop timeline: stop n (1–5) is now; the line runs on to it and its dot turns orange. */
export function timeline(el, n) {
  const dots = LABELS.map((label, i) => {
    const d = document.createElement("div");
    d.className = "dot " + (i < n - 1 ? "past" : i === n - 1 ? "now" : "next");
    d.style.left = i * STEP + "px";
    const l = document.createElement("div");
    l.className = "lab" + (i === n - 1 ? " now" : "");
    l.style.left = i * STEP + "px";
    l.textContent = label;
    el.append(d, l);
    return d;
  });
  const fill = el.querySelector(".fill"), now = dots[n - 1];
  const from = Math.max(0, n - 2) * STEP, to = (n - 1) * STEP;
  return (t) => {
    fill.style.width = from + (to - from) * easeInOut(prog(t, 0.05, 0.5)) + "px";
    const p = easeOutBack(prog(t, n === 1 ? 0 : 0.45, 0.4), 1.6);
    now.style.transform = `scale(${0.6 + 0.9 * p})`;
    now.style.opacity = Math.min(1, easeOut(prog(t, n === 1 ? 0 : 0.45, 0.2)));
  };
}
