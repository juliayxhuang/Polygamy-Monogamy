
/* =====================================================================
   Part two: the book's ornaments (three drawings, each made of two mirrored halves)
   ===================================================================== */
const ORN = {};
(() => {
  // measure each ornament once so it can be centred on its own middle
  const probe = el("svg", { width: 10, height: 10, style: "position:absolute;left:-9999px;visibility:hidden" }, document.body);
  for (const k in ORN_SRC) {
    const g = el("g", {}, probe); el("path", { d: ORN_SRC[k].L }, g); el("path", { d: ORN_SRC[k].R }, g);
    const b = g.getBBox(); ORN[k] = { w: b.width, h: b.height, cx: b.x + b.width / 2, cy: b.y + b.height / 2 };
  }
  probe.remove();
  for (const k in ORN) {
    const o = ORN[k];
    const make = (id, ds) => { const g = el("g", { id }, globalDefs); const inner = el("g", { transform: `translate(${-o.cx} ${-o.cy})` }, g); ds.forEach(d => el("path", { d }, inner)); };
    make("o" + k, [ORN_SRC[k].L, ORN_SRC[k].R]); make("o" + k + "L", [ORN_SRC[k].L]); make("o" + k + "R", [ORN_SRC[k].R]);
  }
})();
const KINDS = ["A", "B", "C"];
const useO = (parent, id, attrs = {}) => el("use", { href: "#" + id, ...attrs }, parent);
const T = (x, y, a = 0, s = 1) => `translate(${x} ${y}) rotate(${a}) scale(${s})`;
const wide = (k, w) => w / ORN[k].w;                       // scale that makes ornament k exactly w wide
const easeBack = t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
// a 0 → 1 → 0 shape used by most studies: poly, change, mono, change back
const swing = (u, a, b, c, d) => u < a ? 0 : u < b ? ease(seg(u, a, b)) : u < c ? 1 : u < d ? 1 - ease(seg(u, c, d)) : 0;
const P4 = PAL;                                             // magenta, cyan, yellow, green

/* ---------- 09 Two halves ---------- */
register("e9", 4.2, (card, ex) => {
  const svg = svgStage(card);
  const items = [
    { k: "A", x: 520, y: 480, a: -6, w: 760, cols: [P4[0], P4[1]], mx: 800, my: 500, mw: 1060 },
    { k: "B", x: 1170, y: 330, a: 13, w: 420, cols: [P4[3], P4[0]], mx: 800, my: 500, mw: 420 },
    { k: "C", x: 1090, y: 740, a: -11, w: 500, cols: [P4[1], P4[3]], mx: 800, my: 500, mw: 500 }
  ].map((it, i) => {
    const g = el("g", { style: "mix-blend-mode:multiply" }, svg);
    return { ...it, i, g, L: useO(g, "o" + it.k + "L"), R: useO(g, "o" + it.k + "R") };
  });
  return t => {
    const m = swing(t % 8, 1.6, 3.4, 5.4, 7.2);
    items.forEach(it => {
      const k = ease(clamp(m * 1.3 - it.i * .12));
      const w = lerp(it.w, it.mw, k), s = wide(it.k, w);
      const spread = (ORN[it.k].w * .13 + Math.sin(t * .8 + it.i) * ORN[it.k].w * .03) * (1 - k);
      it.g.setAttribute("transform", T(lerp(it.x, it.mx, k), lerp(it.y, it.my, k), lerp(it.a, 0, k), s));
      it.L.setAttribute("transform", `translate(${-spread} ${Math.sin(t * 1.1 + it.i * 2) * 12 * (1 - k)})`);
      it.R.setAttribute("transform", `translate(${spread} ${Math.cos(t * .9 + it.i) * 12 * (1 - k)})`);
      it.L.setAttribute("fill", mix(it.cols[0], INK, k)); it.R.setAttribute("fill", mix(it.cols[1], INK, k));
      it.g.style.opacity = it.i === 0 ? 1 : 1 - ease(seg(k, .35, .9));
      it.g.style.mixBlendMode = k > .9 ? "normal" : "multiply";
    });
    ex.stage.style.background = mix(P4[2], GREY, ease(m));
  };
});

/* ---------- 10 Bloom ---------- */
register("e10", 3.0, (card, ex) => {
  const svg = svgStage(card), bg = [P4[0], P4[2], P4[3]];
  const ring = (n, k) => Array.from({ length: n }, (_, i) => ({ i, n, node: useO(svg, "o" + k) }));
  const outer = ring(10, "C"), inner = ring(6, "A");
  const core = useO(svg, "oB");
  return t => {
    const m = swing(t % 8, 2, 3.8, 5.6, 7.2);
    const place = (c, R, spin, w, k, delay) => {
      const q = ease(clamp(m * 1.5 - delay * c.i / c.n * .5));
      const th = spin * t + 360 * c.i / c.n, rad = th * Math.PI / 180;
      const r = R * (1 + .08 * Math.sin(t * 1.3 + c.i)) * (1 - q);
      c.node.setAttribute("transform", T(800 + Math.cos(rad) * r, 500 + Math.sin(rad) * r, th + 90, wide(k, w) * (1 - .6 * q)));
      c.node.setAttribute("fill", bg[(c.i + (k === "A" ? 1 : 0)) % 3]);
      c.node.style.opacity = 1 - seg(q, .55, 1);
    };
    outer.forEach(c => place(c, 400, 11, 190, "C", 1));
    inner.forEach(c => place(c, 215, -16, 330, "A", 1));
    core.setAttribute("transform", T(800, 500, 360 * m, wide("B", lerp(300, 560, ease(m)))));
    core.setAttribute("fill", mix(P4[2], INK, ease(m)));
    ex.stage.style.background = mix(P4[1], GREY, ease(m));
  };
});

/* ---------- 11 Stamp wall ---------- */
register("e11", 4.4, (card, ex) => {
  const svg = svgStage(card), COLS = 8, ROWS = 5;
  const stamps = Array.from({ length: COLS * ROWS }, (_, i) => {
    const k = KINDS[Math.floor(hash(i + 2) * 3)];
    return {
      i, k, node: useO(svg, "o" + k, { style: "mix-blend-mode:multiply" }),
      x: (i % COLS + .5) * 200 + (hash(i + 20) - .5) * 46, y: (Math.floor(i / COLS) + .5) * 200 + (hash(i + 60) - .5) * 40,
      a: (hash(i + 90) - .5) * 60, w: 120 + hash(i + 130) * 110, at: hash(i + 7) * 4, c: P4[i % 4]
    };
  });
  const last = useO(svg, "oB"); last.setAttribute("transform", T(800, 500, 0, 0));
  return t => {
    const u = t % 10;
    const m = u < 6 ? 0 : u < 7.6 ? ease(seg(u, 6, 7.6)) : u < 9.2 ? 1 : 1 - ease(seg(u, 9.2, 10));
    stamps.forEach(s => {
      const born = easeBack(seg(u, s.at, s.at + .55));
      const gone = ease(clamp(m * 1.6 - hash(s.i + 33) * .6));
      const sc = wide(s.k, s.w) * born * (1 - .25 * gone);
      s.node.setAttribute("transform", T(s.x, s.y, s.a + 40 * (1 - seg(u, s.at, s.at + .55)), Math.max(sc, 0)));
      s.node.setAttribute("fill", mix(s.c, INK, gone));
      s.node.style.opacity = 1 - gone;
    });
    const st = easeBack(seg(m, .45, 1));
    last.setAttribute("transform", T(800, 500, 0, Math.max(wide("B", 520) * st, 0)));
    last.setAttribute("fill", INK);
    ex.stage.style.background = mix("#fffdf6", GREY, m);
  };
});

/* ---------- 12 Orbit ---------- */
register("e12", 4.0, (card, ex) => {
  const svg = svgStage(card), title = useAmb(svg);
  const bodies = [
    { k: "A", w: 300, rx: 640, ry: 380, sp: .5, ph: 0, c: P4[2], mono: [215, 500] },
    { k: "B", w: 230, rx: 470, ry: 300, sp: -.7, ph: 2.1, c: P4[1], mono: [800, 500] },
    { k: "C", w: 260, rx: 700, ry: 250, sp: .85, ph: 4.0, c: P4[3], mono: [1385, 500] }
  ].map(b => ({ ...b, node: useO(svg, "o" + b.k) }));
  return t => {
    const m = swing(t % 10, 2.5, 4.5, 7, 9);
    const k = ease(m);
    title.setAttribute("transform", tf(800, 500, 180 * k, lerp(.5, .6, k)));
    title.setAttribute("fill", mix(P4[2], INK, k));
    bodies.forEach((b, i) => {
      const ph = b.ph + t * b.sp;
      const x = lerp(800 + Math.cos(ph) * b.rx, b.mono[0], k), y = lerp(500 + Math.sin(ph) * b.ry, b.mono[1], k);
      b.node.setAttribute("transform", T(x, y, lerp(ph * 22, 0, k), wide(b.k, b.w) * (i === 1 ? 1 - k : 1)));
      b.node.setAttribute("fill", mix(b.c, INK, k));
      b.node.style.opacity = i === 1 ? 1 - seg(k, .3, .9) : 1;
    });
    ex.stage.style.background = mix(P4[0], GREY, k);
  };
});

/* ---------- 13 Heartbeat ---------- */
register("e13", 1.2, (card, ex) => {
  const svg = svgStage(card);
  const echoes = Array.from({ length: 6 }, (_, i) => ({ i, side: i % 2, node: useO(svg, "oB" + (i % 2 ? "R" : "L"), { style: "mix-blend-mode:multiply" }) }));
  const g = el("g", { style: "mix-blend-mode:multiply" }, svg);
  const L = useO(g, "oBL"), R = useO(g, "oBR");
  const ph = [0, .3];
  const frac = v => v - Math.floor(v);
  const base = wide("B", 860);
  return (t, dt) => {
    const m = swing(t % 8, 2.4, 4, 6, 7.6), k = ease(m);
    const bpm = [lerp(62, 60, k), lerp(78, 60, k)];
    ph[0] += dt * bpm[0] / 60; ph[1] += dt * bpm[1] / 60;
    const diff = ((ph[0] - ph[1] + .5) % 1 + 1) % 1 - .5;
    ph[1] += diff * clamp(k * 5 * dt);
    const spread = (22 + 16 * Math.sin(t * .7)) * (1 - k);
    const cols = [mix(P4[0], INK, k), mix(P4[1], INK, k)];
    const beat = p => 1 + .13 * Math.exp(-frac(p) * 7);
    const sideP = [ph[0], ph[1]];
    L.setAttribute("transform", `translate(${-spread} 0) scale(${beat(sideP[0])})`); L.setAttribute("fill", cols[0]);
    R.setAttribute("transform", `translate(${spread} 0) scale(${beat(sideP[1])})`); R.setAttribute("fill", cols[1]);
    g.setAttribute("transform", T(800, 500, 0, base));
    echoes.forEach(e => {
      const f = frac(sideP[e.side] + (e.i >> 1) / 3);
      e.node.setAttribute("transform", T(800, 500, 0, base) + ` translate(${(e.side ? 1 : -1) * spread} 0) scale(${1 + f * .55})`);
      e.node.setAttribute("fill", cols[e.side]);
      e.node.style.opacity = (1 - f) * .45 * (1 - k);
    });
    ex.stage.style.background = mix(P4[2], GREY, k);
  };
});

/* ---------- 14 Tape ---------- */
register("e14", 3.0, (card, ex) => {
  const svg = svgStage(card), ROWS = 7, N = 9, SP = 200, SPAN = SP * N;
  const rows = Array.from({ length: ROWS }, (_, r) => ({
    r, dir: r % 2 ? 1 : -1, speed: 55 + r * 19, y: 500 + (r - 3) * 140,
    items: Array.from({ length: N }, (_, i) => { const k = KINDS[(i + r) % 3]; return { i, k, c: P4[(i + r * 2) % 4], w: 135 + hash(i + r * 9) * 50, node: useO(svg, "o" + k) }; })
  }));
  let acc = 0;
  return (t, dt) => {
    const m = swing(t % 8, 2.2, 4, 6, 7.6), k = ease(m);
    acc += dt;
    rows.forEach(row => {
      const mid = row.r === 3;
      const off = ((row.dir * row.speed * acc) % SPAN + SPAN) % SPAN;
      row.items.forEach(it => {
        const slot = (it.i - 4) * SP;
        let d = (slot + off + SPAN / 2) % SPAN; d = (d + SPAN) % SPAN - SPAN / 2;
        const final = mid ? slot : d;                             // middle row lines up on its own grid
        const x = 800 + lerp(d, final, k);
        const wob = Math.sin(t * 1.5 + it.i + row.r) * 6 * (1 - k);
        const a = row.dir * -6 * (1 - k) + Math.sin(t + it.i) * 5 * (1 - k);
        it.node.setAttribute("transform", T(x, row.y + wob, a, wide(it.k, it.w)));
        it.node.setAttribute("fill", mix(it.c, INK, k));
        const keep = mid ? (Math.abs(slot) <= 420 ? 1 : 0) : 0;
        it.node.style.opacity = lerp(1, keep, ease(clamp(k * 1.3)));
      });
    });
    ex.stage.style.background = mix("#fffdf6", GREY, k);
  };
});

/* ---------- 15 Window ---------- */
register("e15", 3.0, (card, ex) => {
  const svg = svgStage(card);
  const defs = el("defs", {}, svg), clip = el("clipPath", { id: "win15" }, defs);
  const holes = [ORN_SRC.A.L, ORN_SRC.A.R].map(d => el("path", { d }, clip));   // clip paths take shapes, not groups
  const win = el("g", { "clip-path": "url(#win15)" }, svg);
  const bands = el("g", {}, win);
  const rects = Array.from({ length: 12 }, (_, i) => el("rect", { x: i * 330 - 1980, y: -1400, width: 331, height: 2800 }, bands));
  const edge = useO(svg, "oA", { style: "mix-blend-mode:multiply" });
  return t => {
    const m = swing(t % 8, 2, 4, 5.8, 7.4), k = ease(m);
    const s = wide("A", lerp(1400, 760, k)), a = 180 * k;
    holes.forEach(h => h.setAttribute("transform", T(800, 500, a, s) + ` translate(${-ORN.A.cx} ${-ORN.A.cy})`));
    bands.setAttribute("transform", `translate(800 500) rotate(${lerp(28, 0, k)}) translate(${(t * 150) % 1320 - 660} 0)`);
    rects.forEach((r, i) => r.setAttribute("fill", mix(P4[i % 4], INK, k)));
    edge.setAttribute("transform", T(800 + 16 * (1 - k), 500 + 12 * (1 - k), a, s));
    edge.setAttribute("fill", P4[1]); edge.style.opacity = .35 * (1 - k);
    ex.stage.style.background = mix("#fffdf6", GREY, k);
  };
});

/* ---------- 16 Stamp it yourself (interactive) ---------- */
(() => {
  const card = document.getElementById("e16"), stage = card.querySelector(".stage");
  const svg = svgStage(card), g = el("g", {}, svg);
  const flipBtn = card.querySelector("[data-act=flip]"), clearBtn = card.querySelector("[data-act=clear]"), hint = stage.querySelector(".hint");
  const stamps = []; let n = 0, angle = 0, anim = null, last = null;
  const view = () => {
    const p = (1 - Math.cos(angle * Math.PI / 180)) / 2;
    g.setAttribute("transform", `rotate(${angle} 800 500)`);
    stamps.forEach(s => s.node.setAttribute("fill", mix(s.c, INK, p)));
    stage.style.background = mix("#fffdf6", GREY, p);
  };
  const add = (x, y, k, w, a, c) => {
    const node = useO(g, "o" + k, { style: "mix-blend-mode:multiply" });
    node.setAttribute("transform", T(x, y, a, wide(k, w)));
    stamps.push({ node, c });
    if (stamps.length > 160) stamps.shift().node.remove();
    view();
  };
  [[330, 330, "A", 400, -8], [900, 250, "B", 250, 12], [1230, 420, "C", 330, -14], [560, 690, "B", 300, 9], [1000, 740, "A", 360, 6], [210, 800, "C", 250, -10]]
    .forEach(([x, y, k, w, a], i) => { add(x, y, k, w, a, P4[i % 4]); n++; });
  const toStage = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 1600, (e.clientY - r.top) / r.height * 1000]; };
  const stampAt = e => {
    let [x, y] = toStage(e);
    if (angle % 360 !== 0) { const rad = -angle * Math.PI / 180, dx = x - 800, dy = y - 500; x = 800 + dx * Math.cos(rad) - dy * Math.sin(rad); y = 500 + dx * Math.sin(rad) + dy * Math.cos(rad); }
    const k = KINDS[n % 3]; add(x, y, k, 200 + hash(n * 3.3) * 200, (hash(n * 7.1) - .5) * 50 - angle, P4[n % 4]); n++;
  };
  stage.addEventListener("pointerdown", e => { hint.hidden = true; stage.setPointerCapture(e.pointerId); last = toStage(e); stampAt(e); });
  stage.addEventListener("pointermove", e => {
    if (!last || !(e.buttons & 1)) return;
    const [x, y] = toStage(e); if (Math.hypot(x - last[0], y - last[1]) > 110) { last = [x, y]; stampAt(e); }
  });
  const up = () => { last = null; }; stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
  stage.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hint.hidden = true; const k = KINDS[n % 3]; add(200 + hash(n) * 1200, 200 + hash(n + 5) * 600, k, 260, (hash(n + 9) - .5) * 40 - angle, P4[n % 4]); n++; } });
  flipBtn.addEventListener("click", () => {
    const from = angle, to = angle + 180, t0 = performance.now();
    cancelAnimationFrame(anim);
    if (REDUCED) { angle = to; view(); return; }
    const step = now => { const q = clamp((now - t0) / 1100); angle = lerp(from, to, ease(q)); view(); if (q < 1) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step);
  });
  clearBtn.addEventListener("click", () => { stamps.splice(0).forEach(s => s.node.remove()); n = 0; hint.hidden = false; view(); });
  attachTools({ card, stage, loop: 0 });
})();
