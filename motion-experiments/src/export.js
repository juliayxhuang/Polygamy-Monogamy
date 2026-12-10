/* ---------- export: SVG still, PNG still, one seamless loop as video ---------- */
// Seconds in one full cycle of each looping study (interactive studies have none, so no video button).
const LOOPS = { e1: 6.4, e3: 8.4, e4: 7, e5: 10, e6: 10, e7: 6, e8: 8, e9: 8, e10: 8, e11: 10, e12: 10, e13: 8, e14: 8, e15: 8 };
const XLINK = "http://www.w3.org/1999/xlink";
const globalDefs = ambDef.parentNode;
const wantsTransparent = () => document.getElementById("tr").checked;
let downloadsApi = null;
try { if (window.claude && claude.use) claude.use("downloads").then(d => { downloadsApi = d; }).catch(() => {}); } catch (e) {}

async function saveFile(name, blob) {
  if (downloadsApi) { await downloadsApi.save({ filename: name, data: blob }); return; }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const fileBase = ex => `polygamy-monogamy_${ex.card.querySelector(".num").textContent}-` +
  ex.card.querySelector("h2").textContent.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// A self-contained copy of the live stage: shared shapes copied in, plus the stage colour as a rectangle.
function stageSVG(ex, transparent) {
  const c = ex.stage.querySelector("svg").cloneNode(true);
  c.setAttribute("xmlns", NS); c.setAttribute("xmlns:xlink", XLINK);
  c.setAttribute("width", "1600"); c.setAttribute("height", "1000");
  c.querySelectorAll("use").forEach(u => { const h = u.getAttribute("href"); if (h) u.setAttributeNS(XLINK, "xlink:href", h); });
  const first = c.firstChild;
  c.insertBefore(globalDefs.cloneNode(true), first);
  if (!transparent) {
    const r = document.createElementNS(NS, "rect");
    r.setAttribute("width", "1600"); r.setAttribute("height", "1000");
    r.setAttribute("fill", getComputedStyle(ex.stage).backgroundColor);
    c.insertBefore(r, first);
  }
  return new XMLSerializer().serializeToString(c);
}
const loadSVGImage = str => new Promise((res, rej) => {
  const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("Could not draw this frame."));
  i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(str);
});
const toBlob = (cv, type) => new Promise(r => cv.toBlob(r, type));
async function drawStage(ex, ctx, W, H, transparent) {
  const cvs = ex.stage.querySelector("canvas");
  if (cvs) { ctx.drawImage(cvs, 0, 0, W, H); return; }
  ctx.drawImage(await loadSVGImage(stageSVG(ex, transparent)), 0, 0, W, H);
}

async function recordLoop(ex, setStatus) {
  if (!window.MediaRecorder) throw new Error("This browser can't record video.");
  const mime = ["video/mp4;codecs=avc1.42E01E", "video/mp4", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find(m => MediaRecorder.isTypeSupported(m));
  if (!mime) throw new Error("This browser can't record video.");
  const W = 1280, H = 800, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");
  const rec = new MediaRecorder(cv.captureStream(30), { mimeType: mime, videoBitsPerSecond: 8e6 });
  const chunks = []; rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  const stopped = new Promise(r => { rec.onstop = r; });
  const wasPaused = ex.paused; maxDt = .25;
  ex.paused = false; ex.vis = true; ex.t = 0; ex.frame(0, 0);
  await drawStage(ex, ctx, W, H, false);
  rec.start();
  let busy = false;
  await new Promise(done => {
    const tick = async () => {
      ex.vis = true;
      if (ex.t >= ex.loop) return done();
      setStatus(`Recording ${Math.round(ex.t / ex.loop * 100)}%`);
      if (!busy) { busy = true; try { await drawStage(ex, ctx, W, H, false); } catch (e) {} busy = false; }
      requestAnimationFrame(tick);
    };
    tick();
  });
  rec.stop(); await stopped;
  ex.paused = wasPaused; maxDt = .05;
  return { blob: new Blob(chunks, { type: mime.split(";")[0] }), ext: mime.startsWith("video/mp4") ? "mp4" : "webm" };
}

function attachTools(ex) {
  const bar = document.createElement("div"); bar.className = "tools";
  const status = document.createElement("span"); status.className = "status"; status.setAttribute("role", "status");
  const isCanvas = !!ex.stage.querySelector("canvas");
  const chips = [];
  const add = (label, title, job) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = label; b.title = title;
    b.addEventListener("click", async () => {
      chips.forEach(c => { c.disabled = true; });
      status.textContent = "Working…";
      try { const msg = await job(t => { status.textContent = t; }); status.textContent = msg || "Saved"; }
      catch (e) { status.textContent = e && e.code === "declined" ? "Cancelled" : (e && e.message) || "Couldn't save that"; }
      chips.forEach(c => { c.disabled = false; });
    });
    bar.appendChild(b); chips.push(b);
  };
  if (!isCanvas) add("SVG", "Vector still of this exact frame", async () => {
    await saveFile(fileBase(ex) + ".svg", new Blob([stageSVG(ex, wantsTransparent())], { type: "image/svg+xml" }));
  });
  add("PNG", isCanvas ? "Still of this frame" : "Still of this frame, 3200 × 2000", async () => {
    const cv = document.createElement("canvas");
    const src = ex.stage.querySelector("canvas");
    cv.width = src ? src.width : 3200; cv.height = src ? src.height : 2000;
    await drawStage(ex, cv.getContext("2d"), cv.width, cv.height, wantsTransparent());
    await saveFile(fileBase(ex) + ".png", await toBlob(cv, "image/png"));
  });
  if (ex.loop) add(`Loop · ${ex.loop}s`, "One full cycle as video, recorded in real time. Needs the study on screen.", async setStatus => {
    const { blob, ext } = await recordLoop(ex, setStatus);
    await saveFile(fileBase(ex) + "." + ext, blob);
  });
  bar.appendChild(status);
  ex.card.querySelector(".meta").appendChild(bar);
}

