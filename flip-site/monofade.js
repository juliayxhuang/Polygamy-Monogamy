/* Monogamy interviews: each paragraph fades in (with a very small rise) as it scrolls into view.
   Tokens, TBD: START (where on screen it begins, as a fraction of the screen height), SPAN (how much scrolling it takes), RISE (design units). */
(function () {
  var cols = [].slice.call(document.querySelectorAll(".m-col"));
  if (!cols.length || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  var START = 0.96, SPAN = 0.22, RISE = 14, ps = [], queued = false;
  cols.forEach(function (c) { [].forEach.call(c.querySelectorAll("p"), function (p) { if (p.textContent.replace(/[\s​]/g, "")) ps.push(p); }); });
  function update() {
    queued = false;
    var h = innerHeight, u = (cols[0].getBoundingClientRect().width || 985) / 985;
    ps.forEach(function (p) {
      if (!p.offsetParent) return;                       // the other side is hidden
      var t = Math.max(0, Math.min(1, (h * START - p.getBoundingClientRect().top) / (h * SPAN))), e = 1 - Math.pow(1 - t, 3);
      p.style.opacity = e.toFixed(3);
      p.style.transform = "translateY(" + ((1 - e) * RISE * u).toFixed(1) + "px)";
    });
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ask);
  ask(); setTimeout(ask, 400);
})();
