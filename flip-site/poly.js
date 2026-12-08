/* Interactions built from the Figma frames: the polygamy smorgasbord. */
(() => {
  /* Smorgasbord (polygamy): click a category, click options, then click how you feel about each one. Answers are kept in this browser. */
  const stage = document.getElementById("p-bord");
  if (!stage) return;
  const ZOOM = 2.2;                                  // TBD: how far the category zooms
  const KEY = "pm-bord-answers";
  const NOTES = ["Yes", "Maybe", "Maybe In The Future", "Let's Talk", "Definitely No"];   // the suggested notations from the smorgasbord image

  // Categories and the options inside them. Options come from the three smorgasbord images; where they overlapped, each is listed once.
  const OPTS = {
    "face": ["Daily", "Weekly", "Monthly", "Annually", "Inconsistently"],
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
    "oppression": ["Race", "Ability", "Gender", "Class", "Skills", "Influence", "Citizenship", "Financial", "Sexual orientation"]
  };

  const TITLES = {};
  stage.querySelectorAll(".cat").forEach(c => { TITLES[c.dataset.cat] = TITLES[c.dataset.cat] || c.textContent; });

  // answers[cat][option] = notation
  let answers = {};
  try { answers = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(answers)); } catch (e) {} renderPrint(); };
  const cats = [...stage.querySelectorAll(".cat")];
  const count = k => Object.keys(answers[k] || {}).length;
  const refresh = () => cats.forEach(c => c.classList.toggle("filled", count(c.dataset.cat) > 0));

  const lines = () => Object.keys(OPTS).filter(k => count(k)).map(k => ({ title: TITLES[k], items: Object.entries(answers[k]) }));
  const asText = () => lines().map(g => g.title + "\n" + g.items.map(([o, n]) => "  " + o + ": " + n).join("\n")).join("\n\n");

  // Print version (shown only when printing)
  const printBox = document.createElement("div"); printBox.id = "bord-print"; document.body.appendChild(printBox);
  function renderPrint() {
    printBox.replaceChildren();
    lines().forEach(g => {
      const h = document.createElement("h2"); h.textContent = g.title; printBox.appendChild(h);
      g.items.forEach(([o, n]) => { const p = document.createElement("p"); p.textContent = o + ": " + n; printBox.appendChild(p); });
    });
  }

  // Save, print, share
  const tools = stage.querySelector(".bord-tools");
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
  async function savePDF() {
    const cv = await drawPage(), PH = 1754, pages = Math.ceil(cv.height / PH), enc = new TextEncoder(), parts = [], offs = [];
    let len = 0; const push = d => { const u = typeof d === "string" ? enc.encode(d) : d; parts.push(u); len += u.length; };
    const obj = (n, body) => { offs[n] = len; push(`${n} 0 obj\n`); push(body); push("\nendobj\n"); };
    push("%PDF-1.4\n");
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, `<< /Type /Pages /Count ${pages} /Kids [${Array.from({ length: pages }, (_, i) => `${3 + i * 3} 0 R`).join(" ")}] >>`);
    for (let i = 0; i < pages; i++) {
      const sl = document.createElement("canvas"); sl.width = cv.width; sl.height = PH;
      const sc = sl.getContext("2d"); sc.fillStyle = "#fff"; sc.fillRect(0, 0, sl.width, PH); sc.drawImage(cv, 0, -i * PH);
      const jpg = new Uint8Array(await (await toBlob(sl, "image/jpeg", .92)).arrayBuffer());
      const n = 3 + i * 3, content = "q 595 0 0 842 0 0 cm /Im0 Do Q";
      obj(n, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ${n + 2} 0 R >> >> /Contents ${n + 1} 0 R >>`);
      obj(n + 1, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
      offs[n + 2] = len; push(`${n + 2} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${sl.width} /Height ${PH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`); push(jpg); push("\nendstream\nendobj\n");
    }
    const total = 3 + pages * 3, xref = len;
    push(`xref\n0 ${total}\n0000000000 65535 f \n` + offs.slice(1, total).map(o => String(o).padStart(10, "0") + " 00000 n \n").join(""));
    push(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    download(new Blob(parts, { type: "application/pdf" }), "smorgasbord.pdf");
  }
  tools.querySelector(".do-pdf").addEventListener("click", () => { savePDF(); });
  tools.querySelector(".do-png").addEventListener("click", async () => download(await toBlob(await drawPage(), "image/png"), "smorgasbord.png"));
  tools.querySelector(".do-jpg").addEventListener("click", async () => download(await toBlob(await drawPage(), "image/jpeg", .92), "smorgasbord.jpg"));
  tools.querySelector(".do-print").addEventListener("click", () => window.print());
  tools.querySelector(".do-share").addEventListener("click", async () => {
    try {
      if (navigator.share) await navigator.share({ text: asText() });
      else if (navigator.clipboard) await navigator.clipboard.writeText(asText());
    } catch (e) {}
  });

  const opts = stage.querySelector(".bord-opts"), notes = stage.querySelector(".bord-notes"), close = stage.querySelector(".bord-close");
  let open = null, active = null;

  function paintOptions() {
    const k = open.dataset.cat;
    [...opts.children].forEach(b => {
      const o = b.dataset.opt, n = (answers[k] || {})[o];
      b.classList.toggle("filled", !!n); b.classList.toggle("on", active === o);
      b.querySelector(".note").textContent = n || "";
    });
    [...notes.children].forEach(b => b.classList.toggle("on", !!active && (answers[k] || {})[active] === b.dataset.note));
    notes.style.visibility = active ? "visible" : "hidden";
  }

  function show(cat) {
    const r = cat.getBoundingClientRect(), s = stage.getBoundingClientRect();
    const tx = s.left + s.width / 2 - (r.left + r.width / 2), ty = s.top + 150 * (s.width / 1512) - (r.top + r.height / 2);
    open = cat; active = null; stage.classList.add("zoomed"); document.documentElement.classList.add("bord-zoomed"); cat.classList.add("on");
    cat.style.transform = `translate(${tx}px, ${ty}px) scale(${ZOOM})`;
    opts.replaceChildren();
    OPTS[cat.dataset.cat].forEach(text => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "t"; b.dataset.opt = text;
      b.append(text); const note = document.createElement("span"); note.className = "note"; b.appendChild(note);
      b.addEventListener("click", () => { active = active === text ? null : text; paintOptions(); });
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
      notes.appendChild(b);
    });
    paintOptions(); opts.hidden = false; notes.hidden = false; close.hidden = false;
  }
  function hide() {
    if (!open) return;
    opts.hidden = true; notes.hidden = true; close.hidden = true;
    open.style.transform = ""; open.classList.remove("on"); stage.classList.remove("zoomed"); document.documentElement.classList.remove("bord-zoomed"); open = null; active = null;
  }
  cats.forEach(c => c.addEventListener("click", () => { if (!open) show(c); }));
  close.addEventListener("click", hide);
  addEventListener("keydown", e => { if (e.key === "Escape") hide(); });
  refresh(); renderPrint();
})();
