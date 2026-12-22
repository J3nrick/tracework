/* Tracework editor: canvas, panel, takes, hand-off. */
{
const H = Tracework, ST = TraceworkStarters, $ = i => document.getElementById(i), esc = H.esc, KEY = "tracework:v1";
const X = TraceworkIcons, ic = X.ui, part = X.part;
const LABEL = { brand: "Name", title: "Heading", body: "Text", text: "Statement", by: "Who said it", small: "Small print", a: "Main button", b: "Second button" };
const FIELDS = { nav: ["brand", "a"], hero: ["title", "body", "a", "b"], offer: ["title"], feature: ["title", "body", "a"], gallery: ["title"], prices: ["title"], quote: ["text", "by"], steps: ["title"], facts: [], faq: ["title"], contact: ["title", "body", "a"], cta: ["title", "a"], footer: ["brand", "small"] };
const HASPIC = s => H.sectionHTML(S.d, s, { edit: true }).includes("data-p=");
const picKeys = s => [...H.sectionHTML(S.d, s, { edit: true }).matchAll(/data-p="([^"]+)"/g)].map(m => m[1]);
const SAMPLE = new Set(Object.values(ST).flatMap(x => x.d.sections.flatMap(s => [...Object.values(s.t), ...(s.items || []).flatMap(i => [i.h, i.p])])).filter(t => t && t.length > 24));
const VIEWS = { desk: ["Desktop", [1280]], tab: ["Tablet", [768]], phone: ["Phone", [390]], all: ["Desktop and phone together", [1280, 390]] };

/* ---------- state ---------- */
let S = { d: H.clean(ST.restaurant.d), imgs: {}, lock: {}, view: "desk", base: null, stack: "html" }, fresh = true;
let sel = "", tab = "page", adding = false, sub = "ideas", ideaAt = 0, mode = "looks", group = "All", trying = false, past = [], next = [], lastKey = "", lastAt = 0, picKey = "", sample = null, dl = null, hot = "prompt", what = "all", seed = 1 + Date.now() % 99991;
try { const j = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem("hulma:v1")); if (j?.d?.sections) { S = { ...S, ...j, d: H.clean(j.d), imgs: cleanImgs(j.imgs), lock: j.lock || {} }; if (!VIEWS[S.view]) S.view = "desk"; fresh = false; } } catch {}
function cleanImgs(o) { return Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => /^[a-z0-9.]+$/i.test(k) && /^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(v))); }
let saveT, warned; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { try { localStorage.setItem(KEY, JSON.stringify({ ...S, imgs: {} })); } catch {} if (!warned && Object.keys(S.imgs).length) { warned = 1; toast("Your photos are too big to remember in this browser. Use Pages, Save this design."); } } }, 250); };
function change(fn, key = "", o = {}) {
  const now = Date.now(); if (!key || key !== lastKey || now - lastAt > 1500) { past.push(JSON.stringify(S.d)); if (past.length > 120) past.shift(); }
  lastKey = key; lastAt = now; next = []; const r = fn(S.d); if (r) S.d = r; save(); draw(o.panel !== false);
}
const travel = (from, to) => { if (!from.length) return; to.push(JSON.stringify(S.d)); S.d = JSON.parse(from.pop()); lastKey = ""; save(); draw(true); };
const cur = () => S.d.sections.find(s => s.id === sel), at = () => S.d.sections.findIndex(s => s.id === sel);
const put = (s, path, v) => { const p = path.split("."); let o = s; while (p.length > 1) o = o[p.shift()]; if (v) o[p[0]] = v; else delete o[p[0]]; };
let toT; function toast(m) { $("toast").textContent = m; $("toast").hidden = false; clearTimeout(toT); toT = setTimeout(() => $("toast").hidden = true, 3200); }

/* ---------- drawing real pages in shadow roots ---------- */
const BIG = p => `photos/${p}.jpg`, SMALL = p => `photos/small/${p}.jpg`;
const fonts = new Set(); function font(...ks) { const n = ks.filter(k => !fonts.has(k)); if (!n.length) return; n.forEach(k => fonts.add(k)); const l = document.createElement("link"); l.rel = "stylesheet"; l.href = H.fontURL(n); document.head.append(l); return new Promise(r => { l.onload = l.onerror = r; setTimeout(r, 4000); }); }
const EDITCSS = `[data-s]{position:relative}.ed [data-s]:hover:not(.sel){outline:2px solid #0b76b373;outline-offset:-2px}.sel{outline:3px solid #0b76b3;outline-offset:-3px}.sel::after{content:attr(data-n);position:absolute;left:0;top:0;background:#0b76b3;color:#fff;font:600 15px/1 "Instrument Sans",sans-serif;padding:8px 12px;border-radius:0 0 10px 0;z-index:3;letter-spacing:0;text-transform:none}.ed [data-e]{cursor:text}.ed .sel [data-e]:hover{outline:2px dashed currentColor;outline-offset:4px}[contenteditable]{outline:3px solid #0b76b3!important;outline-offset:4px;cursor:text;min-width:1ch}.ed .drop{outline:6px solid #0b76b3;outline-offset:-6px}`;
function paint(host, d, o = {}) {
  const r = host.shadowRoot || host.attachShadow({ mode: "open" }); font(d.type);
  r.innerHTML = `<style>:host{display:block}.cq{container-type:inline-size;width:100%}${H.canvasCSS(o.only ? { ...d, sections: [o.only] } : d)}${o.edit ? EDITCSS : ""}</style><div class="cq"><div class="pg${o.edit && !trying ? " ed" : ""}">${o.only ? H.sectionHTML(d, o.only, { imgs: S.imgs, edit: true, photo: SMALL }) : H.bodyHTML(d, { imgs: S.imgs, edit: o.edit, photo: o.small ? SMALL : BIG })}</div></div>`;
  return r;
}
function mini(btn, d, only, w = 1280) { const m = btn.querySelector(".mini"), sc = document.createElement("div"); sc.className = "sc"; sc.inert = true; sc.style.width = w + "px"; m.replaceChildren(sc); paint(sc, d, { only, small: true }); const f = () => m.clientWidth && (sc.style.transform = `scale(${m.clientWidth / w})`); f(); miniRO.observe(m); m._f = f; }
const miniRO = new ResizeObserver(es => es.forEach(e => e.target._f?.()));

let frames = [];
function layFrames() {
  const box = $("scroll"), ws = VIEWS[S.view][1]; box.replaceChildren();
  frames = ws.map(w => { const f = document.createElement("div"); f.className = "frame" + (w < 500 ? " phone" : ""); f.innerHTML = `<div class="cap">${w === 390 ? "Phone" : w === 768 ? "Tablet" : "Desktop"}, ${w} px</div><div class="clip"><div class="sc" style="width:${w}px"></div></div>`; box.append(f); const h = f.querySelector(".sc"); wire(h, w); frRO.observe(h); return { w, f, h, clip: f.querySelector(".clip") }; });
  fit(); drawFrames();
}
function fit() { const W = $("scroll").clientWidth - (innerWidth < 1000 ? 28 : 56), tot = frames.reduce((a, f) => a + f.w, 0), k = Math.min(1, (W - 28 * (frames.length - 1)) / tot);
  frames.forEach(f => { const z = f.w < 500 && frames.length > 1 ? Math.max(k, .42) : frames.length > 1 ? Math.min(k, (W - 28 - 390 * Math.max(k, .42)) / 1280) : k; f.h.style.transform = `scale(${z})`; f.clip.style.width = f.w * z + "px"; f.clip.style.height = f.h.offsetHeight * z + "px"; }); }
const frRO = new ResizeObserver(() => fit()), stRO = new ResizeObserver(() => fit()); stRO.observe($("scroll"));
function drawFrames() { frames.forEach(f => paint(f.h, S.d, { edit: true })); mark(); fit(); }
function mark() { frames.forEach(f => f.h.shadowRoot.querySelectorAll("[data-s]").forEach(e => { e.classList.toggle("sel", !trying && e.dataset.s === sel); e.dataset.n = H.KINDS[S.d.sections.find(x => x.id === e.dataset.s)?.type]?.name || ""; })); }

function wire(h) {
  const r = h.attachShadow({ mode: "open" });
  r.addEventListener("click", e => {
    const t = e.target; if (t.isContentEditable) { e.preventDefault(); return; }
    if (trying) { const a = t.closest("a"); if (!a) return; e.preventDefault();
      if (a.dataset.open) r.getElementById(a.dataset.open)?.showModal();
      else { const u = a.getAttribute("href"); if (u.length > 1 && u[0] === "#") scrollTo2(h, r.getElementById(u.slice(1))); else toast(u === "#" ? "Nothing happens here yet." : "Opens " + u); } return; }
    e.preventDefault(); const s = t.closest("[data-s]"); if (!s) return; const was = s.dataset.s === sel, tx = t.closest("[data-e]"); picKey = t.closest("[data-p]")?.dataset.p || "";
    if (was && tx) return edit(tx, s.dataset.s); if (was && picKey) return openPhotos(picKey); if (!was) { sel = s.dataset.s; tab = "page"; adding = false; ideaAt = 0; mark(); bar(); panel(); }
  });
  r.addEventListener("dblclick", e => { if (trying || e.target.isContentEditable) return; const s = e.target.closest("[data-s]"), tx = e.target.closest("[data-e]"), p = e.target.closest("[data-p]"); if (tx) edit(tx, s.dataset.s); else if (p) openPhotos(p.dataset.p); });
  r.addEventListener("dragover", e => { const p = e.target.closest?.("[data-p]"); e.preventDefault(); r.querySelectorAll(".drop").forEach(x => x.classList.remove("drop")); p?.classList.add("drop"); });
  r.addEventListener("drop", e => { e.preventDefault(); const p = e.target.closest?.("[data-p]"), f = e.dataTransfer.files[0]; r.querySelectorAll(".drop").forEach(x => x.classList.remove("drop")); if (p && f) usePic(p.dataset.p, f); });
}
function scrollTo2(h, el) { if (!el) return; const box = $("scroll"), y = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop; box.scrollTo({ top: y, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); }
function edit(el, id) {
  const old = el.textContent; el.contentEditable = "plaintext-only"; if (el.contentEditable !== "plaintext-only") el.contentEditable = "true"; el.focus();
  const g = document.createRange(); g.selectNodeContents(el); const sl = getSelection(); try { sl.removeAllRanges(); sl.addRange(g); } catch {}
  let done = false; el.addEventListener("blur", () => { if (!done) { done = true; const v = el.textContent.replace(/\s+/g, " ").trim(); el.removeAttribute("contenteditable"); if (v !== old && !(v === "" && /^items|brand/.test(el.dataset.e))) change(d => { put(d.sections.find(x => x.id === id), el.dataset.e, v); }); else el.textContent = old; } }, { once: true });
  el.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); el.blur(); } if (e.key === "Escape") { el.textContent = old; el.blur(); } });
  el.addEventListener("keyup", e => { if (e.key === " ") e.preventDefault(); });
}

/* ---------- floating bar ---------- */
function bar() {
  const s = cur(), b = $("bar"); if (trying) { b.innerHTML = `<span class="hint">You're using the page like a visitor</span><button class="main" data-b="stop">${ic("edit")}Back to editing</button>`; return; }
  if (!s) { b.innerHTML = `<span class="hint q">Click any part of the page to change it</span><button data-b="add">${ic("plus")}Add a section</button>`; return; }
  const K = H.KINDS[s.type], vs = Object.keys(K.v), i = vs.indexOf(s.v), n = at(), B = (k, i, tip, off) => `<button class="ic" data-b="${k}" aria-label="${tip}" data-tip="${tip}" ${off ? "disabled" : ""}>${ic(i)}</button>`;
  b.innerHTML = `${vs.length > 1 ? B("pv", "l", "Previous layout") + `<span class="v">${K.v[s.v][0]}<small>Layout ${i + 1} of ${vs.length}</small></span>` + B("nv", "r", "Next layout") + `<i class="bar1"></i>` : ""}${Object.keys(H.TONES).map(t => `<button class="tb" data-tone="${t}" aria-pressed="${s.tone === t}" aria-label="${H.TONES[t]} background" data-tip="${H.TONES[t]} background"><span class="tone" style="background:${H.toneVars(S.d.color, t)["--b"]}"></span></button>`).join("")}<i class="bar1"></i>${HASPIC(s) ? B("pic", "pic", "Choose a photo or upload yours") + B("art", "shuffle", "Try the next photo") : ""}${B("up", "up", "Move up", n < 1)}${B("down", "down", "Move down", n === S.d.sections.length - 1)}${B("copy", "copy", "Duplicate")}${B("del", "del", "Delete")}<i class="bar1"></i>${B("add", "plus", "Add a section below")}`;
}
const step = n => change(d => { const s = d.sections[at()], vs = Object.keys(H.KINDS[s.type].v); s.v = vs[(vs.indexOf(s.v) + n + vs.length) % vs.length]; }, "v" + sel);
const move = (i, j) => { if (j < 0 || j >= S.d.sections.length || i === j) return; change(d => { d.sections.splice(j, 0, d.sections.splice(i, 1)[0]); }); reveal(); };
const del = () => { const i = at(); if (i < 0) return; const nm = H.KINDS[cur().type].name; sel = S.d.sections[i + 1]?.id || S.d.sections[i - 1]?.id || ""; change(d => { d.sections.splice(i, 1); }); toast(nm + " deleted. Undo brings it back."); };
const dup = () => change(d => { const i = at(), n = structuredClone(d.sections[i]); n.id = H.uid(); n.items?.forEach(x => { x.id = H.uid(); }); d.sections.splice(i + 1, 0, n); sel = n.id; });
const reveal = () => { const f = frames[0]; if (f) scrollTo2(f.h, f.h.shadowRoot.querySelector(`[data-s="${sel}"]`)); };
$("bar").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const k = b.dataset.b; if (b.dataset.tone) return change(() => { cur().tone = b.dataset.tone; });
  ({ pv: () => step(-1), nv: () => step(1), up: () => move(at(), at() - 1), down: () => move(at(), at() + 1), copy: dup, del, stop: tryIt, add: () => openAdd(), pic: () => { const ks = picKeys(cur()); openPhotos(ks.includes(picKey) ? picKey : ks.find(k => !S.imgs[k]) || ks[0]); }, art: () => { const ks = picKeys(cur()), k = ks.includes(picKey) ? picKey : ks[0], a = H.pool(S.d.topic); setPhoto(k, a[(a.indexOf(H.photosFor(S.d)[k]) + 1) % a.length], "art" + k); } })[k]?.(); });

/* ---------- photos ---------- */
let phKey = "", phTopic = "";
function setPhoto(k, id, key) { delete S.imgs[k]; const [sid, rest] = k.split("."); change(d => { const s = d.sections.find(x => x.id === sid); if (!rest) s.ph = id; else if (rest === "2") s.ph2 = id; else s.items.find(x => x.id === rest).ph = id; }, key); }
function openPhotos(k) { phKey = k; phTopic = S.d.topic; if (!$("ph").open) $("ph").showModal(); drawPhotos(); }
function drawPhotos() {
  const now = H.photosFor(S.d)[phKey];
  $("pht").innerHTML = Object.entries(H.TOPICS).map(([k, n]) => `<button class="lock" data-topic="${k}" aria-pressed="${k === phTopic}">${n}</button>`).join("");
  $("phg").innerHTML = H.pool(phTopic).map(p => `<button data-photo="${p}" aria-pressed="${!S.imgs[phKey] && p === now}" aria-label="${esc(H.PHOTOS[p][0])}" title="${esc(H.PHOTOS[p][0])}"><img src="${SMALL(p)}" alt="" loading="lazy" width="${H.PHOTOS[p][2]}" height="${H.PHOTOS[p][3]}"></button>`).join("");
  $("phall").innerHTML = `${ic("stack")}<span>Use ${H.TOPICS[phTopic].toLowerCase()} photos on the whole page</span>`;
}
$("pht").onclick = e => { const b = e.target.closest("[data-topic]"); if (b) { phTopic = b.dataset.topic; drawPhotos(); $("ph").scrollTop = 0; } };
/* the second half of a double-click on the page lands on the open picker: ignore it */
$("ph").addEventListener("click", e => { if (e.detail > 1) e.stopPropagation(); }, true);
$("phg").onclick = e => { const b = e.target.closest("[data-photo]"); if (b) { $("ph").close(); setPhoto(phKey, b.dataset.photo); } };
$("phall").onclick = () => { $("ph").close(); const own = Object.keys(S.imgs).length; change(d => { d.topic = phTopic; d.sections.forEach(s => { delete s.ph; delete s.ph2; s.items?.forEach(i => { delete i.ph; }); }); }); toast(own ? "New photos everywhere except the ones you uploaded." : "New photos on the whole page."); };
$("phup").onclick = () => { $("ph").close(); choosePic(phKey); };
/* the finished page carries its photos inside the file, so it works anywhere */
async function fullPage() {
  let h = H.page(S.d, S.imgs), miss = 0; const ids = [...new Set([...h.matchAll(/src="photos\/([a-z]+)\.jpg"/g)].map(m => m[1]))];
  await Promise.all(ids.map(async p => { try { const b = await (await fetch(BIG(p))).blob(); if (!/^image/.test(b.type)) throw 0; const u = await new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); }); h = h.replaceAll(`src="photos/${p}.jpg"`, `src="${u}"`); } catch { miss++; } }));
  if (miss) toast("Keep the page next to Tracework's photos folder so its pictures show."); return h;
}
const LIVE = "", photoBase = () => LIVE || (location.protocol === "https:" && !/claude|anthropic/.test(location.hostname) ? new URL("photos/", location.href).href : "");
let picFor = ""; const choosePic = k => { picFor = k; $("pic").value = ""; $("pic").click(); };
async function shrink(f, m) { const b = await createImageBitmap(f), k = Math.min(1, m / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = b.width * k; c.height = b.height * k; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height); return c; }
async function usePic(k, f) { try { S.imgs[k] = (await shrink(f, 1400)).toDataURL("image/jpeg", .8); save(); draw(true); } catch { toast("That file isn't a picture this browser can open. Try a JPEG or PNG."); } }
async function photoColours(f) {
  let c; try { c = await shrink(f, 90); } catch { return toast("That file isn't a picture this browser can open. Try a JPEG or PNG."); }
  const p = c.getContext("2d").getImageData(0, 0, c.width, c.height).data, bins = {};
  for (let i = 0; i < p.length; i += 4) { const k = (p[i] >> 5) + "," + (p[i + 1] >> 5) + "," + (p[i + 2] >> 5), b = bins[k] ||= [0, 0, 0, 0]; b[0]++; b[1] += p[i]; b[2] += p[i + 1]; b[3] += p[i + 2]; }
  const all = Object.values(bins).map(b => ({ n: b[0], c: H.hex([b[1] / b[0], b[2] / b[0], b[3] / b[0]]) })).map(x => ({ ...x, h: H.hsl(x.c) })), top = f => all.reduce((a, b) => f(b) > f(a) ? b : a).c;
  const dark = top(x => Math.sqrt(x.n) * (1 - x.h[2]) ** 4), light = top(x => Math.sqrt(x.n) * x.h[2] ** 4), pop = top(x => x.n ** .3 * x.h[1] * (1 - Math.abs(2 * x.h[2] - 1)) ** 1.2);
  let ink = dark; while (H.lum(ink) > .03) ink = H.mix(ink, "#000000", .2); let bg = light; while (H.lum(bg) < .8) bg = H.mix(bg, "#ffffff", .2);
  change(d => { d.color = { bg, soft: H.mix(bg, light === pop ? dark : H.mix(pop, light, .5), .28), ink, pop }; }); toast("Colours taken from your photo.");
}
$("pic").onchange = e => { const f = e.target.files[0]; if (f) picFor === "palette" ? photoColours(f) : usePic(picFor, f); };

/* ---------- side panel ---------- */
const lockBtn = (k, n) => `<button class="lock sp" data-lock="${k}" aria-pressed="${!!S.lock[k]}" data-tip="${S.lock[k] ? "New takes leave the " + n + " alone" : "Hold the " + n + " still in new takes"}">${ic(S.lock[k] ? "lock" : "unlock")}${S.lock[k] ? "Kept" : "Keep"}</button>`;
const swatch = (p, k) => `<span class="sw" style="background:linear-gradient(90deg,${p.bg} 72%,${p.soft} 0);color:${p.ink};font-family:'${H.TYPES[k][0]}'">Aa<i style="background:${p.pop}"></i></span>`;
const openAdd = () => { adding = true; tab = "page"; $("panel").scrollTop = 0; panel(); $("panel").querySelector("[data-add]")?.focus(); };
const opts = (o, v) => Object.entries(o).map(([k, n]) => `<option value="${esc(k)}"${k === v ? " selected" : ""}>${esc(n)}</option>`).join("");
const where = () => { const ids = H.slugs(S.d); return Object.fromEntries(S.d.sections.map(s => [s.id, H.KINDS[s.type].name + (/-\d/.test(ids[s.id]) ? " " + ids[s.id].split("-")[1] : "")])); };
const seg = (k, o) => `<div class="seg" style="margin-top:10px" role="group">${Object.entries(o).map(([v, n]) => `<button data-set="${k}" data-v="${v}" aria-pressed="${S.d[k] === v}">${n[0]}</button>`).join("")}</div>`;
let issues = null;
function panel() {
  const P = $("panel"), y = P.scrollTop, d = S.d, s = cur(); issues = H.review(d, { sample: d.sections.flatMap(s => [...Object.values(s.t), ...(s.items || []).flatMap(i => [i.h, i.p])]).filter(t => SAMPLE.has(t)).length });
  $("tabs").innerHTML = [["page", "Page"], ["style", "Style"], ["review", "Review" + (issues.bad.length ? " " + issues.bad.length : "")]].map(([k, n]) => `<button role="tab" data-tab="${k}" aria-selected="${tab === k}">${n}</button>`).join("");
  if (tab === "page") {
    P.innerHTML = adding ? `<section><div class="row"><h3>Add a section${s ? " after " + H.KINDS[s.type].name.toLowerCase() : ""}</h3><button class="ic sp" id="addx" aria-label="Close">${ic("x")}</button></div><div class="addg">${Object.entries(H.KINDS).map(([k, v]) => `<button data-add="${k}">${part(k)}${v.name}</button>`).join("")}</div></section>`
      : `<section><ul id="list">${d.sections.map((x, i) => `<li class="sec" data-i="${i}" aria-current="${x.id === sel}"><button class="nm" data-sel="${x.id}">${part(x.type)}<span>${H.KINDS[x.type].name}<small>${esc(x.t.title || x.t.text || x.t.brand || (x.items?.[0]?.h ?? ""))}</small></span></button><span class="grip" title="Drag to reorder">${ic("grip")}</span></li>`).join("")}</ul><button class="line" id="addo" style="width:100%;margin-top:10px">${ic("plus")}Add a section</button></section>` + (s ? inspector(s) : "");
    if (s) { P.querySelectorAll("[data-var]").forEach(b => mini(b, d, { ...s, v: b.dataset.var })); P.querySelectorAll("[data-idea]").forEach(b => mini(b, d, { ...s, ...H.IDEAS[s.type][b.dataset.idea][2] })); P.querySelectorAll("[data-spic]").forEach(b => mini(b, d, { ...s, pic: b.dataset.spic })); }
  } else if (tab === "style") {
    font(...Object.keys(H.TYPES)); const is = p => p.slice(1).join() === [d.color.bg, d.color.soft, d.color.ink, d.color.pop].join();
    P.innerHTML = `<section><button class="main big1" id="one" style="width:100%">${ic("shuffle")}Surprise me</button><div class="row" style="margin-top:12px"><p class="q" style="font-size:13px">Your words never change.<br>Press <kbd>R</kbd> any time.</p>${lockBtn("layout", "layouts")}</div></section>
    <section><div class="row"><h3>Colour</h3>${lockBtn("colour", "colours")}</div><div class="cols">${[["bg", "Page"], ["soft", "Tint"], ["ink", "Text"], ["pop", "Accent"]].map(([k, n]) => `<div><input type="color" id="c-${k}" data-col="${k}" value="${d.color[k]}" aria-label="${n} colour">${n}</div>`).join("")}</div>
    <button class="line" id="fromphoto" style="width:100%;margin-top:14px">${ic("drop")}Take colours from a photo</button>
    <div class="pals">${Object.entries(H.PALETTES).map(([k, p]) => `<button data-pal="${k}" aria-pressed="${is(p)}">${swatch(H.colorsOf(k), d.type)}${p[0]}</button>`).join("")}</div></section>
    <section><div class="row"><h3>Type</h3>${lockBtn("type", "type")}</div>${seg("loud", H.LOUDS)}<div class="fonts">${Object.entries(H.TYPES).map(([k, t]) => `<button data-set="type" data-v="${k}" aria-pressed="${d.type === k}" style="font-family:'${t[0]}';font-weight:${t[1]};${t[3] ? "text-transform:uppercase" : ""}">${t[0]}${t[4] === t[0] ? "" : `<span>${t[4]}</span>`}</button>`).join("")}</div></section>
    <section><div class="row"><h3>Shape</h3>${lockBtn("shape", "shape and space")}</div><div class="shp">${Object.entries(H.SHAPES).map(([k, x]) => `<button data-set="shape" data-v="${k}" aria-pressed="${d.shape === k}"><i style="border-radius:${Math.min(x[2], 12)}px"></i>${k === "pill" ? "Pill" : x[0]}</button>`).join("")}</div><h3 style="margin-top:20px">Space</h3>${seg("space", H.SPACES)}</section>
    <section><h3>Finishing touches</h3><p class="q" style="font-size:13px;margin-top:4px">One or two is plenty. They follow the Shape lock.</p>${[["edge", "Section edges", H.EDGES], ["pic", "Pictures", H.PICS], ["paper", "Background pattern", H.PAPERS], ["btn", "Buttons", H.BTNS]].map(([k, n, o]) => `<label>${n}</label><div class="chips">${Object.entries(o).map(([v, x]) => `<button data-set="${k}" data-v="${v}" aria-pressed="${d[k] === v}">${x[0]}</button>`).join("")}</div>`).join("")}</section>`;
  } else {
    P.innerHTML = `<section><h2>${issues.bad.length ? issues.bad.length + (issues.bad.length > 1 ? " things" : " thing") + " to look at" : "Ready to hand off"}</h2>${issues.bad.map((b, i) => `<div class="bad">${ic("warn")}<span>${esc(b.m)}</span>${b.label ? `<button data-fix="${i}">${b.label}</button>` : ""}</div>`).join("")}</section><section><h3>Already right</h3><ul class="good">${issues.good.map(g => `<li>${ic("ok")}${g}</li>`).join("")}</ul></section>`;
  }
  P.scrollTop = y;
}
function inspector(s) {
  const K = H.KINDS[s.type], w = where(), linky = s.type === "nav" || s.type === "footer", many = Object.keys(K.v).length > 1;
  const field = (id, path, lab, v, long) => `<label for="${id}">${lab}</label>` + (long ? `<textarea id="${id}" data-f="${path}" rows="2">${esc(v)}</textarea>` : `<input id="${id}" data-f="${path}" value="${esc(v)}">`);
  const actUI = k => { const a = s.act[k] || {}, kind = a.k || ""; return `<label for="act-${k}">When someone clicks “${esc(s.t[k])}”</label><select id="act-${k}" data-act="${k}">${opts({ "": "Nothing yet", go: "Go to a section", form: "Open a form", url: "Open a link or email" }, kind)}</select>` + (kind === "go" ? `<label for="ato-${k}">Section</label><select id="ato-${k}" data-ato="${k}">${opts(w, H.target(S.d, a.to)?.id)}</select>` : kind === "form" ? `<label for="af-${k}">Fields, separated by commas</label><input id="af-${k}" data-af="${k}" value="${esc(a.f || "Name, Email, Message")}">` : kind === "url" ? `<label for="au-${k}">Address (https://, mailto: or tel:)</label><input id="au-${k}" data-au="${k}" value="${esc(a.u || "")}">` : ""); };
  const ideas = H.IDEAS[s.type] || [], n = Math.min(3, ideas.length), show = [...Array(n)].map((_, i) => (ideaAt + i) % ideas.length);
  const head = `<section><h3 style="margin-bottom:10px">${K.name}</h3><div class="seg" role="tablist">${[["ideas", "Ideas"], ["layouts", "Layouts"], ["words", "Words"]].map(([k, l]) => `<button role="tab" data-sub="${k}" aria-selected="${sub === k}">${l}</button>`).join("")}</div>`;
  if (sub === "ideas") return head + show.map(i => `<button class="idea" data-idea="${i}"><span class="mini"></span><b>${ideas[i][0]}</b><span class="q">${ideas[i][1]}</span></button>`).join("") + (ideas.length > n ? `<button class="line" id="ideas" style="width:100%;margin-top:12px">${ic("shuffle")}More ideas</button>` : "") + `</section>`;
  if (sub === "layouts") return head + `<div class="vars">${Object.entries(K.v).map(([k, v]) => `<button data-var="${k}" aria-pressed="${s.v === k}"><span class="mini"></span>${v[0]}</button>`).join("")}</div></section>` + (HASPIC(s) ? `<section><h3>Picture shape, this section only</h3><div class="vars">${Object.entries(H.PICS).map(([k, v]) => `<button data-spic="${k}" aria-pressed="${(s.pic || S.d.pic) === k}"><span class="mini"></span>${v[0]}</button>`).join("")}</div></section>` : "");
  return head + `</section><section style="border:0;padding-top:0">${FIELDS[s.type].map(k => field("f-" + k, "t." + k, LABEL[k], s.t[k] || "", ["title", "body", "text"].includes(k))).join("")}
  ${s.items ? `<div style="margin-top:14px">${s.items.map((it, i) => `<details class="it"><summary>${esc(it.x && s.type === "facts" ? it.x + " " + (it.h || "") : it.h || "Untitled")}</summary>${K.list?.x ? field(`i${i}x`, `items.${i}.x`, s.type === "facts" ? "Number" : "Price", it.x || "") : ""}${field(`i${i}h`, `items.${i}.h`, linky ? "Link text" : "Title", it.h || "")}${K.list?.p ? field(`i${i}p`, `items.${i}.p`, "Text", it.p || "", 1) : ""}${linky ? `<label for="i${i}t">Goes to</label><select id="i${i}t" data-to="${i}">${opts(w, H.target(S.d, it.to)?.id)}</select>` : ""}<div class="row" style="margin-top:8px"><button class="line ic" data-iup="${i}" aria-label="Move up" ${i ? "" : "disabled"}>${ic("up")}</button><button class="line" data-idel="${i}">Remove</button></div></details>`).join("")}<button class="line" id="iadd" style="width:100%;margin-top:8px">${ic("plus")}Add ${linky ? "a link" : "an item"}</button></div>` : ""}</section>
  ${s.t.a || s.t.b ? `<section><h3>What the buttons do</h3>${["a", "b"].filter(k => s.t[k]).map(actUI).join("")}</section>` : ""}
  <section><label for="note" style="margin-top:0">Note for the AI (only if something can't be drawn)</label><textarea id="note" data-f="note" rows="2">${esc(s.note || "")}</textarea></section>`;
}
$("tabs").onclick = e => { const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; adding = false; $("panel").scrollTop = 0; panel(); } };
$("panel").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const D = b.dataset;
  if (D.add) addSection(D.add); else if (b.id === "addo") openAdd(); else if (b.id === "addx") { adding = false; panel(); }
  else if (D.sel) { sel = D.sel; mark(); bar(); panel(); reveal(); }
  else if (D.sub) { sub = D.sub; panel(); }
  else if (b.id === "ideas") { ideaAt += 3; panel(); }
  else if (D.idea) { const p = H.IDEAS[cur().type][D.idea]; change(() => { Object.assign(cur(), p[2]); }); toast(p[0] + ". Undo if it isn't right."); }
  else if (D.spic) change(() => { cur().pic = D.spic; });
  else if (D.var) change(() => { cur().v = D.var; });
  else if (D.set) change(d => { d[D.set] = D.v; if (D.set === "pic") d.sections.forEach(s => { delete s.pic; }); });
  else if (D.pal) change(d => { d.color = H.colorsOf(D.pal); });
  else if (D.lock) { S.lock[D.lock] = !S.lock[D.lock]; save(); panel(); }
  else if (D.fix) { const x = issues.bad[D.fix]; if (x.fix) change(d => { x.fix(d); }); else if (x.id) { sel = x.id; tab = "page"; mark(); bar(); panel(); reveal(); } }
  else if (D.idel) change(() => { cur().items.splice(+D.idel, 1); });
  else if (D.iup) change(() => { const a = cur().items; a.splice(D.iup - 1, 0, a.splice(+D.iup, 1)[0]); });
  else if (b.id === "iadd") change(d => { const s = cur(); s.items.push({ id: H.uid(), ...(H.KINDS[s.type].list || { h: "New link", to: d.sections[1]?.id }) }); });
  else if (b.id === "one") surprise(); else if (b.id === "fromphoto") choosePic("palette");
});
$("panel").addEventListener("input", e => { const t = e.target, D = t.dataset;
  if (D.f) change(() => put(cur(), D.f, t.value), sel + D.f, { panel: false }); else if (D.col) change(d => { d.color[D.col] = t.value; }, "c" + D.col, { panel: false });
  else if (D.af) change(() => { cur().act[D.af].f = t.value; }, "af", { panel: false }); else if (D.au) change(() => { cur().act[D.au].u = t.value; }, "au", { panel: false }); });
$("panel").addEventListener("change", e => { const t = e.target, D = t.dataset;
  if (D.act !== undefined) change(() => { const s = cur(); if (!t.value) delete s.act[D.act]; else s.act[D.act] = { k: t.value, to: S.d.sections.find(x => x.id !== sel && x.type !== "nav")?.id || "", f: "Name, Email, Message", u: "" }; });
  else if (D.ato) change(() => { cur().act[D.ato].to = t.value; }); else if (D.to) change(() => { cur().items[D.to].to = t.value; }); });
function addSection(k) { const K = H.KINDS[k], n = H.clean({ sections: [{ type: k, t: { brand: S.d.name, title: "Say what this part is for", body: "One or two plain sentences.", text: "One sentence worth saying large.", by: "Name", small: "Small print", ...(["nav", "hero", "cta", "contact"].includes(k) ? { a: "Main action" } : {}) }, items: K.list ? [K.list, K.list, K.list] : [{ h: "Link", to: S.d.sections[0]?.id }] }] }).sections[0]; Object.keys(n.t).forEach(k => FIELDS[n.type].includes(k) || delete n.t[k]);
    change(d => { const i = at(); d.sections.splice(i < 0 ? d.sections.length : i + 1, 0, n); sel = n.id; adding = false; }); reveal(); }
/* drag to reorder */
$("panel").addEventListener("pointerdown", e => { const g = e.target.closest(".grip"); if (!g) return; e.preventDefault(); const li = g.closest(".sec"), from = +li.dataset.i; let to = from; g.setPointerCapture(e.pointerId);
  const mv = x => { const rows = [...document.querySelectorAll("#list .sec")]; rows.forEach(r => r.classList.remove("over")); to = rows.findIndex(r => { const b = r.getBoundingClientRect(); return x.clientY < b.top + b.height / 2; }); if (to < 0) to = rows.length; rows[to]?.classList.add("over"); };
  g.addEventListener("pointermove", mv); g.addEventListener("pointerup", () => { g.removeEventListener("pointermove", mv); document.querySelectorAll(".over").forEach(r => r.classList.remove("over")); const j = to > from ? to - 1 : to; if (j !== from) { sel = S.d.sections[from].id; move(from, j); } }, { once: true }); });

/* ---------- takes ---------- */
const soft = fn => document.startViewTransition && !matchMedia("(prefers-reduced-motion:reduce)").matches && document.visibilityState === "visible" ? document.startViewTransition(fn).finished.catch(() => {}) : fn();
const surprise = () => { const n = H.remix(S.d, ++seed, S.lock); Promise.race([font(n.type), new Promise(r => setTimeout(r, 700))]).then(() => soft(() => change(() => n))); };
const lazy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { lazy.unobserve(e.target); e.target._go?.(); } }), { rootMargin: "300px" });
const dots = c => `<span class="row" style="gap:0;padding-left:6px">${["bg", "ink", "pop"].map(k => `<i style="background:${c[k]}"></i>`).join("")}</span>`;
function card(n, inner) { const b = document.createElement("button"); b.innerHTML = `<span class="mini"></span>` + inner; b.onclick = () => { $("tk").close(); soft(() => change(() => n)); $("scroll").scrollTop = 0; toast("Applied. Undo brings the last one back."); }; b._go = () => mini(b, n, null); lazy.observe(b); return b; }
function takes() {
  const L = mode === "looks"; $("tkh").textContent = L ? "Your page, in a look made for it" : "Same words, six surprises"; $("more").hidden = L;
  $("tkm").innerHTML = [["looks", "Looks"], ["six", "Surprises"]].map(([k, n]) => `<button role="tab" data-mode="${k}" aria-selected="${mode === k}">${n}</button>`).join("");
  $("tkl").innerHTML = L ? ["All", ...new Set(Object.values(H.LOOKS).map(l => l.group))].map(g => `<button class="lock" data-group="${g}" aria-pressed="${group === g}">${g}</button>`).join("")
    : [["colour", "Colour"], ["type", "Type"], ["shape", "Shape"], ["layout", "Layout"]].map(([k, n]) => `<button class="lock" data-lock="${k}" aria-pressed="${!!S.lock[k]}">${ic(S.lock[k] ? "lock" : "unlock")}Keep ${n.toLowerCase()}</button>`).join("");
  $("tkg").className = L ? "looks" : "";
  if (L) return $("tkg").replaceChildren(...Object.entries(H.LOOKS).filter(([, l]) => group === "All" || l.group === group).map(([k, l]) => { const n = H.applyLook(S.d, k, S.lock); return card(n, `<span class="c">${dots(n.color)}<b>${l.name}</b><span class="sp">${l.group}</span></span><span class="w">${l.why}</span>`); }));
  const seen = new Set(), list = []; for (let i = 0; list.length < 6 && i < 60; i++) { const n = H.remix(S.d, ++seed, S.lock), k = n.color.bg + n.color.pop, y = n.type; if (i < 40 && (!S.lock.colour && seen.has(k) || !S.lock.type && seen.has(y))) continue; seen.add(k); seen.add(y); list.push(n); }
  $("tkg").replaceChildren(...list.map((n, i) => { const pal = Object.values(H.PALETTES).find(p => p[1] === n.color.bg && p[4] === n.color.pop); return card(n, `<span class="c">${dots(n.color)}${pal ? pal[0] : "Your colours"}, ${H.TYPES[n.type][0]}<kbd>${i + 1}</kbd></span>`); }));
}
$("takes").onclick = () => { if (!$("tk").open) $("tk").showModal(); takes(); }; $("more").onclick = takes;
$("tkm").onclick = e => { const b = e.target.closest("[data-mode]"); if (b) { mode = b.dataset.mode; $("tk").scrollTop = 0; takes(); } };
$("tk").addEventListener("keydown", e => { const b = mode === "six" && $("tkg").children[+e.key - 1]; if (b) b.click(); else if (e.key === " " && e.target === $("tk") || e.key.toLowerCase() === "r") { e.preventDefault(); mode = "six"; takes(); } });
$("tkl").onclick = e => { const g = e.target.closest("[data-group]"); if (g) { group = g.dataset.group; return takes(); } const b = e.target.closest("[data-lock]"); if (b) { S.lock[b.dataset.lock] = !S.lock[b.dataset.lock]; save(); takes(); panel(); } };

/* ---------- start, open, save, draft ---------- */
function use(d, imgs = {}) { sel = ""; S.base = null; S.imgs = { ...S.imgs, ...imgs }; change(() => H.clean(d)); $("st").close(); $("scroll").scrollTop = 0; }
$("open").onclick = () => { $("st").showModal(); if (!$("stg").children.length) $("stg").append(...Object.entries(ST).map(([k, x]) => { const b = document.createElement("button"); b.innerHTML = `<span class="mini"></span>${x.label}`; const d = x.look ? H.applyLook(H.clean(x.d), x.look) : H.clean(x.d); b.onclick = () => use(d); b._go = () => mini(b, d, null); lazy.observe(b); return b; })); };
const fileName = x => (S.d.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "page") + x;
async function give(name, data, type = "text/plain") {
  if (dl) { try { await dl.save({ filename: name, data }); } catch { toast("The download was cancelled."); } return; }
  if (window.claude?.use) { await copy(data); toast("Downloads aren't available here, so " + name + " was copied instead."); return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000);
}
async function copy(t, m) { try { await navigator.clipboard.writeText(t); m && toast(m); return true; } catch { const x = document.createElement("textarea"); x.value = t; (document.querySelector("dialog[open]") || document.body).append(x); x.select(); const ok = document.execCommand("copy"); x.remove(); toast(ok ? m || "Copied." : "The browser blocked copying. Select the text and copy it."); return ok; } }
$("save").onclick = () => { const used = new Set(S.d.sections.flatMap(s => [s.id, ...(s.items || []).map(i => s.id + "." + i.id)])); give(fileName(".tracework.json"), JSON.stringify({ ...S.d, imgs: Object.fromEntries(Object.entries(S.imgs).filter(([k]) => used.has(k))) }), "application/json"); };
let fileFor = ""; $("load").onclick = () => { fileFor = "design"; $("file").value = ""; $("file").click(); };
$("file").onchange = async e => { const f = e.target.files[0]; if (!f) return; const t = await f.text(); if (fileFor === "build") { $("paste").value = t; return test(t); } try { const j = JSON.parse(t); if ((j.tracework ?? j.hulma) !== 1) throw 0; use(j, cleanImgs(j.imgs)); toast("Opened " + j.name); } catch { toast("That isn't a design saved from here. Choose a .tracework.json file."); } };
const CATALOG = Object.entries(H.KINDS).map(([k, K]) => `${k} (${K.name}): v=${Object.entries(K.v).map(([v, x]) => v + " [" + x[0] + "]").join("|")}; t={${FIELDS[k].join(",")}}${K.list ? "; items=[{" + Object.keys(K.list).join(",") + "}]" : k === "nav" || k === "footer" ? "; items=[{h,to}] to=a section type" : ""}`).join("\n");
$("draft").onclick = async () => {
  const b = $("brief").value.trim(); if (!b) return $("brief").focus(); $("draft").disabled = true; $("aim").textContent = "Writing and laying out your page…";
  try {
    const j = await sample.json(`You are a senior designer and copywriter. Draft one web page for the brief below as JSON.\n\nBrief: ${JSON.stringify(b)}\n\nSection types:\n${CATALOG}\n\nReturn {"name","topic","palette","type","shape","space","loud","sections":[{"type","v","tone","t":{},"items":[],"act":{"a":{"k":"form","f":"Name, Email"},"b":{"k":"go","to":"prices"}}}]}.\ntopic (chooses the photos): ${Object.entries(H.TOPICS).map(([k, n]) => k + " (" + n + ")").join(", ")}\npalette: ${Object.entries(H.PALETTES).map(([k, p]) => `${k} (page ${p[1]}, accent ${p[4]})`).join(", ")}\ntype: ${Object.entries(H.TYPES).map(([k, t]) => k + " (" + t[0] + ")").join(", ")}\nshape: square soft round pill. space: tight roomy airy. loud: quiet clear loud. tone: base soft dark pop.\n\nRules: 6 to 9 sections, nav first, footer last. Choose colours and type that belong to this subject. Vary layouts; at most one pop section and one dark section. Headline under 60 characters, says something only this business could say. h is a title, p is text, x is a price or number. Plain words, sentence case, no hype. Write in the language of the brief. Use only facts in the brief; for anything missing write a clear placeholder such as "Your address". Never invent customer quotes, awards or statistics. Every button needs an act.`);
    const d = H.clean(j); if (d.sections.length < 3) throw { code: "short" }; use(d); toast("Drafted. Click any words to make them yours.");
  } catch (e) { $("aim").textContent = e?.code === "not_granted" ? "Claude wasn't allowed to help here. You can still start from a sample." : e?.code === "rate_limited" ? "Claude is busy. Try again in a minute." : "The draft didn't come through. Try again, or add a detail or two."; }
  $("draft").disabled = false; if ($("st").open === false) $("aim").textContent = "";
};

/* ---------- hand-off ---------- */
async function contract() {
  await font(S.d.type); const out = [];
  for (const w of [1280, 390]) { const h = document.createElement("div"); h.style.width = w + "px"; $("off").append(h); const r = paint(h, S.d); await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3000))]); await new Promise(r => setTimeout(r, 60)); out.push(H.measure(r)); h.remove(); }
  return out;
}
function handoff() {
  $("hot").innerHTML = [["prompt", "Prompt for your AI", "chat", "Paste into Claude Code, Cursor or Codex."], ["code", "Finished page", "file", "The real HTML and CSS. No AI needed."], ["check", "Check a build", "ruler", "Measure what was built against what you drew."]].map(([k, n, i, t]) => `<button role="tab" data-h="${k}" aria-selected="${hot === k}">${ic(i)}<span>${n}<small>${t}</small></span></button>`).join("");
  const B = $("hob");
  if (hot === "prompt") {
    const has = !!S.base; if (!has) what = "all"; const txt = what === "all" ? H.prompt(S.d, S.stack, S.imgs, photoBase()) : H.delta(S.d, S.base, S.imgs) || "Nothing has changed since you last copied.";
    B.innerHTML = `<div class="row wrap"><label for="stack" class="q">Built with</label><select id="stack" style="width:auto">${opts({ mine: "My existing project", html: "Plain HTML", react: "React", tailwind: "React and Tailwind", next: "Next.js" }, S.stack)}</select><div class="seg sp"><button data-w="all" aria-pressed="${what === "all"}">Whole page</button><button data-w="diff" aria-pressed="${what === "diff"}" ${has ? "" : "disabled"} data-tip="${has ? "" : "Available after you copy the whole page once"}">Only what changed</button></div></div><div id="out" tabindex="0"></div><div class="row wrap"><button class="main big1" id="cp">${ic("copy")}Copy prompt</button><span class="q">About ${H.toks(txt).toLocaleString("en")} tokens. ${has ? "After you copy, the next change can be sent on its own." : "Copy it once; after that you can send only your changes."}</span></div>`;
    $("out").textContent = txt; $("stack").onchange = e => { S.stack = e.target.value; save(); handoff(); }; B.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { what = b.dataset.w; handoff(); });
    $("cp").disabled = what !== "all" && txt.startsWith("Nothing"); $("cp").onclick = async () => { if (await copy(txt, "Copied. Paste it into Claude Code, Cursor or Codex.")) { S.base = { lines: H.specLines(S.d, S.imgs), order: H.order(S.d) }; save(); } };
  } else if (hot === "code") {
    const h = H.page(S.d, S.imgs);
    B.innerHTML = `<p style="max-width:66ch">This is the page itself, the same code the canvas is drawing. It works as one file with no AI involved. The photos go inside the file when you download it. Forms open and close; connect them to your own backend.</p><div id="out" tabindex="0"></div><div class="row wrap"><button class="main big1" id="dlh">${ic("download")}Download page</button><button class="line big1" id="cph">${ic("copy")}Copy HTML</button><span class="q">No framework, nothing to install</span></div>`;
    $("out").textContent = h.replace(/data:image[^"]{80,}/g, "data:image/jpeg;base64,…"); $("dlh").onclick = async () => give(fileName(".html"), await fullPage(), "text/html"); $("cph").onclick = () => copy(h, "Page copied. Its pictures come from the photos folder.");
  } else {
    B.innerHTML = `<div class="two"><div><p>Paste the finished HTML, or open the file. Tracework measures where every word sits, its size, font and colour on desktop and phone, and lists what doesn't match.</p><textarea id="paste" aria-label="Built HTML" placeholder="Paste the built page here"></textarea><div class="row wrap"><button class="main big1" id="tst">${ic("ruler")}Check it</button><button class="line big1" id="tf">${ic("pages")}Open a file</button><button class="line big1" id="demo">Try a broken copy</button></div><p class="q" style="margin-top:22px">For a running project, give your AI the check script. It prints only what's wrong, so fixing a build costs few tokens. It needs Node and Playwright.</p><div class="row wrap" style="margin-top:8px"><button class="line" id="ds">${ic("download")}Download tracework-check.mjs</button><button class="line" id="cs">${ic("copy")}Copy script</button></div></div><div id="res" role="status"><div class="empty">${ic("seal")}Paste a build to see how closely it matches.</div></div></div>`;
    $("tst").onclick = () => $("paste").value.trim() ? test($("paste").value) : $("paste").focus(); $("tf").onclick = () => { fileFor = "build"; $("file").value = ""; $("file").click(); };
    $("demo").onclick = () => { const t = H.page(S.d, {}).replace(/--pop:#\w+/, "--pop:#7c5cff").replace(/--p:#\w+/g, "--p:#7c5cff").replace(/--disp:[^;]+/, "--disp:Inter,sans-serif").replace(/(<section[^>]*>[\s\S]*?<h2>)[^<]+/, "$1Unlock your potential"); $("paste").value = t; test(t); };
    const mk = async f => f(H.checkScript(S.d, await contract())); $("ds").onclick = () => mk(t => give("tracework-check.mjs", t)); $("cs").onclick = () => mk(t => copy(t, "Script copied. Save it as tracework-check.mjs."));
  }
}
async function test(html) {
  const R = $("res"); R.innerHTML = `<p>Measuring…</p>`; const want = await contract(); let n = 0, ok = 0, off = 0, f = [], blind = false;
  for (const w of want) {
    const fr = document.createElement("iframe"); fr.setAttribute("sandbox", "allow-same-origin"); fr.style.cssText = `width:${w.w}px;height:16000px;border:0`;
    const loaded = new Promise(r => { fr.onload = r; setTimeout(r, 5000); }); fr.srcdoc = html; $("off").append(fr); await loaded;
    let D = null; try { D = fr.contentDocument; } catch {} if (!D?.body) { blind = true; fr.remove(); break; }
    await Promise.race([D.fonts.ready, new Promise(r => setTimeout(r, 3000))]); await new Promise(r => setTimeout(r, 80)); const c = H.compare(w, H.measure(D)); n += c.n; ok += c.ok; off += c.off; f.push(...c.f); fr.remove();
  }
  if (!$("res")) return; if (blind) { R.innerHTML = `<p>This view won't let Tracework look inside the page. Use the check script instead.</p>`; return; }
  const pc = f.length ? Math.min(99, Math.floor(ok / n * 100)) : 100;
  R.innerHTML = `<div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" stroke="var(--p3)"/><circle cx="50" cy="50" r="44" stroke="var(--hot)" pathLength="100" stroke-dasharray="${pc} 100"/></svg><b class="big">${pc}%</b></div><p>${f.length ? `${off} of ${n} measurements are off.` : `All ${n} measurements match. This is the page you drew.`}</p>${f.length ? `<button class="main big1" id="cf" style="margin:14px 0">${ic("copy")}Copy the fixes</button><ul id="fails">${f.slice(0, 14).map(x => `<li>${esc(x)}</li>`).join("")}</ul>${f.length > 14 ? `<p class="q">${f.length - 14} more are in the copied list.</p>` : ""}` : ""}`;
  if (f.length) $("cf").onclick = () => copy("The build differs from the drawing. Fix only these (@ is the screen width, # is the section id):\n" + f.slice(0, 60).join("\n"), "Fixes copied. Paste them to your AI.");
}
$("hand").onclick = () => { $("ho").showModal(); handoff(); }; $("hot").onclick = e => { const b = e.target.closest("[data-h]"); if (b) { hot = b.dataset.h; handoff(); } };

/* ---------- chrome ---------- */
function tryIt() { trying = !trying; $("try").setAttribute("aria-pressed", trying); $("try").innerHTML = trying ? ic("edit") + "<span>Edit</span>" : ic("try") + "<span>Try it</span>"; drawFrames(); bar(); }
$("try").onclick = tryIt; $("undo").onclick = () => travel(past, next); $("redo").onclick = () => travel(next, past);
$("name").oninput = e => change(d => { d.name = e.target.value; }, "name", { panel: false });
$("views").onclick = e => { const b = e.target.closest("button"); if (b) { S.view = b.dataset.view; save(); views(); layFrames(); } };
$("mark").innerHTML = X.mark; for (const [i, k, t] of [["open", "pages"], ["undo", "undo"], ["redo", "redo"], ["try", "try", "Try it"], ["find", "find"], ["takes", "takes", "Looks"], ["hand", "code", "Hand off"], ["more", "shuffle", "Six more"], ["load", "pages", "Open a saved design"], ["save", "save", "Save this design"], ["draft", "spark", "Draft my page"], ["cks", "find"], ["phup", "pic", "Upload your own"]]) $(i).innerHTML = ic(k) + (t ? `<span>${t}</span>` : ""); document.querySelectorAll("[data-x]").forEach(b => { b.innerHTML = ic("x"); });
/* one tooltip for everything with data-tip */
let tipT; const tip = $("tip"), hideTip = () => { clearTimeout(tipT); if (tip.matches(":popover-open")) tip.hidePopover(); };
document.addEventListener("pointerover", e => { const b = e.target.closest?.("[data-tip]"); hideTip(); if (!b || e.pointerType === "touch") return; tipT = setTimeout(() => { if (!b.isConnected) return; tip.textContent = b.dataset.tip; tip.showPopover?.(); const r = b.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px"; tip.style.top = (r.top > innerHeight / 2 ? r.top - h - 10 : r.bottom + 10) + "px"; }, 380); });
document.addEventListener("pointerdown", hideTip, true);
/* search everything */
let ckI = 0, ckList = []; const commands = () => [
  ["takes", "Browse looks", "", () => { mode = "looks"; $("takes").click(); }], ["shuffle", "Six surprises", "", () => { mode = "six"; $("takes").click(); }], ["shuffle", "Surprise me", "R", surprise], ["chat", "Copy the prompt for your AI", "Hand off", () => { hot = "prompt"; $("hand").click(); }], ["file", "Get the finished page", "Hand off", () => { hot = "code"; $("hand").click(); }], ["ruler", "Check a build", "Hand off", () => { hot = "check"; $("hand").click(); }],
  ["pages", "Start another page", "Pages", () => $("open").click()], ["save", "Save this design", "Pages", () => $("save").click()], ["try", trying ? "Back to editing" : "Try the page", "", tryIt], ["drop", "Take colours from a photo", "Style", () => choosePic("palette")], ["pic", "Change the photos", "Photos", () => { const s = cur() && HASPIC(cur()) ? cur() : S.d.sections.find(HASPIC); if (s) { sel = s.id; mark(); bar(); panel(); openPhotos(picKeys(s)[0]); } else toast("This page has no pictures yet. Try another layout."); }], ["seal", "Review the page", "", () => { tab = "review"; panel(); }], ["undo", "Undo", "Ctrl Z", () => travel(past, next)],
  ...Object.entries(VIEWS).map(([k, v]) => [k, "View: " + v[0], "", () => { S.view = k; save(); views(); layFrames(); }]),
  ...S.d.sections.map(x => ["sel", "Go to " + H.KINDS[x.type].name + (x.t.title ? ": " + x.t.title : ""), "Section", () => { sel = x.id; tab = "page"; adding = false; mark(); bar(); panel(); reveal(); }]),
  ...Object.entries(H.KINDS).map(([k, v]) => ["plus", "Add " + v.name, "Section", () => addSection(k)]),
  ...Object.entries(H.LOOKS).map(([k, l]) => ["takes", l.name, "Look, " + l.group, () => soft(() => change(d => H.applyLook(d, k, S.lock)))]), ...Object.entries(H.PALETTES).map(([k, p]) => ["palette", p[0], "Colours", () => change(d => { d.color = H.colorsOf(k); })]), ...Object.entries(H.TYPES).map(([k, t]) => ["type", t[0], "Type", () => change(d => { d.type = k; })])];
const drawCk = () => { const q = $("cki").value.toLowerCase().trim().split(/\s+/); ckList = commands().filter(c => q.every(w => (c[1] + " " + c[2]).toLowerCase().includes(w))).slice(0, 40); ckI = Math.max(0, Math.min(ckI, ckList.length - 1)); $("ckl").innerHTML = ckList.map((c, i) => `<button role="option" data-ck="${i}" aria-selected="${i === ckI}">${ic(c[0])}${esc(c[1])}<span class="q">${esc(c[2])}</span></button>`).join("") || `<p class="q" style="padding:14px">Nothing matches. Try “colour”, “add” or a font name.</p>`; $("ckl").querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" }); };
const runCk = i => { const c = ckList[i]; if (c) { $("ck").close(); c[3](); } }; const openCk = () => { if (document.querySelector("dialog[open]")) return; $("cki").value = ""; ckI = 0; $("ck").showModal(); drawCk(); $("cki").focus(); };
$("find").onclick = openCk; $("cki").oninput = () => { ckI = 0; drawCk(); }; $("ckl").onclick = e => { const b = e.target.closest("[data-ck]"); if (b) runCk(+b.dataset.ck); };
$("ckl").onpointermove = e => { const b = e.target.closest("[data-ck]"); if (b && +b.dataset.ck !== ckI) { $("ckl").children[ckI]?.setAttribute("aria-selected", false); ckI = +b.dataset.ck; b.setAttribute("aria-selected", true); } };
$("cki").onkeydown = e => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); ckI = (ckI + (e.key === "ArrowDown" ? 1 : ckList.length - 1)) % (ckList.length || 1); drawCk(); } else if (e.key === "Enter") { e.preventDefault(); runCk(ckI); } };
document.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCk(); } });
const views = () => $("views").innerHTML = Object.entries(VIEWS).map(([k, v]) => `<button class="ic" data-view="${k}" aria-pressed="${S.view === k}" aria-label="${v[0]}" data-tip="${v[0]}">${ic(k)}</button>`).join("");
document.addEventListener("click", e => { if (e.target.closest?.("[data-x]")) e.target.closest("dialog").close(); else if (e.target.tagName === "DIALOG" && e.detail < 2) e.target.close(); });
document.addEventListener("keydown", e => {
  const t = e.composedPath()[0], ctl = e.ctrlKey || e.metaKey; if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable || document.querySelector("dialog[open]") || trying) return; const k = e.key.toLowerCase();
  if (ctl && k === "z") { e.preventDefault(); e.shiftKey ? travel(next, past) : travel(past, next); } else if (ctl && k === "y") { e.preventDefault(); travel(next, past); }
  else if (ctl && k === "d" && cur()) { e.preventDefault(); dup(); } else if (ctl) return;
  else if (k === "r") surprise(); else if (!cur()) return;
  else if (k === "arrowleft") step(-1); else if (k === "arrowright") step(1); else if (e.altKey && k === "arrowup") { e.preventDefault(); move(at(), at() - 1); } else if (e.altKey && k === "arrowdown") { e.preventDefault(); move(at(), at() + 1); }
  else if (k === "delete" || k === "backspace") { e.preventDefault(); del(); } else if (k === "escape") { sel = ""; adding = false; mark(); bar(); panel(); }
});
function draw(p) { drawFrames(); bar(); if (p) panel(); $("undo").disabled = !past.length; $("redo").disabled = !next.length; if (document.activeElement !== $("name")) $("name").value = S.d.name; }
if (fresh && innerWidth < 700) S.view = "phone"; if (fresh) sel = S.d.sections[1].id;
views(); layFrames(); draw(true);
window.claude?.use?.("sample").then(s => { sample = s; $("ai").hidden = !s; }).catch(() => {}); window.claude?.use?.("downloads").then(x => { dl = x; }).catch(() => {});
}
