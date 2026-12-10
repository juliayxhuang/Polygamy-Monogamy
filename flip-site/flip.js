/* The flip. Two states, monogamy and polygamy, joined by a half turn.
   Triggers: the button, dragging the wordmark, or (where the phone allows it) turning the phone upside down.
   The side is remembered for the visit so it carries from page to page. */
(() => {
  const root = document.documentElement, KEY = "pm-side";
  const FLIP_MS = 900;                                    // TBD: length of the turn
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const turn = document.getElementById("turn"), btns = document.querySelectorAll("#flip, [data-flip]"), wms = document.querySelectorAll(".wordmark");
  const other = s => (s === "mono" ? "poly" : "mono");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = q => (q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2);
  const read = () => { try { return sessionStorage.getItem(KEY) === "poly" ? "poly" : "mono"; } catch (e) { return "mono"; } };
  const write = s => { try { sessionStorage.setItem(KEY, s); } catch (e) {} };

  let side = read(), phi = 0, anim = 0, busy = false, drag = null;

  // phi is how far the page has been turned, -180 to 180. Up to a quarter turn the current side shows;
  // past it the other side takes over, already on its way round, so the ambigram carries on through the swap.
  // Pages that hold the same interview on both sides (Aiden/Anja, Louis/Coraline): when the side changes, land in the matching interview,
  // at the same place within it, instead of at the same scroll position in a page of a different length.
  function measureStage(from) {
    const line = innerHeight * .4, box = from === "poly" ? ".p" : ".m";
    const stages = [].slice.call(document.querySelectorAll(".stage[data-pair]")).filter(s => s.closest(box));
    if (!stages.length) return null;
    let best = null, bd = 1e12;
    stages.forEach(s => { const r = s.getBoundingClientRect(), d = line < r.top ? r.top - line : line > r.bottom ? line - r.bottom : 0; if (d < bd) { bd = d; best = { pair: s.dataset.pair, p: clamp((line - r.top) / r.height, 0, 1) }; } });
    return best;
  }
  function placeStage(m, to) {
    if (!m) return;
    const box = to === "poly" ? ".p" : ".m", s = [].slice.call(document.querySelectorAll(".stage[data-pair]")).filter(x => x.closest(box) && x.dataset.pair === m.pair)[0];
    if (!s) return;
    const r = s.getBoundingClientRect();
    scrollTo(0, Math.max(0, r.top + scrollY + m.p * r.height - innerHeight * .4));
  }
  function render() {
    const past = Math.abs(phi) > 90, shown = past ? other(side) : side;
    const carried = root.dataset.side && root.dataset.side !== shown ? measureStage(root.dataset.side) : null;
    root.dataset.side = shown;
    if (carried) placeStage(carried, shown);
    if (phi === 0) { turn.style.transform = ""; turn.style.transformOrigin = ""; root.classList.remove("turning"); return; }
    const rot = past ? phi - 180 * Math.sign(phi) : phi;
    root.classList.add("turning");
    turn.style.transformOrigin = `50% ${scrollY + innerHeight / 2}px`;
    turn.style.transform = `rotate(${rot}deg)`;
  }
  const commit = () => { side = other(side); phi = 0; write(side); render(); };
  function tween(to, ms, done) {
    cancelAnimationFrame(anim);
    const from = phi, t0 = performance.now();
    const step = now => {
      const q = clamp((now - t0) / ms, 0, 1);
      phi = from + (to - from) * ease(q); render();
      if (q < 1) anim = requestAnimationFrame(step); else done();
    };
    anim = requestAnimationFrame(step);
  }
  function flip() {
    if (busy || drag) return;
    if (reduced) { commit(); return; }
    busy = true; tween(180, FLIP_MS, () => { commit(); busy = false; });
  }

  /* button */
  btns.forEach(b => b.addEventListener("click", async () => { await askTilt(); flip(); }));

  /* drag the wordmark: the page turns with the pointer around the middle of the screen; let go past a quarter turn and it finishes */
  const ptr = e => Math.atan2(e.clientY - innerHeight / 2, e.clientX - innerWidth / 2) * 180 / Math.PI;
  const onDown = e => {
    if (busy) return;
    cancelAnimationFrame(anim); e.currentTarget.setPointerCapture(e.pointerId); drag = { last: ptr(e) };
  };
  const onMove = e => {
    if (!drag) return;
    const a = ptr(e); let d = a - drag.last; d = ((d + 540) % 360) - 180; drag.last = a;
    phi = clamp(phi + d, -180, 180); render();
  };
  const release = () => {
    if (!drag) return; drag = null; busy = true;
    const to = Math.abs(phi) > 90 ? 180 * Math.sign(phi) : 0, ms = Math.max(150, 600 * Math.abs(to - phi) / 180);
    if (reduced) { phi = to; to ? commit() : render(); busy = false; return; }
    tween(to, ms, () => { to ? commit() : (phi = 0, render()); busy = false; });
  };
  wms.forEach(wm => {
    wm.addEventListener("pointerdown", onDown); wm.addEventListener("pointermove", onMove);
    wm.addEventListener("pointerup", release); wm.addEventListener("pointercancel", release);
    wm.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  });

  /* phone turned upside down: acts like the button, once per change of how the phone is held */
  let held = null, tiltTimer = 0, tiltOn = false;
  function onTilt(e) {
    if (e.beta == null) return;
    const now = e.beta < -60 ? "inverted" : e.beta > 60 ? "upright" : null;
    if (!now || now === held) return;
    const first = held === null; held = now;
    if (first) return;                                    // the way it was held when the page opened is just the start
    clearTimeout(tiltTimer);
    tiltTimer = setTimeout(() => { if (!busy && !drag && (now === "inverted") !== (side === "poly")) flip(); }, 350);
  }
  function startTilt() { if (tiltOn) return; tiltOn = true; addEventListener("deviceorientation", onTilt); }
  async function askTilt() {
    if (tiltOn || !window.DeviceOrientationEvent) return;
    try {
      if (typeof DeviceOrientationEvent.requestPermission === "function") { if ((await DeviceOrientationEvent.requestPermission()) === "granted") startTilt(); }
      else startTilt();
    } catch (e) {}
  }
  if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== "function") startTilt();

  render();
})();
