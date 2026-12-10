/* Pages that hold two interviews one after the other open at the right one.
   <body data-start-poly="stage-coraline"> or data-start-mono="stage-louis". */
(function () {
  var side = document.documentElement.dataset.side, id = document.body.dataset[side === "poly" ? "startPoly" : "startMono"];
  if (!id) return;
  function go() { var el = document.getElementById(id); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY); }
  go();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(go, 60); });
})();
