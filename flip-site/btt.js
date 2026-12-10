/* "Back to top": at the end of each interview, returns to the top of that interview. */
(function () {
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a.btt"); if (!a) return;
    var t = document.getElementById(a.getAttribute("href").slice(1)); if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY, behavior: still ? "auto" : "smooth" });
  });
})();
