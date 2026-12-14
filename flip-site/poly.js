/* Interactions built from the Figma frames: the polygamy smorgasbord. */
(() => {
  // both boards live on this page and the page flips between them: the <html> classes follow whichever board is showing, and a flip lands on the matching page
  // (same category open, same "?" page open) instead of wherever the other board was left
  const reg = {}, html = document.documentElement, phoneMQ = matchMedia("(max-width: 760px)");
  const syncHtml = () => { const a = reg[html.dataset.side]; if (!a) return; html.classList.toggle("bord-zoomed", !!a.open() || (a.info() && !phoneMQ.matches)); html.classList.toggle("bord-info", a.info()); };
  let flipToken = 0;
  new MutationObserver(() => {
    const side = html.dataset.side, from = reg[side === "poly" ? "mono" : "poly"], to = reg[side], token = ++flipToken;
    syncHtml();
    document.querySelectorAll(".chrome-home, .chrome-heart").forEach(b => b.dispatchEvent(new Event("pointerleave")));   // a hover left half-way by the flip must not leave a button faded out
    if (!from || !to) return;
    const go = () => {   // wait for the turn to finish: a rotated page cannot be measured
      if (token !== flipToken) return;
      if (html.classList.contains("turning")) { requestAnimationFrame(go); return; }
      to.reload();   // the answers are shared: pick up anything filled in on the other side
      if (!from.info() && to.info()) to.closeInfo();
      const k = from.open() ? from.open().dataset.cat : null;
      if (to.open() && to.open().dataset.cat !== k) to.hide();
      if (k && !to.open()) to.showBy(k);
      if (from.info() && !to.info()) to.openInfo();
      syncHtml();
    };
    go();
  }).observe(html, { attributes: true, attributeFilter: ["data-side"] });
  [document.getElementById("p-bord"), document.getElementById("m-bord")].forEach(st => { if (st) setup(st); });
  function setup(stage) {
  /* Smorgasbord (polygamy): click a category, click options, then click how you feel about each one. Answers are kept for this visit (this tab). */
  const mono = stage.id === "m-bord";   // the monogamy board: no swashes, no colour; italics on hover and a drawn ornament for a choice
  const phone = matchMedia("(max-width: 760px)");   // phone layout (Figma iPhone frames): the stage is 393 units wide
  let ZOOM = 2.5, LIMX = 736, LIMRX = 700, LIMRY = 320;
  const DESK = { cx: mono ? 0 : -20, cy: mono ? 470 : 490, rx: 400, ry: 195 }, PHONE = { cx: 0, cy: 366, rx: 125, ry: 120 };   // TBD: where the category name sits (design units from the middle of the page / the top) and the base half-width / half-height of the ring the options sit on
  let CIRCLE = DESK;
  const probe = document.createElement("i"); probe.style.cssText = "position:absolute;visibility:hidden;width:calc(1000 * var(--u));height:0;left:0;top:0"; stage.appendChild(probe);
  const U = () => probe.offsetWidth / 1000 || 1;   // layout width, not the drawn one: while the page is mid-flip it is rotated and a drawn width would be wrong
  //                                  // TBD: how far the category zooms
  const KEY = "pm-bord-answers-v2";   // one set of answers for both sides, kept as the number of the note (Yes = 0 ...), since the two sides word the notes differently
  const NOTES = mono ? ["Yes", "Maybe", "Maybe in the Future", "Let’s talk", "Definitely no"] : ["Yes", "Maybe", "Maybe In The Future", "Let's Talk", "Definitely No"];   // the suggested notations from the smorgasbord image

  // Categories and the options inside them. Options come from the three smorgasbord images; where they overlapped, each is listed once.
  const OPTS = {
    "spiritual": ["Esoteric discussions", "Magical workings", "Shared ritual/prayer", "Shared beliefs", "Discussions"],
    "physical": ["Dance", "Cuddles", "Hugs", "Pets", "Massage", "Hand-holding", "Nudity", "Kissing", "Co-sleeping", "Body contact"],
    "sexual": ["Kissing", "Orgasms?", "Involving genitals, anus", "Chemical reaction", "Body touch", "Sexual acts", "Intercourse", "Sexual talk", "Fondling"],
    "power-h": ["Boss - employee", "Sponsor - Sponsee", "Teacher - student", "Mentor/guide", "Guardian - ward"],
    "emotional": ["Being vulnerable", "Love languages", "Sharing values, beliefs", "Sharing", "Words of affection", "Confidante", "Emotional support"],
    "companion": ["Playfulness", "Shared activity/interests", "Intellectual/Philosophical Discussions", "Friendship"],
    "kink": ["Sadomasochism", "Sadism", "Fetishes", "Masochism", "Domination", "Submission"],
    "creative": ["Visual Art", "Craft", "Music", "Yoga", "Comedy", "Acrobatics", "Dance", "Theatre", "Improv", "Martial Arts"],
    "labels": ["Chosen family", "Spouses", "Parent", "Cousin", "Sibling", "Datemate", "Boy/Girl friend", "Aunt", "Uncle", "~when/how these can be used"],
    "exclusivity": ["Sexual", "Emotional", "Social", "Structural"],
    "domestic": ["Routines", "Chores", "Sharing a dwelling/home", "Sharing a sleeping space", "Cooking together", "Sharing meals", "Cohabitation"],
    "financial": ["Money", "Payments", "Shared accounts", "Responsibilities", "Property", "Support"],
    "cocare": ["Family (sick, elderly)", "Animals", "Plants", "Children"],
    "collab": ["Teaching", "Projects", "Organization", "Artistic collaboration", "Business partnership"],
    "pda": ["Events", "Friends", "Family", "Work", "Social media", "Seen together", "Shared social circles", "Presenting as a social unit"],
    "legal": ["Power of attorney", "Business Partner", "Adoption", "Marriage", "Executor of Will", "Civil partnership", "LLC"],
    "communication": ["Daily", "Weekly", "Monthly", "Annually", "Inconsistently", "In-Person", "Phone", "Text", "Written"],
    "partnership": ["Shared goals, values", "Commitment", "Routine", "Embracing change"],
    "support": ["Listening", "Empathy", "Being asked for advice", "Confidante"],
    "power-x": ["Age Play", "Pet Play", "D/s", "M/s"],
    "romantic": ["Cultivating uniqueness", "Emotional attraction", "Shared experiences (going-on dates)", "Chemical reaction", "Feelings of specialness", "Courtship"],
    "work": ["Combining social & collaborative", "Colleagues", "Partners", "A combination of Collaborative, Financial, & Social"],
    "caregiving": ["Health", "Sponsorship", "Reliability", "Emergencies", "End of Life / Death", "Receiving care from", "Giving care to", "Emergency contact"],
    "health": ["STI testing", "Sharing test results", "Safer sex", "Contraception", "Pregnancy"],
    "jealousy": ["Reassurance", "Compersion", "Check-ins"],
    "oppression": ["Race", "Ability", "Gender", "Class", "Skills", "Influence", "Citizenship", "Financial", "Sexual orientation"]
  };

  const TITLES = {};
  stage.querySelectorAll(".cat").forEach(c => { TITLES[c.dataset.cat] = TITLES[c.dataset.cat] || c.textContent; });

  // answers[cat][option] = notation
  let answers = {};
  const load = () => { answers = {}; try { const raw = JSON.parse(sessionStorage.getItem(KEY)) || {}; Object.keys(raw).forEach(k => { answers[k] = {}; Object.keys(raw[k]).forEach(o => { const t = NOTES[raw[k][o]]; if (t) answers[k][o] = t; }); }); } catch (e) {} };
  load();
  const save = () => { try { const raw = {}; Object.keys(answers).forEach(k => { raw[k] = {}; Object.keys(answers[k]).forEach(o => { const i = NOTES.indexOf(answers[k][o]); if (i >= 0) raw[k][o] = i; }); }); sessionStorage.setItem(KEY, JSON.stringify(raw)); } catch (e) {} renderPrint(); };
  const cats = [...stage.querySelectorAll(".cat")];
  const count = k => Object.keys(answers[k] || {}).length;
  const orn = (el, on) => { if (mono && window.pmOrnament) pmOrnament.pin(el, on); };   // monogamy: a finished choice keeps the ornament on top
  if (mono && window.pmOrnament) cats.forEach(c => pmOrnament.attach(c, "above"));
  const refresh = () => cats.forEach(c => { const f = count(c.dataset.cat) > 0; c.classList.toggle("filled", f); orn(c, f); });

  const lines = () => Object.keys(OPTS).filter(k => count(k)).map(k => ({ title: TITLES[k], items: Object.entries(answers[k]) }));
  const asText = () => lines().map(g => g.title + "\n" + g.items.map(([o, n]) => "  " + o + ": " + n).join("\n")).join("\n\n");

  // Print version (shown only when printing)
  const printBox = document.createElement("div"); printBox.className = mono ? "m" : "p"; printBox.id = "bord-print"; document.body.appendChild(printBox);
  function renderPrint() {
    printBox.replaceChildren();
    lines().forEach(g => {
      const h = document.createElement("h2"); h.textContent = g.title; printBox.appendChild(h);
      g.items.forEach(([o, n]) => { const p = document.createElement("p"); p.textContent = o + ": " + n; printBox.appendChild(p); });
    });
  }

  // Save, print, share
  const download = (blob, name) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  };
  // The answers drawn as one tall white page (TBD: layout of the saved page), 1240 px wide (A4 at 150 dpi)
  async function drawPage() {
    try { await document.fonts.load('34px "Gramercy"'); } catch (e) {}
    const W = 1240, M = 110, TS = 44, BS = 34, LH = 1.5, font = '"Gramercy", serif';
    const meas = document.createElement("canvas").getContext("2d");
    const wrap = (text, size) => {
      meas.font = `400 ${size}px ${font}`;
      const out = []; let line = "";
      text.split(" ").forEach(w => { const t = line ? line + " " + w : w; if (meas.measureText(t).width > W - 2 * M && line) { out.push(line); line = w; } else line = t; });
      if (line) out.push(line); return out;
    };
    const rows = [];
    lines().forEach((g, i) => {
      if (i) rows.push({ t: "", s: BS });
      wrap(g.title, TS).forEach(t => rows.push({ t, s: TS }));
      g.items.forEach(([o, n]) => wrap(o + ": " + n, BS).forEach(t => rows.push({ t, s: BS })));
    });
    const H = Math.max(1754, Math.ceil(2 * M + rows.reduce((y, r) => y + r.s * LH, 0)));
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const c = cv.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); c.fillStyle = "#000"; c.textBaseline = "top";
    let y = M; rows.forEach(r => { c.font = `400 ${r.s}px ${font}`; c.fillText(r.t, M, y); y += r.s * LH; });
    return cv;
  }
  const toBlob = (cv, type, q) => new Promise(r => cv.toBlob(r, type, q));
  // the » button opens a small menu: PDF prints (the print version holds your answers), PNG and JPG save a picture
  const shareBtn = stage.querySelector(".bord-share"), menu = stage.querySelector(".bord-share-menu"), helpBtn = stage.querySelector(".bord-help"), info = stage.querySelector(".bord-info");
  const setMenu = on => { menu.hidden = !on; shareBtn.setAttribute("aria-expanded", on ? "true" : "false"); };
  shareBtn.addEventListener("click", e => { e.stopPropagation(); setMenu(menu.hidden); });
  document.addEventListener("click", e => { if (!menu.hidden && !menu.contains(e.target)) setMenu(false); });
  menu.querySelector(".do-pdf").addEventListener("click", () => { setMenu(false); window.print(); });
  menu.querySelector(".do-png").addEventListener("click", async () => { setMenu(false); download(await toBlob(await drawPage(), "image/png"), "smorgasbord.png"); });
  menu.querySelector(".do-jpg").addEventListener("click", async () => { setMenu(false); download(await toBlob(await drawPage(), "image/jpeg", .92), "smorgasbord.jpg"); });

  const opts = stage.querySelector(".bord-opts"), notes = stage.querySelector(".bord-notes"), close = stage.querySelector(".bord-close");
  let open = null, active = null;
  if (mono) { const mq = matchMedia("(max-width: 760px)"), setBack = () => { close.textContent = mq.matches ? "\u2039" : "Back"; close.setAttribute("aria-label", "Back"); }; setBack(); mq.addEventListener("change", setBack); }   // on a phone, Back is a "<"

  function paintOptions() {
    const k = open.dataset.cat;
    [...opts.children].forEach(b => {
      const o = b.dataset.opt, n = (answers[k] || {})[o];
      b.classList.toggle("filled", !!n); b.classList.toggle("on", active === o);
      b.querySelector(".note").textContent = n || "";
      orn(b, !!n);
    });
    [...notes.children].forEach(b => { const on = !!active && (answers[k] || {})[active] === b.dataset.note; b.classList.toggle("on", on); orn(b, on); });
    notes.style.visibility = active ? "visible" : "hidden";
  }

  function show(cat) {
    if (phone.matches) window.scrollTo(0, 0);   // the category page is laid out from the top of the stage
    if (phone.matches) { const H = Math.max(innerHeight / U(), 560); PHONE.cy = Math.round(Math.min(366, H * .36)); stage.style.setProperty("--circle-cy-tbd", PHONE.cy); }   // short screens (Safari with its bars): the whole category page sits higher
    if (phone.matches) { ZOOM = 2.15; CIRCLE = PHONE; LIMX = stage.getBoundingClientRect().width / 2 / U() - 12; LIMRX = LIMX; LIMRY = 200; } else { ZOOM = 2.5; CIRCLE = DESK; LIMX = 736; LIMRX = 700; LIMRY = 320; }
    const r = cat.getBoundingClientRect(), s = stage.getBoundingClientRect();
    const u = U(), tx = s.left + s.width / 2 + CIRCLE.cx * u - (r.left + r.width / 2), ty = s.top + CIRCLE.cy * u - (r.top + r.height / 2);
    open = cat; active = null; stage.classList.add("zoomed"); cat.classList.add("on"); syncHtml();
    cat.style.transform = `translate(${tx}px, ${ty}px) scale(${ZOOM})`;
    opts.replaceChildren();
    OPTS[cat.dataset.cat].forEach(text => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "t"; b.dataset.opt = text;
      b.append(text); const note = document.createElement("span"); note.className = "note"; b.appendChild(note);
      b.addEventListener("click", () => { active = active === text ? null : text; paintOptions(); });
      if (mono && window.pmOrnament) pmOrnament.attach(b, "above");
      opts.appendChild(b);
    });
    notes.replaceChildren();
    NOTES.forEach(text => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "t"; b.dataset.note = text; b.textContent = text;
      b.addEventListener("click", () => {
        if (!active) return;
        const k = cat.dataset.cat; answers[k] = answers[k] || {};
        if (answers[k][active] === text) delete answers[k][active]; else answers[k][active] = text;
        save(); paintOptions(); refresh();
      });
      if (mono && window.pmOrnament) pmOrnament.attach(b, "above");
      notes.appendChild(b);
    });
    // the options circle the category name: an ellipse round it, grown until no label touches another or the name
    const kids = [...opts.children], N = kids.length;
    opts.hidden = false;
    const titleHalfW = r.width * ZOOM / u / 2, titleHalfH = r.height * ZOOM / u / 2, sizes = kids.map(b => { const q = b.getBoundingClientRect(); return { w: q.width / u, h: q.height / u }; });
    let best = null;
    for (let k = 1; k <= 2.2 && !best; k += 0.05) {
      const rx = Math.min(CIRCLE.rx * k, LIMRX), ry = Math.min(CIRCLE.ry * k, LIMRY);
      const pts = kids.map((b, i) => { const ang = -Math.PI / 2 + 2 * Math.PI * i / N; let x = rx * Math.cos(ang), y = ry * Math.sin(ang), half = sizes[i].w / 2; x = Math.max(-LIMX + half - CIRCLE.cx, Math.min(LIMX - half - CIRCLE.cx, x)); return { x, y }; });
      const box = (p, i) => ({ l: p.x - sizes[i].w / 2 - 14, r: p.x + sizes[i].w / 2 + 14, t: p.y - sizes[i].h / 2 - 6, b: p.y + sizes[i].h / 2 + 6 });
      let ok = true; const boxes = pts.map(box);
      for (let i = 0; i < N && ok; i++) {
        const tb = { l: -titleHalfW - 20, r: titleHalfW + 20, t: -titleHalfH - 8, b: titleHalfH + 8 };
        if (boxes[i].l < tb.r && tb.l < boxes[i].r && boxes[i].t < tb.b && tb.t < boxes[i].b) ok = false;
        for (let j = i + 1; j < N && ok; j++) if (boxes[i].l < boxes[j].r && boxes[j].l < boxes[i].r && boxes[i].t < boxes[j].b && boxes[j].t < boxes[i].b) ok = false;
      }
      if (ok || k > 2.15) best = pts;
    }
    if (phone.matches) {
      // phone: the options sit in rows like the main board (up to 3 across, staggered by the row's count), half above the name and half below
      const W = stage.getBoundingClientRect().width / u - 24, GAP = 16, ROW_H = 66, FIRST = titleHalfH + 58;   // TBD: row spacing and the gap between the name and its first row
      const rowsOf = list => { const rows = []; let i = 0; while (i < list.length) { let n = Math.min(3, list.length - i); while (n > 1 && list.slice(i, i + n).reduce((t, k) => t + sizes[k].w, 0) + GAP * (n - 1) > W) n--; rows.push(list.slice(i, i + n)); i += n; } return rows; };
      const idx = kids.map((_, i) => i), above = idx.slice(0, Math.ceil(N / 2)), below = idx.slice(Math.ceil(N / 2));
      const put = (rows, sign) => rows.forEach((row, r) => row.forEach((k, j) => { best[k] = { x: ((j + .5) / row.length - .5) * W, y: sign * (FIRST + r * ROW_H) }; }));
      best = []; put(rowsOf(above).reverse().reverse(), -1); put(rowsOf(below), 1);
    }
    kids.forEach((b, i) => { b.style.setProperty("--px", best[i].x.toFixed(1)); b.style.setProperty("--py", best[i].y.toFixed(1)); });
    if (phone.matches) {   // the notes sit under the options, but never lower than the bottom buttons allow
      const H = Math.max(innerHeight / U(), 560), maxY = Math.max.apply(null, kids.map((b, i) => CIRCLE.cy + best[i].y + sizes[i].h / 2));
      stage.style.setProperty("--notes-top", Math.min(655, Math.max(maxY + 30, H - 255)).toFixed(0));
    }
    paintOptions(); opts.hidden = false; notes.hidden = false; close.hidden = false;
  }
  function hide() {
    if (!open) return;
    opts.hidden = true; notes.hidden = true; close.hidden = true;
    open.style.transform = ""; open.classList.remove("on"); stage.classList.remove("zoomed"); open = null; active = null; syncHtml();
  }
  cats.forEach(c => c.addEventListener("click", () => { if (!open) show(c); }));
  // "?" opens the page about the board; Back closes it
  function openInfo() { if (stage.classList.contains("info")) return; setMenu(false); if (phone.matches) window.scrollTo(0, 0); stage.classList.add("info"); info.hidden = false; close.hidden = false; syncHtml(); }   // on a phone the help page scrolls
  function closeInfo() { stage.classList.remove("info");  info.hidden = true; if (!open) close.hidden = true; syncHtml(); }   // from a category page, Back returns to that category
  helpBtn.addEventListener("click", openInfo);
  if (mono && window.pmOrnament) { const t = info.querySelector(".bm-title"); if (t) { pmOrnament.attach(t, "above"); pmOrnament.pin(t, true); } }   // the ornament over the title of the "?" page stays
  // clicking anywhere that is not a button does what Back does
  let openedAt = 0; const stamp = () => { openedAt = performance.now(); };
  cats.forEach(c => c.addEventListener("click", stamp, true)); helpBtn.addEventListener("click", stamp, true);
  stage.addEventListener("click", e => {
    const inInfo = stage.classList.contains("info"); if (!open && !inInfo) return;
    if (performance.now() - openedAt < 80) return;
    if (e.target.closest(".bord-opts button, .bord-notes button, .bord-help, .bord-share, .bord-share-menu, .bord-close")) return;
    if (inInfo) closeInfo(); else hide();
  });
  close.addEventListener("click", () => { if (stage.classList.contains("info")) closeInfo(); else hide(); });
  addEventListener("keydown", e => { if (e.key === "Escape") { if (stage.classList.contains("info")) closeInfo(); else hide(); setMenu(false); } });
  // the main page is laid out about the middle: each label is centred on its own x (data-cx), whatever its width
  // phone main board: both blocks of categories are laid out from the screen's own height, so the space under the top bar equals the space above the bottom buttons,
  // the rows are evenly spaced, and the middle word is centred. TBD: all four numbers.
  const NAV_BOTTOM = 62, BTN_ZONE = 70, EDGE_GAP = 30, WORD_HALF = mono ? 48 : 92;
  let gcy = 470;
  const rowY = my => {
    const H = Math.max(innerHeight / U(), 720), top = my < 470, row = Math.round(((top ? my : my - 570) - 54) / 59);
    const y0 = NAV_BOTTOM + EDGE_GAP, yEnd = H - BTN_ZONE - EDGE_GAP - 20, p = Math.max(30, Math.min(66, (H / 2 - WORD_HALF - y0 - 36) / 4));
    gcy = H / 2; stage.style.setProperty("--gcy", gcy.toFixed(1)); stage.style.setProperty("--gdy", (gcy - 450 - (mono ? 0 : 25)).toFixed(1));
    return top ? y0 + row * p : yEnd - (4 - row) * p;
  };
  const centreCats = () => { const u = U(); cats.forEach(c => { const cx = parseFloat(c.dataset.cx); if (!isNaN(cx)) c.style.setProperty("--x", (cx - c.offsetWidth / u / 2).toFixed(1)); const m = (c.dataset.m || "").split(",").map(parseFloat); if (m.length === 2 && !isNaN(m[0])) { const w = c.offsetWidth / u, W = stage.clientWidth / u, mx = Math.max(12 + w / 2, Math.min(W - 12 - w / 2, m[0])); c.style.setProperty("--mx", (mx - w / 2).toFixed(1)); c.style.setProperty("--my", rowY(m[1])); } }); };   // phone layout: data-m is "centre x, top" on the 393-wide frame
  centreCats(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(centreCats); addEventListener("resize", centreCats); if (window.ResizeObserver) new ResizeObserver(centreCats).observe(stage);   // the other side starts hidden (zero width): lay the labels out again whenever the page is flipped to it
  refresh(); renderPrint();
  reg[mono ? "mono" : "poly"] = { reload: () => { load(); refresh(); if (open) paintOptions(); renderPrint(); }, open: () => open, info: () => stage.classList.contains("info"), hide, openInfo, closeInfo, showBy: k => { const c = cats.find(x => x.dataset.cat === k); if (c) show(c); } };
  syncHtml();
  }
})();
