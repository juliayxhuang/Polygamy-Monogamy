/* Fixed to the top of every page: the home button (the small wordmark), the menu icon, and the menu itself. One set per side. */
(() => {
  const turn = document.getElementById("turn");
  if (!turn) return;
  const side = (cls, mark, glyph, items, closeText, bg) => `
<div class="${cls} chrome-bar">
  <a class="chrome-home chrome-home-${cls} wordmark" href="index.html" aria-label="[PLACEHOLDER: HOME BUTTON LABEL]"><img src="${mark}" alt=""></a>
  <button type="button" class="chrome-menu chrome-menu-${cls}" aria-label="[PLACEHOLDER: MENU BUTTON LABEL]"><img src="${glyph}" alt=""></button>
</div>
<div class="${cls} chrome-nav chrome-nav-${cls}" hidden>${items}</div>`;
  const poly = side("p", "assets/polygamy-wordmark.svg", "assets/menu-polygamy.svg", `
  <button type="button" class="t chrome-close chrome-close-p">X</button>
  <p class="abs t91" style="--x:-706;--y:152">Interviews</p>
  <a class="abs t65" href="anja.html" style="--x:-296;--y:213">Anja</a>
  <a class="abs t65" href="coraline.html" style="--x:-386;--y:272">Coraline</a>
  <a class="abs t91" href="about.html" style="--x:421;--y:380">About</a>
  <a class="abs t91" href="smorgasbord.html" style="--x:-273;--y:613">Smorgasbord</a>`);
  const mono = side("m", "assets/monogamy-wordmark.svg", "assets/menu-monogamy.svg", `
  <button type="button" class="t chrome-close chrome-close-m">Close</button>
  <p class="abs-c t65" style="--y:229">Interviews</p>
  <a class="abs-c t65 it" href="aiden.html" style="--y:323">Aiden</a>
  <a class="abs-c t65 it" href="louis.html" style="--y:394">Louis</a>
  <a class="abs-c t65" href="smorgasbord.html" style="--y:538">Smorgasbord</a>
  <a class="abs-c t65" href="about.html" style="--y:721">About</a>`);
  const box = document.createElement("div");
  box.innerHTML = poly + mono;
  turn.prepend(...box.children);

  document.querySelectorAll(".chrome-menu").forEach(b => b.addEventListener("click", () => { document.querySelectorAll(".chrome-nav").forEach(n => { n.hidden = false; }); }));
  document.querySelectorAll(".chrome-close").forEach(b => b.addEventListener("click", () => { document.querySelectorAll(".chrome-nav").forEach(n => { n.hidden = true; }); }));
  addEventListener("keydown", e => { if (e.key === "Escape") document.querySelectorAll(".chrome-nav").forEach(n => { n.hidden = true; }); });

  // The home button is also a handle for turning the page: a click goes home, a drag turns the page (flip.js) and must not also go home.
  document.querySelectorAll(".chrome-home").forEach(a => {
    let x = 0, y = 0, moved = false;
    a.addEventListener("pointerdown", e => { x = e.clientX; y = e.clientY; moved = false; });
    a.addEventListener("pointermove", e => { if (Math.hypot(e.clientX - x, e.clientY - y) > 6) moved = true; });
    a.addEventListener("click", e => { if (moved) { e.preventDefault(); moved = false; } });
  });
})();
