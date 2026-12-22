// npm test: draws every starter in 20 remixes at four widths, then checks an export against its own measurements.
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
const page = await (await chromium.launch()).newPage({ viewport: { width: 1440, height: 900 } });
const errors = []; page.on("pageerror", e => errors.push(String(e)));
await page.goto(pathToFileURL(new URL("../index.html", import.meta.url).pathname).href);
const bad = await page.evaluate(async () => {
  const T = Tracework, bad = [], off = document.getElementById("off"); 
  // the giant footer name is fitted to each typeface, so it is only checked when that font could load
  const link = document.createElement("link"); link.rel = "stylesheet"; link.href = T.fontURL(Object.keys(T.TYPES)); document.head.append(link); await new Promise(r => { link.onload = link.onerror = r; setTimeout(r, 8000); });
  const real = {}; for (const [k, t] of Object.entries(T.TYPES)) real[k] = (await document.fonts.load(`${t[1]} 40px "${t[0]}"`).catch(() => [])).length > 0;
  const mount = (d, w) => { const h = document.createElement("div"); h.style.width = w + "px"; off.append(h); const r = h.attachShadow({ mode: "open" }); r.innerHTML = `<style>:host{display:block}.cq{container-type:inline-size}${T.canvasCSS(d)}</style><div class="cq"><div class="pg">${T.bodyHTML(d, {})}</div></div>`; return [h, r]; };
  for (const [k, s] of Object.entries(TraceworkStarters)) for (let i = 0; i < 20 + Object.keys(T.LOOKS).length; i++) {
    const base = T.clean(s.d), d = i >= 20 ? T.applyLook(base, Object.keys(T.LOOKS)[i - 20]) : i ? T.remix(base, i * 77 + 3) : base, ids = d.sections.flatMap(x => [x.id, ...(x.items || []).map(y => y.id)]);
    if (new Set(ids).size !== ids.length || ids.some(x => !x)) bad.push(k + ": repeated or missing id");
    for (const t of Object.keys(T.TONES)) { const v = T.toneVars(d.color, t); for (const [a, b] of [["--i", "--b"], ["--m", "--b"], ["--o", "--p"]]) if (T.contrast(v[a], v[b]) < 4.5) bad.push(`${k} #${i}: ${t} ${a} contrast`); }
    for (const w of [1280, 768, 390, 340]) { const [h, r] = mount(d, w), R = h.getBoundingClientRect().right;
      for (const e of r.querySelectorAll("h1,h2,h3,p,a,dd,dt,.name,.x,summary")) { if (e.closest(".strip .g,dialog") || e.matches(".name") && !real[d.type]) continue; const g = document.createRange(); g.selectNodeContents(e); const b = g.getBoundingClientRect(); if (b.width && b.right > R + 1) bad.push(`${k} #${i} @${w}: ${e.tagName} overflows`); }
      const H1 = r.querySelector("h1"); if (H1 && real[d.type]) { const c = document.createElement("canvas").getContext("2d"), z = getComputedStyle(H1); c.font = `${z.fontWeight} ${z.fontSize} ${z.fontFamily}`; const t = z.textTransform === "uppercase" ? H1.textContent.toUpperCase() : H1.textContent, m = Math.max(...t.split(/\s+/).map(x => c.measureText(x).width + x.length * parseFloat(z.letterSpacing || 0))); if (m > H1.clientWidth + 2) bad.push(`${k} #${i} @${w}: a headline word is cut in two`); }
      if (!i) { const m = T.measure(r), c = T.compare(m, m); if (c.f.length) bad.push(k + ": does not match itself"); const x = structuredClone(m); x.s[1].t[0].x += 200; if (!T.compare(m, x).f.length) bad.push(k + ": moved text not caught"); }
      h.remove(); }
  }
  return bad;
});
const all = [...errors, ...bad]; console.log(all.length ? all.join("\n") : "2,304 renders: no overflow, no weak contrast, checker works."); process.exit(all.length ? 1 : 0);
