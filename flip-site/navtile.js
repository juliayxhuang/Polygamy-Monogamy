/* Polygamy menu: opening it draws the heart tile in around the links, each piece in its own random colour.
   The tile is drawn at the menu icon's size. Settings from the tool; every value is a TBD token. */
(function () {
  var SPEED = 3.0, DITHER = 0.35, STAGGER = 0.8, GAP_ROW_P = 0.55, GAP_SOLO_P = 0.06, STROKE = 1.5, ICON_FRAME = 65, TILE_FRAME = 193;   // icon frame (design units) over the tile drawing's frame
  var BG = "#FFB6CA", BASE = "#FFED9D", COLS = ["#D4FF99", "#DCFBFF", "#FFF6C2"];   // the whole pattern is pale yellow (BASE); the mouse turns pieces a random pastel (COLS) that fades back
  var ZONE_X = 0.05, ZONE_Y = 0.1;   // TBD: how much empty room (in tile widths / heights) the pattern leaves around each link; it was .6 / .9, so now it creeps right up to the links
  var REACH = 1.6, TRAIL_MS = 1500;   // TBD: how far from the pointer (in tile widths) pieces change, and how long a changed piece takes to fade back to yellow
  var PATHS = ["M76.245 31.0908C71.305 31.0908 67.08 32.5208 63.57 35.3808C60.19 38.1108 58.5 42.0758 58.5 47.2758C58.5 52.7358 60.385 57.8058 64.155 62.4858C68.055 67.0358 72.865 70.9358 78.585 74.1858L76.44 71.4558C71.37 71.3258 67.275 72.6258 64.155 75.3558C61.165 78.2158 59.475 82.0508 59.085 86.8608L59.085 89.5908L59.085 141.266C59.085 146.466 57.85 150.431 55.38 153.161C52.91 156.021 49.465 157.451 45.045 157.451C39.845 157.451 35.555 155.631 32.175 151.991C28.925 148.351 27.04 143.736 26.52 138.146L8.38501 138.146C9.42501 143.606 11.7 148.416 15.21 152.576C18.72 156.736 23.075 159.986 28.275 162.326C33.605 164.666 39.39 165.836 45.63 165.836C53.82 165.836 60.645 163.626 66.105 159.206C71.565 154.786 74.295 148.611 74.295 140.681L74.295 91.1508C74.295 88.5508 74.88 86.5358 76.05 85.1058C77.22 83.8058 78.91 83.1558 81.12 83.1558C83.46 83.1558 85.475 84.0008 87.165 85.6908C88.985 87.3808 90.22 89.8508 90.87 93.1008L97.305 93.1008C96.655 88.1608 95.29 84.0658 93.21 80.8158C91.13 77.5658 88.335 74.8358 84.825 72.6258C80.535 70.0258 77.025 66.8408 74.295 63.0708C71.695 59.3008 70.395 55.5308 70.395 51.7608C70.395 48.9008 71.305 46.5608 73.125 44.7408C74.945 42.7908 77.545 41.8158 80.925 41.8158C83.005 41.8158 84.955 42.2058 86.775 42.9858C88.595 43.7658 90.22 45.0008 91.65 46.6908L97.89 46.6908C95.94 41.6208 93.015 37.7858 89.115 35.1858C85.345 32.4558 81.055 31.0908 76.245 31.0908ZM32.955 71.0658C25.675 71.0658 19.63 73.2758 14.82 77.6958C10.14 82.1158 7.80002 87.7058 7.80002 94.4658C7.80002 101.616 10.14 107.141 14.82 111.041C19.5 114.941 26.455 117.671 35.685 119.231L59.475 123.521L59.475 115.916L40.56 112.211C35.1 111.301 30.94 109.546 28.08 106.946C25.22 104.346 23.79 100.836 23.79 96.4158C23.79 92.3858 25.22 89.0708 28.08 86.4708C31.07 83.8708 34.71 82.5708 39 82.5708C43.42 82.5708 47.58 83.8708 51.48 86.4708C55.38 89.0708 58.175 92.2558 59.865 96.0258L63.57 93.6858C60.58 86.2758 56.355 80.6208 50.895 76.7208C45.435 72.9508 39.455 71.0658 32.955 71.0658Z", "M116.154 30.685C121.094 30.685 125.319 32.115 128.829 34.975C132.209 37.705 133.899 41.67 133.899 46.87C133.899 52.33 132.014 57.4 128.244 62.08C124.344 66.63 119.534 70.53 113.814 73.78L115.959 71.05C121.029 70.92 125.124 72.22 128.244 74.95C131.234 77.81 132.924 81.645 133.314 86.455L133.314 89.185L133.314 140.86C133.314 146.06 134.549 150.025 137.019 152.755C139.489 155.615 142.934 157.045 147.354 157.045C152.554 157.045 156.844 155.225 160.224 151.585C163.474 147.945 165.359 143.33 165.879 137.74L184.014 137.74C182.974 143.2 180.699 148.01 177.189 152.17C173.679 156.33 169.324 159.58 164.124 161.92C158.794 164.26 153.009 165.43 146.769 165.43C138.579 165.43 131.754 163.22 126.294 158.8C120.834 154.38 118.104 148.205 118.104 140.275L118.104 90.745C118.104 88.145 117.519 86.13 116.349 84.7C115.179 83.4 113.489 82.75 111.279 82.75C108.939 82.75 106.924 83.595 105.234 85.285C103.414 86.975 102.179 89.445 101.529 92.695L95.0944 92.695C95.7444 87.755 97.1094 83.66 99.1894 80.41C101.269 77.16 104.064 74.43 107.574 72.22C111.864 69.62 115.374 66.435 118.104 62.665C120.704 58.895 122.004 55.125 122.004 51.355C122.004 48.495 121.094 46.155 119.274 44.335C117.454 42.385 114.854 41.41 111.474 41.41C109.394 41.41 107.444 41.8 105.624 42.58C103.804 43.36 102.179 44.595 100.749 46.285L94.5094 46.285C96.4594 41.215 99.3844 37.38 103.284 34.78C107.054 32.05 111.344 30.685 116.154 30.685ZM159.444 70.66C166.724 70.66 172.769 72.87 177.579 77.29C182.259 81.71 184.599 87.3 184.599 94.06C184.599 101.21 182.259 106.735 177.579 110.635C172.899 114.535 165.944 117.265 156.714 118.825L132.924 123.115L132.924 115.51L151.839 111.805C157.299 110.895 161.459 109.14 164.319 106.54C167.179 103.94 168.609 100.43 168.609 96.01C168.609 91.98 167.179 88.665 164.319 86.065C161.329 83.465 157.689 82.165 153.399 82.165C148.979 82.165 144.819 83.465 140.919 86.065C137.019 88.665 134.224 91.85 132.534 95.62L128.829 93.28C131.819 85.87 136.044 80.215 141.504 76.315C146.964 72.545 152.944 70.66 159.444 70.66Z"], GW = 179, GH = 138, OX = 7, OY = 29;
  var NS = "http://www.w3.org/2000/svg";
  var p2d = PATHS.map(function (d) { return new Path2D(d); }), LEN = null;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var D = 4 / SPEED, W = D * .42, F = D * .2, SPAN = Math.max(0, D - W - F) * STAGGER;

  function seg(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function ease(x) { return 1 - Math.pow(1 - x, 3); }   // out-ease: visible from the first frame
  function lengths() {
    if (LEN) return LEN;
    var meas = document.createElementNS(NS, "svg"); meas.style.cssText = "position:absolute;visibility:hidden;width:0;height:0"; document.body.appendChild(meas);
    LEN = PATHS.map(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); meas.appendChild(p); return p.getTotalLength(); });
    document.body.removeChild(meas); return LEN;
  }

  var raf = 0, cleanup = null;
  window.pmNavOpen = function (nav) {
    if (!nav) return;
    if (cleanup) { cleanup(); cleanup = null; }
    var cv = nav.querySelector("canvas.nav-tile");
    if (!cv) { cv = document.createElement("canvas"); cv.className = "nav-tile"; nav.prepend(cv); }
    cancelAnimationFrame(raf);
    var ctx = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1), len = lengths();
    var w = nav.clientWidth, h = nav.clientHeight; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var mb0 = document.querySelector(".chrome-menu-p"), ih = mb0 ? mb0.getBoundingClientRect().height : 0;
    var k = ih > 0 ? ih * dpr / GH : (ICON_FRAME / TILE_FRAME) * Math.min(w / 1512, h / 982) * dpr;   // the tile pair is drawn at the size of the menu icon
    var gw = GW * k, gh = GH * k, cols = Math.ceil(cv.width / gw) + 2, rows = Math.ceil(cv.height / gh) + 2, x0 = (cv.width - cols * gw) / 2, y0 = (cv.height - rows * gh) / 2;
    // clear zones around the links, so the pattern runs around them
    var nr = nav.getBoundingClientRect(), zones = [];
    [].forEach.call(nav.querySelectorAll("a.abs, p.abs, button.t, .g"), function (el) {
      var r = el.getBoundingClientRect(); if (!r.width) return;
      zones.push({ l: (r.left - nr.left) * dpr - gw * ZONE_X, r: (r.right - nr.left) * dpr + gw * ZONE_X, t: (r.top - nr.top) * dpr - gh * ZONE_Y, b: (r.bottom - nr.top) * dpr + gh * ZONE_Y });
    });
    var items = [];
    for (var r = 0; r < rows; r++) {
      var gs = -1, gl = 0; if (Math.random() < GAP_ROW_P) { gs = Math.floor(Math.random() * cols); gl = 2 + Math.floor(Math.random() * 6); }   // a run of missing pieces in some rows
      for (var c = 0; c < cols; c++) {
      var x = x0 + c * gw + (r % 2 ? gw / 2 : 0), y = y0 + r * gh, cx = x + gw / 2, cy = y + gh / 2;
      if (c >= gs && c < gs + gl) continue;
      if (Math.random() < GAP_SOLO_P) continue;
      if (zones.some(function (z) { return cx > z.l && cx < z.r && cy > z.t && cy < z.b; })) continue;
      items.push({ x: x, y: y, cx: cx, cy: cy, rnd: Math.random(), col: BASE });
      }
    }
    // the animation comes out of the menu button itself
    var mb = document.querySelector(".chrome-menu-p"), mr = mb ? mb.getBoundingClientRect() : { left: nr.right - 60, right: nr.right, top: nr.top, bottom: nr.top + 60 };
    var ox = ((mr.left + mr.right) / 2 - nr.left) * dpr, oy = ((mr.top + mr.bottom) / 2 - nr.top) * dpr;
    var far = Math.max(Math.hypot(ox, oy), Math.hypot(cv.width - ox, oy), Math.hypot(ox, cv.height - oy), Math.hypot(cv.width - ox, cv.height - oy));
    var v = items.map(function (it) { return (Math.hypot(it.cx - ox, it.cy - oy) / far) * (1 - DITHER) + it.rnd * DITHER; });   // out from the button, shuffled by the dither
    var lo = Math.min.apply(null, v), hi = Math.max.apply(null, v);
    items.forEach(function (it, n) { it.rank = (v[n] - lo) / ((hi - lo) || 1); });
    // the links arrive with the wave: each fades in when the wave reaches it
    var links = [].map.call(nav.querySelectorAll("a.abs, p.abs, .g"), function (el) {
      var r = el.getBoundingClientRect(), d = Math.hypot(((r.left + r.right) / 2 - nr.left) * dpr - ox, ((r.top + r.bottom) / 2 - nr.top) * dpr - oy) / far;
      return { el: el, at: Math.max(0, Math.min(1, (d - lo) / ((hi - lo) || 1))) * SPAN + W * .3 };
    });
    function showLinks(t) { links.forEach(function (l) { l.el.style.opacity = t === null ? "" : seg(t, l.at, l.at + D * .22); }); }

    // pieces that have finished are drawn once onto a still layer, so each frame only redraws the ones still arriving
    // after the pieces have drawn in, the pointer turns the ones near it a random pastel, and they fade back to yellow
    function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
    function mixc(a, b, t) { var A = hex(a), B = hex(b); return "rgb(" + [0, 1, 2].map(function (i) { return Math.round(A[i] + (B[i] - A[i]) * t); }).join(",") + ")"; }
    var live = false, loop = 0;
    function interact() {
      if (live) return; live = true; done_all();
      if (window.matchMedia && (matchMedia("(max-width: 760px)").matches || matchMedia("(hover: none)").matches)) return;   // no pointer effect on a phone
      var nr2 = nav.getBoundingClientRect();
      function paint(ts) {
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, cv.width, cv.height);
        var busy = false;
        for (var n = 0; n < items.length; n++) {
          var it = items[n], col = BASE;
          if (it.hot) { var age = ts - it.hot; if (age < TRAIL_MS) { busy = true; col = age < TRAIL_MS * .4 ? it.hotCol : mixc(it.hotCol, BASE, (age - TRAIL_MS * .4) / (TRAIL_MS * .6)); } else it.hot = 0; }
          fillItem(ctx, it, col);
        }
        loop = busy ? requestAnimationFrame(paint) : 0;
      }
      function move(e) {
        var px = (e.clientX - nr2.left) * dpr, py = (e.clientY - nr2.top) * dpr, R = gw * REACH, now = performance.now();
        for (var n = 0; n < items.length; n++) { var it = items[n]; if (Math.hypot(it.cx - px, it.cy - py) < R && (!it.hot || now - it.hot > 250)) { it.hot = now; it.hotCol = COLS[Math.floor(Math.random() * COLS.length)]; } }
        if (!loop) loop = requestAnimationFrame(paint);
      }
      nav.addEventListener("pointermove", move);
      cleanup = function () { nav.removeEventListener("pointermove", move); cancelAnimationFrame(loop); live = false; };
    }
    function done_all() { for (var n = 0; n < items.length; n++) items[n].done = true; }
    var cache = document.createElement("canvas"); cache.width = cv.width; cache.height = cv.height; var cctx = cache.getContext("2d");
    function fillItem(c, it, col) { c.setTransform(k, 0, 0, k, it.x, it.y); c.translate(-OX, -OY); c.globalAlpha = 1; c.fillStyle = col || it.col; for (var j = 0; j < p2d.length; j++) c.fill(p2d[j]); }
    function draw(t) {
      if (!cv.width || !cv.height || !cache.width || !cache.height) return;   // the menu was not laid out yet: nothing to draw
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(cache, 0, 0);
      ctx.lineJoin = "round"; ctx.lineCap = "round";
      for (var n = 0; n < items.length; n++) {
        var it = items[n]; if (it.done) continue;
        var s = it.rank * SPAN, p = ease(seg(t, s, s + W)), f = seg(t, s + W, s + W + F);
        if (p <= 0) continue;
        if (f >= 1) { fillItem(cctx, it); fillItem(ctx, it); it.done = true; continue; }
        ctx.setTransform(k, 0, 0, k, it.x, it.y); ctx.translate(-OX, -OY);
        ctx.lineWidth = STROKE; ctx.strokeStyle = it.col; ctx.fillStyle = it.col;
        for (var j = 0; j < p2d.length; j++) {
          ctx.globalAlpha = 1 - f; ctx.setLineDash([len[j], len[j]]); ctx.lineDashOffset = len[j] * (1 - p); ctx.stroke(p2d[j]);
          if (f > 0) { ctx.globalAlpha = f; ctx.fill(p2d[j]); }
        }
      }
      ctx.globalAlpha = 1;
    }
    if (reduce) { draw(D + 1); showLinks(null); interact(); return; }
    showLinks(0);
    var t0 = 0;
    function frame(ts) {
      if (nav.hidden) return;
      if (!t0) t0 = ts; var t = (ts - t0) / 1000; draw(t); showLinks(t);
      if (t < D + .2) raf = requestAnimationFrame(frame); else { showLinks(null); interact(); }
    }
    raf = requestAnimationFrame(frame);
  };
})();
