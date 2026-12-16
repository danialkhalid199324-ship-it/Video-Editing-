// Shared helpers: every picture is a function of t alone.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const prog = (t, start, dur) => clamp((t - start) / dur);
export const easeOut = (p) => 1 - Math.pow(1 - p, 3);
export const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const easeOutBack = (p, s = 1.4) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2);
export const fontsReady = () => document.fonts.ready;

/** Words of an element enter one after another: [data-at] seconds per word, rising and fading in. */
export function words(root, t) {
  root.querySelectorAll("[data-at]").forEach((w) => {
    const p = easeOut(prog(t, Number(w.dataset.at), 0.32));
    w.style.opacity = p;
    w.style.transform = `translateY(${22 * (1 - p)}px)`;
  });
}

/** Line drawings: each path with [data-at] and [data-dur] draws itself (pathLength="1"). */
export function draw(root, t) {
  root.querySelectorAll("path[data-at], circle[data-at], rect[data-at]").forEach((el) => {
    el.style.strokeDashoffset = 1 - easeInOut(prog(t, Number(el.dataset.at), Number(el.dataset.dur || 0.5)));
  });
}

/** The warm side light: drifts slowly so the frame is never still. */
export function light(el, t, dur) {
  const x = -8 + 6 * (t / dur);
  el.style.background =
    `radial-gradient(120% 70% at ${x}% 42%, rgba(123, 77, 255, 0.38), rgba(123, 77, 255, 0) 62%),` +
    `radial-gradient(80% 50% at 110% 92%, rgba(255, 159, 28, 0.14), rgba(0,0,0,0) 70%), #130e2b`;
}
