/* About page, polygamy side: the text answers the mouse. Each word you pass over is drawn in again, left to right, in one of the polygamy colours,
   and lets go of the colour a moment after you leave. Off on phones and touch screens.
   Tokens, all TBD: DRAW_MS (how long a word takes to draw in), HOLD_MS (how long it keeps the colour after the mouse leaves), FADE_MS. */
(function () {
  var root = document.querySelector(".p .about-text");
  if (!root) return;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, noHover = matchMedia("(max-width: 760px), (hover: none)");
  var COLOURS = ["#007E0A", "#CC008C", "#006FC4"], DRAW_MS = 380, HOLD_MS = 350, FADE_MS = 600, last = -1;
  function pick() { var i; do { i = Math.floor(Math.random() * COLOURS.length); } while (i === last); last = i; return COLOURS[i]; }

  // every word outside the link becomes its own span (spaces stay as plain text, so the lines wrap exactly as before)
  var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentNode.closest("a") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } }), nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function (n) {
    var parts = n.nodeValue.split(/(\s+)/), frag = document.createDocumentFragment();
    parts.forEach(function (p) {
      if (!p) return;
      if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
      var w = document.createElement("span"); w.className = "aw"; w.textContent = p; frag.appendChild(w);
    });
    n.parentNode.replaceChild(frag, n);
  });

  [].forEach.call(root.querySelectorAll(".aw"), function (w) {
    var o = null, a = null, timer = 0;
    function make() { o = document.createElement("span"); o.className = "aw-o"; o.setAttribute("aria-hidden", "true"); o.textContent = w.firstChild.nodeValue; w.appendChild(o); }
    w.addEventListener("pointerenter", function () {
      if (still || noHover.matches) return;
      clearTimeout(timer); if (!o) make(); if (a) a.cancel();
      o.style.color = pick(); o.style.opacity = "1";
      w.style.color = "";
      a = o.animate([{ clipPath: "inset(-20% 100% -20% 0)" }, { clipPath: "inset(-20% 0 -20% 0)" }], { duration: DRAW_MS, fill: "forwards", easing: "ease-out" });
      a.onfinish = function () { w.style.color = "transparent"; };   // once drawn, the black word underneath steps aside so the colour is not thickened by it
    });
    w.addEventListener("pointerleave", function () {
      if (!o) return;
      timer = setTimeout(function () {
        w.style.color = "";
        var f = o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, fill: "forwards" });
        f.onfinish = function () { if (a) { a.cancel(); a = null; } f.cancel(); o.style.opacity = "0"; };
      }, HOLD_MS);
    });
  });
})();
