/* Scrolling past the end of a page carries on to the next one.
   Usage: <script src="nextpage.js" data-next="coraline.html"></script>. Polygamy side only.
   Tokens, TBD: PAST (how far past the end you scroll), SETTLE_MS (how long you must have rested at the end first). */
(function () {
  var s = document.currentScript, next = s && s.dataset.next; if (!next) return;
  var PAST = +s.dataset.past || 300, SETTLE_MS = 500, TOUCH_PX = 140;
  var root = document.documentElement, acc = 0, since = 0, going = false, y0 = null;
  function atEnd() { return scrollY + innerHeight >= root.scrollHeight - 2; }
  function ok() { return root.dataset.side === "poly" && !going; }
  function go() { going = true; location.href = next; }
  addEventListener("scroll", function () { if (atEnd()) { if (!since) since = performance.now(); } else { since = 0; acc = 0; } }, { passive: true });
  addEventListener("wheel", function (e) {
    if (!ok()) return;
    if (!atEnd()) { acc = 0; return; }
    if (!since) since = performance.now();
    if (e.deltaY <= 0) { acc = 0; return; }
    if (performance.now() - since < SETTLE_MS) return;   // ignore the tail of the scroll that brought you here
    acc += e.deltaY; if (acc >= PAST) go();
  }, { passive: true });
  addEventListener("touchstart", function (e) { y0 = e.touches[0].clientY; }, { passive: true });
  addEventListener("touchmove", function (e) {
    if (!ok() || y0 === null || !atEnd()) return;
    if (performance.now() - since < SETTLE_MS) return;
    if (y0 - e.touches[0].clientY > TOUCH_PX) go();
  }, { passive: true });
  addEventListener("keydown", function (e) {
    if (!ok() || !atEnd() || (e.key !== "ArrowDown" && e.key !== "PageDown" && e.key !== " " && e.key !== "End")) return;
    if (performance.now() - since < SETTLE_MS) return;
    acc += 100; if (acc >= PAST) go();
  });
})();
