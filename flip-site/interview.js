/* Interview page behaviour: equal-gap stacking, the pinned "current culture", the 3D swirl, and the ring.
   Runs once for every .stage[data-flow] on the page (Anja and Coraline share a page).
   Tokens, all TBD: GAP (design units between blocks), PIN_AT (in style.css), SWIRL_TURNS, SWIRL_SPEED,
   REVEAL_FROM and REVEAL_SPAN (where on screen the scroll-in starts, and how far you scroll to finish it). */
(function () {
  var stages = [].slice.call(document.querySelectorAll(".stage[data-flow]"));
  if (!stages.length) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var REVEAL_FROM = 0.92, REVEAL_SPAN = 0.5;
  function seg(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  // how far an element has scrolled in: 0 when its top is at REVEAL_FROM of the screen height, 1 after REVEAL_SPAN more
  function prog(el, span, from) { return reduce ? 1 : seg(innerHeight * (from || REVEAL_FROM) - el.getBoundingClientRect().top, 0, innerHeight * (span || REVEAL_SPAN)); }
  /* the space between the last answer and "Back to top" matches the monogamy side (BTT_GAP design units, from the last line of text to the link) */
  var BTT_GAP = 142;   // TBD
  function endGap(stage) {
    var btt = stage.querySelector(":scope > .btt"); if (!btt) return;
    var pr = document.createElement("i"); pr.style.cssText = "position:absolute;visibility:hidden;width:calc(100 * var(--u));height:0;left:0;top:0"; stage.appendChild(pr);
    var u = pr.getBoundingClientRect().width / 100; pr.remove(); if (!(u > 0)) return;
    var top = stage.getBoundingClientRect().top, bottom = 0;
    [].forEach.call(stage.querySelectorAll(":scope > h1, :scope > .abs.col, :scope > .grp"), function (b) { var r = b.getBoundingClientRect(); if (r.height) bottom = Math.max(bottom, (r.bottom - top) / u); });
    var bh = btt.getBoundingClientRect().height / u, below = parseFloat(getComputedStyle(btt).bottom) / u || 60;
    stage.style.height = "calc(" + (bottom + BTT_GAP + bh + below).toFixed(1) + " * var(--u))";
  }
  [].slice.call(document.querySelectorAll(".stage-poly-long:not([data-flow])")).forEach(function (s) {
    function go() { endGap(s); }
    go(); setTimeout(go, 400); setTimeout(go, 1500); addEventListener("resize", go);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
  });
  stages.forEach(init);
  /* reveal only once laid out and the fonts are in, so the unpositioned page never flashes (CSS hides it until html.pm-laid) */
  (function () {
    var shown = false;
    function show() { if (shown) return; shown = true; document.documentElement.classList.add("pm-laid"); }
    function after() { requestAnimationFrame(function () { requestAnimationFrame(show); }); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(after); else after();
    setTimeout(show, 2000);   // safety net
  })();

  function init(stage) {
    var GAP = +stage.dataset.gap || 560, TOP = +stage.dataset.top || 638, END = +stage.dataset.end || 66;
    var SWIRL_TURNS = .8, SWIRL_SPEED = 0.75;   // turns of the helix; R follows from the text length

    var probe = document.createElement("i");
    probe.style.cssText = "position:absolute;visibility:hidden;width:calc(100 * var(--u));height:0;left:0;top:0";
    stage.appendChild(probe);
    function U() { return probe.getBoundingClientRect().width / 100; }

    /* ---- 1. equal gaps ---- */
    var phone = window.matchMedia ? matchMedia("(max-width: 760px)") : { matches: false };   // on a phone the blocks that wrap their own text are measured, and the gaps are shorter
    var GAP_M = 300;   // TBD: design units between blocks on a phone
    function layout() {
      var u = U(); if (!(u > 0)) return false;
      var GAPX = phone.matches ? GAP_M : GAP, y = TOP, lastGap = GAPX;
      [].forEach.call(stage.querySelectorAll("[data-blk]"), function (b) {
        var gap = b.dataset.gapBefore ? +b.dataset.gapBefore * (phone.matches ? GAP_M / GAP : 1) : GAPX;   // data-gap-before: a block that sits closer to the one above it
        if (y !== TOP) y += gap - lastGap; lastGap = GAPX;
        b.style.setProperty("--y", y);
        var h = phone.matches && b.dataset.hmH ? +b.dataset.hmH : (b.dataset.h && !(phone.matches && b.hasAttribute("data-hm")) ? +b.dataset.h : b.getBoundingClientRect().height / u);
        y += h + GAPX;
      });
      stage.style.height = "calc(" + (y - GAPX + END) + " * var(--u))";
      endGap(stage);
      return true;
    }

    /* ---- 2. "current culture" / "jealous": a word in an answer sheds its letters, which stay with the words as they scroll away, and drop one by one into the blank in the question below, turning black as each one sets off ---- */
    var DROP_FROM = 1.05, DROP_TO = 0.5;   // TBD: the letters leave the words as the blank enters from below, and have all landed when it reaches DROP_TO of the screen height
    function letters(el) {
      var t = el.textContent; el.textContent = "";
      return Array.from(t).map(function (ch) { var s = document.createElement("span"); s.textContent = ch === " " ? "\u00a0" : ch; el.appendChild(s); return s; });
    }
    var srcs = [].slice.call(stage.querySelectorAll(".cc-src")), slots = [].slice.call(stage.querySelectorAll(".cc-slot"));
    var drops = srcs.map(function (src, k) {
      var slot = slots[k]; if (!slot) return null;
      var mov = [], G = null, slotL = letters(slot); slotL.forEach(function (s) { s.style.opacity = 0; });   // the blank only keeps the room; the travelling letters fill it
      var lane = document.createElement("div"); lane.className = "cc-lane"; lane.setAttribute("aria-hidden", "true");
      Array.from(src.textContent).forEach(function (ch) { var s = document.createElement("span"); s.className = "cc-let"; s.textContent = ch === " " ? "\u00a0" : ch; lane.appendChild(s); mov.push(s); });
      stage.appendChild(lane);
      var o = {
        measure: function () {
          var u = U(); if (!(u > 0)) return;
          var node = src.firstChild, sr = stage.getBoundingClientRect(), rg = document.createRange(); if (!node || node.nodeType !== 3) return;
          G = { u: u, S: [], F: [] };
          src.classList.add("cc-ready");
          for (var i = 0; i < mov.length; i++) {
            rg.setStart(node, i); rg.setEnd(node, i + 1);
            var r = rg.getClientRects()[0] || rg.getBoundingClientRect(), f = slotL[i].getBoundingClientRect();
            G.S.push({ x: (r.left - sr.left) / u, y: (r.top - sr.top) / u });
            G.F.push({ x: (f.left - sr.left) / u, y: (f.top - sr.top) / u });
          }
        },
        place: function () {
          if (!G) return;
          var u = G.u, sr = stage.getBoundingClientRect(), n = mov.length;
          var rg = document.createRange(); rg.setStart(src.firstChild, 0); rg.setEnd(src.firstChild, 1);
          var r0 = rg.getClientRects()[0]; if (r0 && Math.abs((r0.top - sr.top) / u - G.S[0].y) > 0.5) { o.measure(); }   // the text moved (fonts, resize): re-measure
          var slotAt = (sr.top + G.F[0].y * u) / innerHeight;                  // where the blank is on screen (1 = bottom edge)
          var m = reduce ? 1 : seg(DROP_FROM - slotAt, 0, DROP_FROM - DROP_TO);   // 0 while the blank is still far below, 1 once it has come up to DROP_TO
          mov.forEach(function (el, i) {
            var s = G.S[i], f = G.F[i], held = s.y, a0 = .6 * i / Math.max(1, n - 1), d = seg(m, a0, a0 + .4), e = 1 - Math.pow(1 - d, 3);
            el.style.transform = "translate(" + (s.x + (f.x - s.x) * e) * u + "px," + (held + (f.y - held) * e) * u + "px)";
            el.style.opacity = 1;                                         // these letters ARE the word now; the one in the answer is see-through
            el.style.color = d > 0 ? "#000" : "";                          // black from the moment it sets off
          });
        }
      };
      return o;
    }).filter(Boolean);
    function measure() { drops.forEach(function (d) { d.measure(); }); }
    function place() { drops.forEach(function (d) { d.place(); }); }

    /* ---- 3. the swirl: the answer's own letters on a turning helix; the letters arrive along it as you scroll ---- */
    var host = stage.querySelector(".swirl"), chars = [], S = null, rot = 0, running = false, last = 0;
    function buildSwirl() {
      var u = U(); if (!host || !(u > 0) || chars.length) return;
      var text = host.dataset.text || "";
      Array.from(text).forEach(function (c) {
        var s = document.createElement("span"); s.textContent = c === " " ? " " : c; host.appendChild(s); chars.push({ el: s });
      });
      var total = 0;
      chars.forEach(function (o) { o.w = o.el.offsetWidth / u; o.s = total + o.w / 2; total += o.w; });
      var H = host.getBoundingClientRect().height / u;
      var R = total / (2 * Math.PI * (+host.dataset.turns || SWIRL_TURNS)), thetaTotal = total / R;
      S = { total: total, R: R, k: (H - 60) / thetaTotal, cx: 405.5, y0: 20, u: u };
      chars.forEach(function (o, i) { o.h = o.el.offsetHeight / u; o.f = i / Math.max(1, chars.length - 1); });
      draw(0);
    }
    function draw(r) {
      if (!S) return;
      var u = U(), R = S.R, P = prog(host);
      chars.forEach(function (o) {
        var th = o.s / R, ph = th + r, c = Math.cos(ph), x = S.cx + R * Math.sin(ph), y = S.y0 + S.k * th;
        var a = c >= 0 ? Math.atan2(S.k, R * c) : Math.atan2(-S.k, -R * c), k = 1 + 0.18 * c;
        var arrive = seg(P, o.f * .75, o.f * .75 + .25);                    // letters come in one after another along the text
        var edge = Math.min(1, Math.abs(c) / 0.3);                          // letters edge-on to the viewer fade out instead of spiking
        o.el.style.transform = "translate(" + (x - o.w / 2) * u + "px," + (y - o.h / 2) * u + "px) rotate(" + a + "rad) scale(" + ((.3 + .7 * Math.abs(c)) * k * (.6 + .4 * arrive)) + "," + k * (.6 + .4 * arrive) + ")";
        o.el.style.opacity = ((0.4 + 0.6 * (0.5 + 0.5 * c)) * arrive * edge).toFixed(3);
        o.el.style.zIndex = Math.round(c * 100) + 100;
      });
    }
    function loop(ts) {
      if (!running) return;
      var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
      if (prog(host) <= 0) rot = 0; else rot += dt * SWIRL_SPEED;   // the sentence starts facing you; it only turns once the letters are arriving
      draw(rot); requestAnimationFrame(loop);
    }
    if (host && "IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        var on = e[0].isIntersecting && !reduce;
        if (on && !running) { running = true; last = 0; requestAnimationFrame(loop); } else if (!on) running = false;
      }).observe(host);
    }

    /* ---- 4. the spiral (Figma 20053:2703): "So the perk is that you're not" winds in toward "confined."; the whole thing grows from small as you scroll, slowly ---- */
    var spi = stage.querySelector(".spiral"), spIn = spi && spi.querySelector(".sp-in"), spC = spi && spi.querySelector(".sp-c"), spL = [], spPos = [];
    var SP_SPAN = .85, SP_R0 = 3.8, SP_R1 = 3.35;   // TBD: screen heights of scrolling it takes; radius (in font sizes) at "So" and at the last letter
    function layoutSpiral() {                      // positions come from the real letter widths, so this runs again once the font has loaded
      var u = U(); if (!spi || !(u > 0)) return;
      if (!spL.length) Array.from(spi.dataset.text).forEach(function (c) { var e = document.createElement("span"); e.className = "sp-l"; e.textContent = c; spIn.appendChild(e); spL.push(e); });
      var fs = 65, adv = spL.map(function (e) { return e.offsetWidth / u; }), phi = -1.5, n = spL.length; spPos = [];
      spL.forEach(function (e, i) { var r = fs * (SP_R0 - (SP_R0 - SP_R1) * i / (n - 1)); phi += (adv[i] + (spL[i].textContent === " " ? .12 * fs : 0)) * .5 / (r - .3 * fs); spPos.push({ x: Math.cos(phi) * r, y: Math.sin(phi) * r, a: phi * 180 / Math.PI + 90 }); phi += (adv[i] + (spL[i].textContent === " " ? .12 * fs : 0)) * .5 / (r - .3 * fs); });
    }
    function buildSpiral() { if (!spL.length) layoutSpiral(); }
    function updateSpiral() {
      if (!spi || !spL.length) return;
      var u = U(), p = prog(spi, SP_SPAN), n = spL.length;
      spL.forEach(function (e, i) {
        var o = seg(p, .75 * i / n, .75 * i / n + .12), q = spPos[i];
        e.style.opacity = o.toFixed(3);
        e.style.transform = "translate(" + (q.x * u).toFixed(1) + "px," + (q.y * u).toFixed(1) + "px) rotate(" + q.a.toFixed(1) + "deg) translate(-50%,-50%)";
      });
      var c = seg(p, .8, 1);
      spC.style.opacity = c.toFixed(3);
      spC.style.transform = "translate(" + (-25 * u).toFixed(1) + "px," + (-25 * u).toFixed(1) + "px) translate(-50%,-50%)";
    }

    /* ---- 5. "grow": g, r, o, w grow in one after another as you scroll, then the rest of the line follows ---- */
    var GROW_SPAN = .85, GROW_FROM = .04;   // TBD: screen heights of scrolling the grow takes, and the size the letters start at (1 = full)
    var gls = [].slice.call(stage.querySelectorAll(".gl")), glAfter = stage.querySelector(".gl-after");
    function updateGrow() {
      if (!gls.length) return;
      var p = prog(gls[0].closest(".grp"), GROW_SPAN);
      gls.forEach(function (el) {
        var i = +el.dataset.g || 0, t = seg(p, i * .2, i * .2 + .4), e = t * t * (3 - 2 * t), rot = el.dataset.rot;
        el.style.transform = (rot ? "rotate(" + rot + "deg) " : "") + "scale(" + (GROW_FROM + (1 - GROW_FROM) * e) + ")"; el.style.opacity = t > 0 ? 1 : 0;
      });
      if (glAfter) glAfter.style.opacity = seg(p, .88, 1).toFixed(3);
    }

    /* ---- 6. a line that breaks the grid: the big sentence picks up right after the last word of its paragraph, on the same baseline,
            and runs on past the column ---- */
    var BIG_GAP = 8;   // TBD: design units between the last word and the big line
    function positionBig() {
      var u = U(); if (!(u > 0)) return;
      [].forEach.call(stage.querySelectorAll(".big39"), function (el) {
        var grp = el.closest(".grp"), ps = [].filter.call(grp.querySelectorAll("p"), function (x) { return x !== el; }), last = ps[ps.length - 1];
        if (!last) return;
        function strut(parent, first) { var i = document.createElement("i"); i.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline"; if (first) parent.insertBefore(i, parent.firstChild); else parent.appendChild(i); return i; }
        var s1 = strut(last, false), s2 = strut(el, true), r1 = s1.getBoundingClientRect(), r2 = s2.getBoundingClientRect(), g = grp.getBoundingClientRect(), e = el.getBoundingClientRect();
        // the end of the last word, not the space after it
        var tw = document.createTreeWalker(last, NodeFilter.SHOW_TEXT), tn = null, n; while ((n = tw.nextNode())) if (/\S/.test(n.data)) tn = n;
        if (tn) { var ix = tn.data.replace(/\s+$/, "").length - 1, rg = document.createRange(); rg.setStart(tn, ix); rg.setEnd(tn, ix + 1); var cr = rg.getBoundingClientRect(); if (cr.width) r1 = { left: cr.right, top: r1.top }; }
        var off = r2.top - e.top;                                  // first baseline of the big line, from its top
        var left = r1.left - g.left + BIG_GAP * u, sr = stage.getBoundingClientRect(), room = (sr.right - (g.left + left)) / u - 8;
        el.style.width = Math.min(514, Math.max(260, room)) * u + "px";   // runs past the column, but never off the page
        el.style.left = left + "px"; el.style.top = (r1.top - g.top - off) + "px";
        s1.remove(); s2.remove();
      });
    }

    /* ---- 7. pull quotes ("it's not a secret.", "you can't rely on one person..."): each letter fades in and comes down, one after another, as you scroll; the opening mark first, the closing mark last ---- */
    var pqs = [].slice.call(stage.querySelectorAll(".pq:not([data-static])")).map(function (pq) {
      var g = pq.closest(".grp"), qs = g.querySelectorAll(".quote"), ls = [];
      (function walk(n) { [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) { var f = document.createDocumentFragment(); (pq.classList.contains("pq-dlig") ? c.data.match(/st|ct|[\s\S]/g) : Array.from(c.data)).forEach(function (ch) { var sp = document.createElement("span"); sp.className = "qch"; sp.textContent = ch; f.appendChild(sp); ls.push(sp); }); c.parentNode.replaceChild(f, c); }
        else if (c.nodeType === 1 && !c.classList.contains("quote")) walk(c);
      }); })(pq);
      return { g: g, parts: (qs[0] ? [qs[0]] : []).concat(ls, qs[1] ? [qs[1]] : []) };
    });
    /* the quote set with the frame's own letter-spacing: the values are applied in pixels (so every browser takes them), and the closing mark sits right after the last letter */
    var dligs = [].slice.call(stage.querySelectorAll(".pq-dlig"));
    function fitQuotes() {
      var u = U(); if (!(u > 0)) return;
      dligs.forEach(function (p) {
        var all = [].slice.call(p.querySelectorAll("[data-ls]")), mean = all.reduce(function (t, s) { return t + +s.dataset.ls; }, 0) / (p.textContent.length || 1);
        all.forEach(function (s) { s.style.letterSpacing = ((mean + LS_DRAMA * (+s.dataset.ls - mean)) * u).toFixed(3) + "px"; });   // LS_DRAMA: how much further than the frame each letter's spacing is pushed from the average
        var g = p.closest(".grp"), q = g.querySelectorAll(".quote")[1]; if (!q || phone.matches) { if (q) q.style.removeProperty("--rx"); return; }
        var rg = document.createRange(); rg.selectNodeContents(p); var gr = g.getBoundingClientRect();
        q.style.setProperty("--rx", ((rg.getBoundingClientRect().right - gr.left) / u + QUOTE_GAP).toFixed(1));
      });
    }
    var QUOTE_GAP = 6, LS_DRAMA = 3.2;   // TBD: design units between the last letter and the closing mark
    function updateQuote() {
      pqs.forEach(function (o) {
        var p = prog(o.g), N = o.parts.length - 1;
        o.parts.forEach(function (el, i) {
          var r = seg(p, .65 * i / N, .65 * i / N + .35), q = 1 - Math.pow(1 - r, 3);
          el.style.opacity = q.toFixed(3);
          if (el.classList.contains("qch")) el.style.top = (-(1 - q) * .5).toFixed(3) + "em"; else el.style.transform = "translateY(" + (-(1 - q) * 40) + "px)";
        });
      });
    }

    /* ---- 8. "of hookup culture," (Figma 20053:2640): the letters follow a curve that starts flat and bends up as you scroll ---- */
    var hk = stage.querySelector(".hk"), hkExt = stage.querySelector(".hk-line .ext"), hkL = [], hkAdv = [], HK_TURN = 70, HK_SPAN = .85, EXT_SPREAD = .75;   // TBD: degrees the line bends by the end, screen heights of scrolling it takes, and how far "extension" spreads (em per letter)
    function buildHook() {
      if (!hk) return;
      if (!hkL.length) Array.from(hk.dataset.text).forEach(function (c) { var e = document.createElement("span"); e.className = "hkl"; e.textContent = c; hk.appendChild(e); hkL.push(e); });
      hkL.forEach(function (e) { e.style.transform = "none"; });
      hkAdv = hkL.map(function (e) { return e.getBoundingClientRect().width; });   // real widths, so measured again once the font has loaded
    }
    function updateHook() {
      if (!hk || !hkL.length) return;
      var fs = parseFloat(getComputedStyle(hk).fontSize), p = prog(hk, HK_SPAN, 1), h = seg(p, .3, 1); h = h * h * (3 - 2 * h);
      if (hkExt) { var x0 = seg(p, 0, 1); hkExt.style.letterSpacing = (EXT_SPREAD * (x0 * x0 * (3 - 2 * x0))).toFixed(3) + "em"; }
      var x = 0, y = fs * .55, a = 0, n = hkL.length, STRAIGHT = 3;   // "of " stays straight; the curve starts at "hookup"
      hkL.forEach(function (e, i) {
        e.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + a.toFixed(2) + "deg)";
        var r = a * Math.PI / 180; x += hkAdv[i] * Math.cos(r); y += hkAdv[i] * Math.sin(r); if (i >= STRAIGHT - 1) a -= h * HK_TURN / (n - STRAIGHT);
      });
    }

    /* ---- 10. "I'm into what I'm into. I don't have a specific preference.": each word comes forward out of the depth, one after another, as you scroll ---- */
    function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
    var bigs = [].slice.call(stage.querySelectorAll(".big39")).map(function (el) {
      var t = el.textContent, ls = [], k = 0;
      el.textContent = "";
      t.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { el.appendChild(document.createTextNode(" ")); return; }
        var w = document.createElement("span"); w.className = "bw"; el.appendChild(w);
        Array.from(part).forEach(function (ch) { var l = document.createElement("span"); l.className = "bl"; l.textContent = ch; l.dataset.k = k++; w.appendChild(l); ls.push(l); });
      });
      return { el: el, ls: ls };
    });
    var BIG_SPAN = .8, BIG_DROP = 3.2, BIG_TURN = 60;   // TBD: screen heights of scrolling; how far to the right (em) the letters start, and how far they turn (deg)
    function updateBig() {
      bigs.forEach(function (o) {
        var p = prog(o.el, BIG_SPAN), n = o.ls.length;
        o.ls.forEach(function (l, i) {
          var s0 = .5 * i / n, d = seg(p, s0, s0 + .28), b = seg(p, s0 + .28, s0 + .46), x = BIG_DROP * (1 - d * d);
          x -= Math.sin(b * Math.PI) * .16 * (1 - b);
          l.style.opacity = seg(d, 0, .15).toFixed(3);
          l.style.transform = "translateX(" + x.toFixed(3) + "em) rotate(" + ((1 - d) * (rnd(i) - .5) * BIG_TURN).toFixed(1) + "deg)";
        });
      });
    }

    /* ---- 11. "power" (Figma 20054:2777): the five glyphs drop in one after another and land hard: a fast fall, a squash on impact, one small rebound ---- */
    var pwG = [].slice.call(stage.querySelectorAll(".pw-g")), pwBox = pwG.length ? pwG[0].parentNode : null;
    var PW_SPAN = .75, PW_FALL = 1100, PW_START = .72, pwMax = 0;   // PW_START: how far up the screen the glyph row is before they start to fall (1 = bottom edge).    // TBD: screen heights of scrolling it takes; how far above (design units) the glyphs start
    function updatePower() {
      if (!pwBox) return;
      var u = U(), n = pwG.length;
      pwMax = Math.max(pwMax, prog(pwBox, PW_SPAN, PW_START)); var p = pwMax;                // once it has dropped in, it stays
      pwG.forEach(function (g, i) {
        var s0 = i * .13, q = seg(p, s0, s0 + .2), land = seg(p, s0 + .2, s0 + .27), reb = seg(p, s0 + .27, s0 + .4), flip = g.classList.contains("pw-rot") ? -1 : 1;
        var y = -PW_FALL * (1 - Math.pow(q, 2.6));                 // gravity: slow at first, fastest at the ground
        var sy = 1 - .13 * Math.sin(Math.PI * land) * (land < 1 ? 1 : 0), sx = 1 + .07 * Math.sin(Math.PI * land) * (land < 1 ? 1 : 0);
        y -= Math.sin(Math.PI * reb) * 14 * (1 - reb);              // one small bounce
        g.style.opacity = q > 0 ? 1 : 0;
        g.style.transform = "translateY(" + (y * u).toFixed(1) + "px) scale(" + (flip * sx).toFixed(3) + "," + sy.toFixed(3) + ")";
      });
    }

    /* ---- 12. "Intimacy," and "Jealousy:": the big glyphs come in one after another as you scroll, and once they are in they stay ---- */
    var iwSets = [].slice.call(stage.querySelectorAll(".iw-set")).map(function (set) { return { gs: [].slice.call(set.querySelectorAll(".iw")), max: 0, io: set.hasAttribute("data-io") }; });
    var IW_SPAN = .8, IW_START = .95, IW_RISE = 60;   // TBD: screen heights of scrolling, where on screen it starts, and how far (design units) the letters rise
    function updateBigType() {
      var u = U();
      iwSets.forEach(function (o) {
        var pin = prog(o.gs[0], IW_SPAN, IW_START); o.max = Math.max(o.max, pin); var p = o.io ? pin : o.max, n = o.gs.length;   // data-io: the word does not stay once it has come in, it goes back out when you scroll back up
        
        o.gs.forEach(function (g, i) {
          var t = seg(p, .7 * i / n, .7 * i / n + .3), e = 1 - Math.pow(1 - t, 3), rot = g.classList.contains("iw-rot") ? 180 : 0;
          g.style.opacity = e.toFixed(3);
          g.style.transform = "translateY(" + ((1 - e) * IW_RISE * u).toFixed(1) + "px) rotate(" + (rot + (1 - e) * (rnd(i + 7) - .5) * 24).toFixed(1) + "deg) scale(" + (.7 + .3 * e).toFixed(3) + ")";
        });
        var para = o.gs[0].parentNode.nextElementSibling; while (para && !para.classList.contains("rel-p")) para = para.nextElementSibling;
        if (para) para.style.opacity = seg(o.max, .7, 1).toFixed(3);
      });
    }

    /* ---- 13. "end.": its letters fall one after another, tumbling a little, into the blank line below ---- */
    var fallEl = stage.querySelector(".fall"), fallL = [];
    if (fallEl) { var ft = fallEl.textContent; fallEl.textContent = ""; Array.from(ft).forEach(function (ch) { var s = document.createElement("span"); s.className = "fl"; s.textContent = ch; fallEl.appendChild(s); fallL.push(s); }); }
    var FALL_EM = 2.6, FALL_TURN = 34, FALL_BELOW = 8;   // FALL_BELOW: design units between the last line of the paragraph and where "end." comes to rest   // TBD: how far (em) the letters fall, and how far they tumble (deg)
    var FALL_ROT = [-86, 131, -52, 74, -110], FALL_DX = [.06, -.12, .1, -.05, .08];   // TBD: how each letter of "end." ends up lying (deg) and how far it drifts sideways (em)
    function updateFall() {
      if (!fallL.length) return;
      var p = prog(fallEl, .45, .62), col = fallEl.closest(".col, .grp"), room2 = col && col.querySelector(".fall-room2"), u0 = U();
      if (room2 && u0 > 0) { var lastP = room2.previousElementSibling, fsPx = parseFloat(getComputedStyle(fallEl).fontSize), top0 = fallEl.getBoundingClientRect().top; FALL_EM = Math.max(1, (lastP.getBoundingClientRect().bottom + FALL_BELOW * u0 - top0) / fsPx); }
      fallL.forEach(function (l, i) {
        var q = seg(p, i * .14, i * .14 + .5), b = seg(p, i * .14 + .5, i * .14 + .75), k = i % FALL_ROT.length;
        var y = FALL_EM * q * q - Math.sin(Math.PI * b) * .12 * (1 - b), rot = FALL_ROT[k] * q + (q < 1 ? Math.sin(q * 9 + i) * 14 * q : 0) + Math.sin(Math.PI * b) * 10 * (1 - b);
        l.style.transform = "translate(" + (FALL_DX[k] * q).toFixed(3) + "em," + y.toFixed(3) + "em) rotate(" + rot.toFixed(1) + "deg)";
      });
    }

    /* ---- 13b. "ourselves into boxes,": the three words continue the sentence, then turn and slide into the three sides of the box ---- */
    var bxEls = [].slice.call(stage.querySelectorAll(".bx")), BX_ORDER = [2, 1, 0];   // ourselves first, then into, then boxes,
    function updateBoxes() {
      if (!bxEls.length) return;
      var u = U(); if (!(u > 0)) return;
      var g = bxEls[0].closest(".grp"), gr = g.getBoundingClientRect(), pe = g.querySelector("p.rel-p"), tn = pe && pe.firstChild; if (!tn || tn.nodeType !== 3) return;
      var rg = document.createRange(); rg.setStart(tn, tn.length - 1); rg.setEnd(tn, tn.length); var lr = rg.getBoundingClientRect();
      var sx = (lr.right - gr.left) / u + 7, sy = (lr.top - gr.top) / u, p = prog(g, phone.matches ? .3 : .5, phone.matches ? .9 : .75);
      var fs = parseFloat(getComputedStyle(bxEls[0]).fontSize) / (26 * u) || 1;
      BX_ORDER.forEach(function (k, n) {
        var el = bxEls[k], rx = parseFloat(el.style.getPropertyValue("--rx")), ry = parseFloat(el.style.getPropertyValue("--ry")), r = parseFloat(el.style.getPropertyValue("--r"));
        var t = seg(p, n * .3, n * .3 + .4), e = t * t * (3 - 2 * t);
        var ex = rx * (fs - 1), ey = ry * (fs - 1);   // the box is drawn for 26-unit type: on a phone the type is bigger, so the whole box grows with it and its sides stay joined
        el.style.transform = "translate(" + (((sx - rx) * (1 - e) + ex * e) * u).toFixed(1) + "px," + (((sy - ry) * (1 - e) + ey * e) * u).toFixed(1) + "px) rotate(" + (r * e).toFixed(1) + "deg)";
        sx += el.offsetWidth / u + 7;
      });
    }

    /* ================= Anja's moments ================= */
    var tickers = [];   // functions run every frame while the stage is on screen: fn(seconds)
    var RING_REVEAL = .5, RING_START = 1.3;   // TBD: screen heights of scrolling for a ring/clock to write itself in, and where on screen it starts

    /* ---- 14. ring text ("Centering my life around one", the clock): its letters fade in one after another round the circle, starting from the first; a ring with a speed keeps circling ---- */
    var rings = [].slice.call(stage.querySelectorAll(".rt")).map(function (el) {
      var o = { el: el, text: el.dataset.text, ls: [], adv: [], max: 0, rot: 0, fs0: +el.dataset.fs || 65, fs: +el.dataset.fs || 65, fm: +el.dataset.fm || 1, speed: +el.dataset.speed || 0, start: +(el.dataset.start || -90), fill: +el.dataset.fill || .95, opsz: +el.dataset.opsz || 12, r: 0 };
      Array.from(el.dataset.text).forEach(function (c) { var s = document.createElement("span"); s.className = "rt-l"; s.textContent = c; s.style.fontSize = "calc(" + o.fs + " * var(--u))"; s.style.fontVariationSettings = '"opsz" ' + o.opsz; el.appendChild(s); o.ls.push(s); });
      return o;
    });
    function baseOffset(host, css, cls) {   // how far the baseline sits below the middle of a letter's box, as a fraction of the font size
      var s = document.createElement("span"), m = document.createElement("i"); s.setAttribute("aria-hidden", "true"); if (cls) s.className = cls;
      s.style.cssText += "position:absolute;left:0;top:0;visibility:hidden;white-space:pre;transform:none;" + css; s.textContent = "x"; m.style.cssText = "display:inline-block;width:0;height:0"; s.appendChild(m); host.appendChild(s);
      var sr = s.getBoundingClientRect(), mr = m.getBoundingClientRect(), fs = parseFloat(getComputedStyle(s).fontSize) || 100, c = (mr.bottom - (sr.top + sr.height / 2)) / fs; s.remove(); return c;
    }
    function layoutRings() {
      var u = U(); if (!(u > 0)) return;
      rings.forEach(function (o) {
        if (!o.meas) { var m = document.createElement("span"); m.setAttribute("aria-hidden", "true"); m.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;white-space:pre;line-height:1;font-weight:350;font-variation-settings:'opsz' " + o.opsz + ";font-size:calc(" + o.fs + " * var(--u))"; m.textContent = o.text; o.el.appendChild(m); o.meas = m; }
        var node = o.meas.firstChild, rg = document.createRange(), xs = [];   // the whole phrase laid out once: each letter's advance is its real, kerned, fractional width
        for (var q = 0; q <= o.text.length; q++) { if (q < o.text.length) { rg.setStart(node, q); rg.setEnd(node, q + 1); xs.push(rg.getBoundingClientRect().left); } else { rg.setStart(node, q - 1); rg.setEnd(node, q); xs.push(rg.getBoundingClientRect().right); } }
        if (o.c === undefined) o.c = baseOffset(o.el, "line-height:1;font-size:100px;font-weight:350;font-variation-settings:'opsz' " + o.opsz);
        o.fs = o.fs0 * (phone.matches ? o.fm : 1); o.ls.forEach(function (s) { s.style.fontSize = "calc(" + o.fs + " * var(--u))"; }); if (o.meas) o.meas.style.fontSize = "calc(" + o.fs + " * var(--u))";
        o.adv = o.text.split("").map(function (c, q) { return (xs[q + 1] - xs[q]) / u; });
        var total = o.adv.reduce(function (a, b) { return a + b; }, 0);
        o.r = total / (2 * Math.PI * o.fill);                    // the baseline radius, so the phrase fills the circle
        var cum = 0; o.th = o.adv.map(function (w) { var t = (cum + w / 2) / o.r; cum += w; return t * 180 / Math.PI; });
      });
    }
    function drawRings() {
      var u = U(); if (!(u > 0)) return;
      rings.forEach(function (o) {
        if (!o.th) return;
        var p = reduce ? 1 : (o.max = Math.max(o.max, prog(o.el, RING_REVEAL, RING_START))), n = o.ls.length, rc = o.r + (o.c === undefined ? .35 : o.c) * o.fs;   // the letter's centre sits above its baseline, so it is further out than the baseline radius
        o.ls.forEach(function (s, i) {
          var th = o.start + o.rot + o.th[i], rad = th * Math.PI / 180, op = seg(p, .8 * i / n, .8 * i / n + .15);
          s.style.opacity = op.toFixed(3);
          s.style.transform = "translate(" + (Math.cos(rad) * rc * u).toFixed(1) + "px," + (Math.sin(rad) * rc * u).toFixed(1) + "px) rotate(" + (th + 90).toFixed(2) + "deg) translate(-50%,-50%)";
        });
      });
      persons.forEach(function (o) { var p = seg(o.ring ? o.ring.max : 1, .0, .5); o.el.style.opacity = p.toFixed(3); o.el.style.transform = "translate(-50%,-50%) scale(" + (.85 + .15 * p).toFixed(3) + ")"; });
    }
    var persons = [].slice.call(stage.querySelectorAll(".pers")).map(function (el) { return { el: el, ring: rings[0] }; });
    tickers.push(function (dt) { rings.forEach(function (o) { if (o.speed) o.rot += o.speed * dt; }); drawRings(); });

    /* ---- 15. clock hands ("emotional investment", "time and effort"): they turn about the middle of the clock ---- */
    var hands = [].slice.call(stage.querySelectorAll(".hand")).map(function (el) { return { i: el.firstChild, rev: +el.dataset.rev || 30, a0: +el.dataset.a0 || 0, t: 0 }; });
    var CLOCK_TURN = 1;   // TBD: 1 = the hands turn at their own speed (seconds per turn are on each hand), 0 = they stand still
    tickers.push(function (dt) { hands.forEach(function (h) { h.t += dt * CLOCK_TURN; var clk = rings[1]; h.i.style.transform = "rotate(" + (h.a0 + 360 * h.t / h.rev).toFixed(2) + "deg)"; h.i.parentNode.style.opacity = clk ? seg(clk.max, .6, .9).toFixed(3) : 1; }); });

    /* ---- 16. "orienting your lives around": the words leave the line and bend into a bowl round "each other" ---- */
    var oriSrc = stage.querySelector(".ori"), oriT = stage.querySelector(".ori-t"), oriL = [], oriG = null;
    var ORI_R = 116, ORI_DROP = .62, ORI_TO = .22, ORI_UP = 38, ORI_DX = 0;   // TBD: radius (design units) of the bowl, where on screen it starts and ends moving (fractions of the screen height, lower = later), and how far (design units) the bowl's centre sits above the middle of "each other"
    if (oriSrc && oriT) {
      var olane0, olane = document.createElement("div"); olane.className = "cc-lane ori-lane"; olane.setAttribute("aria-hidden", "true"); stage.appendChild(olane); olane0 = olane;
      Array.from(oriSrc.textContent).forEach(function (ch) { var s = document.createElement("span"); s.className = "cc-let ori-let"; s.textContent = ch === " " ? " " : ch; olane.appendChild(s); oriL.push(s); });
    }
    function measureOri() {
      if (!oriSrc || !oriT) return;
      var u = U(); if (!(u > 0)) return;
      var node = oriSrc.firstChild, sr = stage.getBoundingClientRect(), rg = document.createRange(); if (!node || node.nodeType !== 3) return;
      oriSrc.classList.add("cc-ready");
      var fs = parseFloat(getComputedStyle(oriSrc).fontSize) / u, S = [], adv = [], oriC = baseOffset(olane0, "", "cc-let ori-let");
      for (var i = 0; i < oriL.length; i++) { rg.setStart(node, i); rg.setEnd(node, i + 1); var r = rg.getClientRects()[0] || rg.getBoundingClientRect(); S.push({ x: (r.left + r.width / 2 - sr.left) / u, y: (r.top + r.height / 2 - sr.top) / u }); adv.push(r.width / u); }
      var tr = oriT.getBoundingClientRect(), cx = (tr.left + tr.width / 2 - sr.left) / u + ORI_DX, cy = (tr.top + tr.height / 2 - sr.top) / u - ORI_UP, D = [], rb = ORI_R;
      var tot = adv.reduce(function (a, b) { return a + b; }, 0), th = 90 + tot / rb * 90 / Math.PI;   // the words are centred on the bottom of the bowl
      oriL.forEach(function (l, i) {
        var step = adv[i] / rb * 180 / Math.PI; th -= step / 2;
        var rad = th * Math.PI / 180, rc = rb - oriC * fs; D.push({ x: cx + Math.cos(rad) * rc, y: cy + Math.sin(rad) * rc, a: th - 90 }); th -= step / 2;
      });
      oriG = { S: S, D: D, u: u, top: S.length ? S[0].y : 0 };
    }
    function placeOri() {
      if (!oriG) return;
      var u = oriG.u, sr = stage.getBoundingClientRect(), at = (sr.top + oriG.D[0].y * u) / innerHeight, m = reduce ? 1 : seg(ORI_DROP - at, 0, ORI_DROP - ORI_TO), n = oriL.length;
      oriL.forEach(function (l, i) {
        var s = oriG.S[i], d = oriG.D[i], a0 = .5 * i / Math.max(1, n - 1), t = seg(m, a0, a0 + .5), e = t * t * (3 - 2 * t);
        l.style.opacity = 1;
        l.style.transform = "translate(" + ((s.x + (d.x - s.x) * e) * u).toFixed(1) + "px," + ((s.y + (d.y - s.y) * e) * u).toFixed(1) + "px) rotate(" + (d.a * e).toFixed(1) + "deg) translate(-50%,-50%)";
      });
    }

    /* ---- 17. "bite your tongue," piles up: the copies fall from the line one after another and settle where they were drawn ---- */
    var bites = [].slice.call(stage.querySelectorAll(".bt-c")), BITE_FROM = 75;   // TBD: where (design units from the top of the block) the copies start
    function updateBites() {
      if (!bites.length) return;
      var u = U(), p = prog(bites[0].closest(".grp"), .7, .9);
      bites.forEach(function (b, i) {
        var y = +b.dataset.y, t = seg(p, .6 * i / bites.length, .6 * i / bites.length + .35), e = 1 - Math.pow(1 - t, 3);
        b.style.opacity = t > 0 ? 1 : 0;
        b.style.transform = "translateY(" + ((BITE_FROM - y) * (1 - e) * u).toFixed(1) + "px)";
      });
    }

    /* ---- 18. "brewing": its letter-spacing keeps moving, as if the word were stirring ---- */
    var brew = stage.querySelector(".brew"), brewT = 0, BREW_EM = .24, BREW_LOW = 0, BREW_SHIFT = .045, BREW_SPEED = 1.3;   // TBD: how far the spacing moves (em) and how fast
    var brewL = brew ? [].slice.call(brew.querySelectorAll(".qch")) : [];
    if (brewL.length) tickers.push(function (dt) {   // every letter's spacing and position drifts on its own, like a misprint that never settles
      brewT += dt;
      var raw = brewL.map(function (l, i) { var a = rnd(i + 11), b = rnd(i + 23); return Math.sin(brewT * BREW_SPEED * (.5 + 1.2 * a) + 6.3 * b); }), mean = raw.reduce(function (s, v) { return s + v; }, 0) / raw.length;   // the spacings always add up to zero: the word never gets wider or narrower, so "for a long time" stays where it is
      brewL.forEach(function (l, i) {
        var a = rnd(i + 11), c = rnd(i + 37);
        l.style.letterSpacing = (BREW_EM * (raw[i] - mean)).toFixed(3) + "em";
        l.style.left = (BREW_SHIFT * Math.sin(brewT * BREW_SPEED * (.4 + .9 * c) + 6.3 * a)).toFixed(3) + "em";
      });
    });

    /* ---- 19. quote marks that are drawn: each mark's outline draws in, then fills ---- */
    var qdraws = [].slice.call(stage.querySelectorAll(".qdraw")).map(function (el) {
      var ch = el.dataset.ch, NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), tx = document.createElementNS(NS, "text");
      svg.setAttribute("aria-hidden", "true"); svg.appendChild(tx); el.appendChild(svg);
      return { el: el, svg: svg, tx: tx, ch: ch, spans: [], rtl: el.classList.contains("qdraw-l"), max: 0, NS: NS };
    });
    var QD_LEN = 420, QD_PAD = 160;   // QD_LEN: longer than any quote mark's outline; QD_PAD: design units the chain runs on past the edge of the page
    function layoutQdraws() {
      var u = U(); if (!(u > 0)) return;
      var sr = stage.getBoundingClientRect();
      qdraws.forEach(function (o) {
        var er = o.el.getBoundingClientRect(), fs = 130 * u, h = 188 * u;
        o.tx.setAttribute("y", 139 * u);
        o.tx.style.cssText = "font-size:" + fs + "px;letter-spacing:-.05em;font-feature-settings:'ss05' 1;font-weight:400;fill:currentColor;stroke:currentColor;stroke-width:" + (1.6 * u) + "px;stroke-dasharray:" + QD_LEN * u + "px";
        if (!o.spans.length) for (var i = 0; i < 12; i++) { var t = document.createElementNS(o.NS, "tspan"); t.textContent = o.ch; o.tx.appendChild(t); o.spans.push(t); }
        var adv = (o.tx.getComputedTextLength() / o.spans.length) || 40 * u;
        var reach = (o.rtl ? er.right - sr.left : sr.right - er.left) + QD_PAD * u, n = Math.ceil(reach / adv) + 1;   // enough marks to run past the page, at any window width
        while (o.spans.length < n) { var t2 = document.createElementNS(o.NS, "tspan"); t2.textContent = o.ch; o.tx.appendChild(t2); o.spans.push(t2); }
        var w = n * adv + 10 * u;
        o.svg.setAttribute("width", w); o.svg.setAttribute("height", h); o.svg.style.overflow = "visible";
        o.tx.setAttribute("x", o.rtl ? w : 0); o.tx.setAttribute("text-anchor", o.rtl ? "end" : "start");
        o.el.style.width = w + "px";
      });
    }
    function updateQdraws() {
      qdraws.forEach(function (o) {
        var p = reduce ? 1 : prog(o.el, phone.matches ? .2 : .5, 1), n = o.spans.length, K = Math.min(1, 40 / n);   // marks draw one after another, from the text outward; no more than ~40 marks' worth of scrolling
        o.spans.forEach(function (t, k) {
          var i = o.rtl ? n - 1 - k : k, a = (1 - .2) * i / n, q = seg(p, a, a + .2), f = seg(p, a + .12, a + .2);
          t.style.strokeDashoffset = ((1 - q) * QD_LEN * u0()).toFixed(1) + "px";
          t.style.fillOpacity = f.toFixed(3); t.style.strokeOpacity = q > 0 ? 1 : 0;
        });
      });
    }
    function u0() { return U(); }
    // the time-based loop: runs while the stage is on screen
    var tickOn = false, tickLast = 0;
    function tickLoop(ts) { if (!tickOn) return; var dt = tickLast ? Math.min(.05, (ts - tickLast) / 1000) : 0; tickLast = ts; tickers.forEach(function (f) { f(dt); }); requestAnimationFrame(tickLoop); }
    if (tickers.length && "IntersectionObserver" in window && !reduce) new IntersectionObserver(function (e) { var on = e[0].isIntersecting; if (on && !tickOn) { tickOn = true; tickLast = 0; requestAnimationFrame(tickLoop); } else if (!on) tickOn = false; }).observe(stage);

    /* ---- wiring ---- */
    var queued = false;
    function refresh() {
      if (queued) return; queued = true;
      requestAnimationFrame(function () { queued = false; if (layout()) { positionBig(); buildSwirl(); layoutSpiral(); buildHook(); measure(); place(); updateSpiral(); updateGrow(); updateQuote(); updateHook(); updateBig(); updatePower(); updateBigType(); updateFall(); updateBoxes(); fitQuotes(); layoutRings(); layoutQdraws(); measureOri(); placeOri(); drawRings(); updateBites(); updateQdraws(); } });
    }
    if (window.ResizeObserver) new ResizeObserver(refresh).observe(stage);
    addEventListener("load", function () { refresh(); setTimeout(refresh, 500); });
    addEventListener("resize", function () { if (S) { S.u = U(); draw(rot); } refresh(); });
    addEventListener("scroll", function () { fitQuotes(); place(); updateSpiral(); updateGrow(); updateQuote(); updateHook(); updateBig(); updatePower(); updateBigType(); updateFall(); updateBoxes(); placeOri(); drawRings(); updateBites(); updateQdraws(); if (S) draw(rot); }, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    refresh();
    setTimeout(refresh, 400); setTimeout(refresh, 1500);
  }
})();

/* The strip Safari leaves under the page (where its bottom bar floats) shows the page's own background. Keep that background the colour of the section at the bottom of the screen, so the last section runs right to the edge. */
(function () {
  var root = document.documentElement, stages = [].slice.call(document.querySelectorAll(".stage")), ticking = false;
  if (!stages.length) return;
  function paint() {
    ticking = false;
    var y = innerHeight - 2, hit = null;
    stages.forEach(function (s) { if (!s.offsetParent) return; var r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) hit = s; });
    var c = hit && getComputedStyle(hit).backgroundColor;
    root.style.backgroundColor = c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent" ? c : "";
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll();
})();
