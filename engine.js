/* Tracework engine: design data -> real HTML/CSS -> compact spec -> measurable contract.
   No DOM needed except in measure(). Runs in the browser and in Node. MIT. */
globalThis.Tracework = (() => {
"use strict";

/* ---------- colour ---------- */
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = c => "#" + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => { a = rgb(a); b = rgb(b); return hex(a.map((v, i) => v + (b[i] - v) * t)); };
const lum = h => { const [r, g, b] = rgb(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { a = lum(a); b = lum(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); };
const hsl = h => { const [r, g, b] = rgb(h).map(v => v / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2;
  const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0; let u = 0; if (d) u = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [u * 60, s, l]; };
/* the quieter text colour is walked back toward full ink until it passes 4.5:1 */
const quiet = (ink, bg) => { for (let t = .38; t > 0; t -= .03) { const c = mix(ink, bg, t); if (contrast(c, bg) >= 4.6) return c; } return ink; };
const best = (bg, ...cs) => cs.reduce((a, c) => contrast(c, bg) > contrast(a, bg) ? c : a);

/* ---------- style choices ---------- */
const PALETTES = {
  dagat: ["Dagat", "#EAF6F5", "#BFE3E1", "#062F3A", "#FF6B4A"],
  jeepney: ["Jeepney", "#FFFFFF", "#FFE14D", "#1B1464", "#E4002B"],
  manila: ["Manila paper", "#F3E3BC", "#E7CF95", "#2B2417", "#B3261E"],
  calamansi: ["Calamansi", "#FCFDF2", "#E6EFB8", "#18311C", "#C5D92D"],
  halohalo: ["Halo-halo", "#FFF1F5", "#FFD0DE", "#3A1030", "#0E7C7B"],
  dawn: ["Bukang-liwayway", "#FFE9D6", "#FFC9A0", "#2C1A47", "#D93A30"],
  concrete: ["Concrete", "#E4E4E1", "#D0D0CB", "#1B1B1B", "#1F4BFF"],
  bayan: ["Bayan blue", "#1D3FBB", "#17329A", "#FFFFFF", "#FFD23F"],
  sampaguita: ["Sampaguita", "#FFFFFF", "#E9EFE6", "#1D2A22", "#2E5E43"],
  blackout: ["Blackout", "#181314", "#2A2123", "#F7EDEB", "#FF7A9A"],
  lagoon: ["Lagoon night", "#06302E", "#0D4542", "#E6F4EE", "#F2C14E"],
  kape: ["Kape", "#EDE4DA", "#D8C3AD", "#2A1810", "#7A3E1B"],
  tisa: ["Tisa", "#FFFFFF", "#F0E8E4", "#2B1B17", "#B5361C"],
  ube: ["Ube", "#F6F1FB", "#DCCBF0", "#2B1248", "#F2B705"]
};
/* display, weight, tracking em, upper, body, size factor, width factor */
const TYPES = {
  young: ["Young Serif", 400, -.015, 0, "Instrument Sans", .94, 1.48],
  anton: ["Anton", 400, 0, 1, "Archivo", 1.2, 1.98],
  gloock: ["Gloock", 400, -.01, 0, "Karla", 1, 1.62],
  unbounded: ["Unbounded", 600, -.03, 0, "Figtree", .74, 1.27],
  familjen: ["Familjen Grotesk", 700, -.03, 0, "Familjen Grotesk", 1.05, 1.81],
  shoulders: ["Big Shoulders Display", 800, 0, 1, "Public Sans", 1.24, 2.12],
  syne: ["Syne", 800, -.03, 0, "Work Sans", .88, 0.96],
  bagel: ["Bagel Fat One", 400, -.01, 0, "Nunito Sans", 1, 1.78],
  news: ["Newsreader", 400, -.025, 0, "Newsreader", 1.12, 1.64],
  zilla: ["Zilla Slab", 600, -.02, 0, "Zilla Slab", 1.06, 1.74],
  caprasimo: ["Caprasimo", 400, -.01, 0, "Outfit", .92, 1.59],
  schibsted: ["Schibsted Grotesk", 800, -.035, 0, "Schibsted Grotesk", .98, 1.62]
};
const SHAPES = { square: ["Square", 0, 0], soft: ["Soft", 8, 8], round: ["Round", 24, 24], pill: ["Pill buttons", 14, 99] };
const SPACES = { tight: ["Tight", 72, 48], roomy: ["Roomy", 104, 64], airy: ["Airy", 144, 80] };
const LOUDS = { quiet: ["Quiet", 60, 36], clear: ["Clear", 84, 48], loud: ["Loud", 120, 60] };
const TONES = { base: "Page", soft: "Tint", dark: "Inverted", pop: "Accent" };
const fontURL = keys => "https://fonts.googleapis.com/css2?" + [...new Set(keys.flatMap(k => {
  const [d, w, , , b] = TYPES[k], f = n => n.replace(/ /g, "+");
  return d === b ? [`family=${f(d)}:wght@${[...new Set([400, 600, w])].sort().join(";")}`] : [`family=${f(d)}${w === 400 ? "" : ":wght@" + w}`, `family=${f(b)}:wght@400;600`];
}))].join("&") + "&display=swap";

/* ---------- section catalogue: variant -> [name, one-line build note, css] ---------- */
const stack = "@media (max-width:860px)", small = "@media (max-width:560px)";
const KINDS = {
  nav: { name: "Top bar", say: "brand, links, button in one row, 20px padding; links wrap to a second row under 860", css: `
.nav{padding-block:18px}
.nav .w{display:flex;align-items:center;gap:12px 32px;flex-wrap:wrap}
.nav .brand{font:var(--hw) 24px/1.1 var(--disp);letter-spacing:var(--ht);color:inherit;text-decoration:none}
.nav nav{display:flex;gap:4px 24px;flex-wrap:wrap}
.nav nav a{color:inherit;text-decoration:none;padding:10px 0}
.nav nav a:hover{text-decoration:underline;text-underline-offset:.3em}
.nav .btn{padding:.6em 1.1em}
${stack}{.nav nav{order:3;width:100%;gap:0 20px}.nav .btn{margin-left:auto}}`, v: {
    bar: ["Spread", "links pushed right, before the button", ".nav.bar nav{margin-left:auto}"],
    left: ["Together", "links beside the brand, button far right", ".nav.left .btn{margin-left:auto}"] } },
  hero: { name: "Opening", css: `.hero p{font-size:1.2em;margin-top:24px}
`, v: {
    split: ["Side by side", "grid 1.1fr 1fr, gap 64, text bottom-aligned, 4:5 image right; one column under 860, image 4:3", `
.hero.split .w{display:grid;grid-template-columns:1.1fr 1fr;gap:64px;align-items:end}
.hero.split .pic{aspect-ratio:4/5}
${stack}{.hero.split .w{grid-template-columns:1fr;gap:36px}.hero.split .pic{aspect-ratio:4/3}}`],
    cover: ["Full image", "edge-to-edge image, min-height 700; text in a section-coloured panel bottom-left, max 640 wide, padding 48; under 860 image 4:3 on top, panel below", `
.hero.cover{position:relative;padding:0;display:grid;align-items:end;min-height:700px}
.hero.cover .pic{position:absolute;inset:0;border-radius:0}
.hero.cover .w{position:relative;width:100%;max-width:none;margin:0}
.hero.cover .txt{background:var(--b);max-width:min(640px,100%);padding:48px 48px calc(56px + var(--e,0px)) var(--side)}
${stack}{.hero.cover{display:block;min-height:0}.hero.cover .pic{position:relative;aspect-ratio:4/3}.hero.cover .txt{max-width:none;padding:36px var(--side) 48px}}`],
    poster: ["Words only", "h1 at 1.35x across the full width, no image; below a 2px rule, text left and buttons right", `
.hero.poster h1{font-size:calc(var(--h1)*1.35)}
.hero.poster .sub{display:flex;justify-content:space-between;align-items:end;gap:24px 48px;flex-wrap:wrap;margin-top:56px;border-top:2px solid;padding-top:8px}
.hero.poster p{max-width:48ch}
${stack}{.hero.poster .sub{margin-top:32px}}`],
    stack: ["Words, then image", "h1 left and text right (1.6fr 1fr, gap 48, bottom-aligned); 21:9 image below, bleeding to both edges and the section bottom", `
.hero.stack{padding-bottom:0}
.hero.stack .txt{display:grid;grid-template-columns:1.6fr 1fr;gap:48px;align-items:end}
.hero.stack .pic{aspect-ratio:21/9;border-radius:0;margin:64px calc(50% - 50vw) 0}
.hero.stack .sub p{margin-top:0}
${stack}{.hero.stack .txt{grid-template-columns:1fr;gap:20px}.hero.stack .pic{aspect-ratio:4/3;margin-top:40px}}`] } },
  offer: { name: "What you offer", list: { h: "New item", p: "One line that says what it is." }, css: "", v: {
    rows: ["Rows", "grid 1fr 2fr, gap 64: heading left, items right; each item is title | text (1fr 1.4fr) under a 1px line, padding 24", `
.offer.rows .w{display:grid;grid-template-columns:1fr 2fr;gap:64px}
.offer.rows li{display:grid;grid-template-columns:1fr 1.4fr;gap:8px 32px;padding:24px 0;border-top:1px solid var(--l)}
${stack}{.offer.rows .w{grid-template-columns:1fr;gap:32px}}
${small}{.offer.rows li{grid-template-columns:1fr}}`],
    columns: ["Columns", "heading above; items in equal columns split by 1px vertical lines, no cards; stacked under 860", `
.offer.columns ul{display:grid;grid-auto-columns:1fr;grid-auto-flow:column;margin-top:56px}
.offer.columns li{padding:4px 28px;border-left:1px solid var(--l)}
.offer.columns li p{margin-top:12px}
${stack}{.offer.columns ul{grid-auto-flow:row;margin-top:32px;gap:28px}.offer.columns li{padding:0 0 0 20px}}`],
    index: ["Big index", "small heading; each item title at h2 size with its text right-hand (1.3fr 1fr), 1px lines between", `
.offer.index h2{font-size:var(--h3)}
.offer.index ul{margin-top:32px}
.offer.index li{display:grid;grid-template-columns:1.3fr 1fr;gap:8px 48px;align-items:baseline;padding:20px 0;border-top:1px solid var(--l)}
.offer.index h3{font-size:var(--h2);line-height:1.05}
${stack}{.offer.index li{grid-template-columns:1fr}}`],
    tiles: ["Colour tiles", "heading above; 2-column grid, gap 16, tiles filled with the listed tones in turn, text pinned to the tile bottom, min-height 260", `
.offer.tiles ul{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:48px}
.offer.tiles li{background:var(--b);color:var(--i);border-radius:var(--r);padding:28px;min-height:260px;display:flex;flex-direction:column;justify-content:end}
.offer.tiles li:last-child:nth-child(odd){grid-column:1/-1}
.offer.tiles li p{margin-top:8px}
.offer.tiles h3{font-size:calc(var(--h3)*1.3)}
${small}{.offer.tiles ul{grid-template-columns:1fr}.offer.tiles li{min-height:180px}}`] } },
  feature: { name: "One story", css: `.feature p{margin-top:20px}
.feature .pic{aspect-ratio:5/4}
`, v: {
    right: ["Image right", "grid 1fr 1.2fr, gap 64, centred vertically, 5:4 image right; stacked under 860", `
.feature.right .w{display:grid;grid-template-columns:1fr 1.2fr;gap:64px;align-items:center}
${stack}{.feature.right .w{grid-template-columns:1fr;gap:32px}}`],
    left: ["Image left", "grid 1.2fr 1fr, gap 64, centred vertically, 5:4 image left; stacked under 860, image first", `
.feature.left .w{display:grid;grid-template-columns:1.2fr 1fr;gap:64px;align-items:center}
.feature.left .pic{order:-1}
${stack}{.feature.left .w{grid-template-columns:1fr;gap:32px}}`],
    bleed: ["Half and half", "two equal halves, no padding: image fills the right half to the edge, text half padded, min-height 560; stacked under 860", `
.feature.bleed{padding:0}
.feature.bleed .w{max-width:none;display:grid;grid-template-columns:1fr 1fr;min-height:560px}
.feature.bleed .txt{padding:var(--pad) 64px var(--pad) var(--side);align-self:center}
.feature.bleed .pic{aspect-ratio:auto;border-radius:0}
${stack}{.feature.bleed .w{grid-template-columns:1fr}.feature.bleed .txt{padding:var(--pad) var(--side)}.feature.bleed .pic{aspect-ratio:4/3}}`] } },
  gallery: { name: "Pictures", pics: 1, list: { h: "Caption" }, css: `.gallery figure{margin:0;display:flex;flex-direction:column}
.gallery figcaption{padding-top:10px;color:var(--m)}
.gallery .pic{flex:1}
`, v: {
    mosaic: ["Mosaic", "heading above; 4-column grid, gap 16, first picture 2x2, the rest 1x1 (4:5); 2 columns under 860", `
.gallery.mosaic .g{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:48px}
.gallery.mosaic .pic{aspect-ratio:4/5}
.gallery.mosaic figure:first-child{grid-area:span 2/span 2}
.gallery.mosaic figure:first-child .pic{aspect-ratio:auto}
.gallery.mosaic .n3{grid-template-columns:repeat(3,1fr)}
.gallery.mosaic .n4{grid-template-columns:repeat(5,1fr)}
.gallery.mosaic .n4 figure:last-child{grid-column:3/-1}
.gallery.mosaic .n4 figure:nth-child(2){grid-column:span 2}
.gallery.mosaic .n4 figure:last-child .pic{aspect-ratio:16/9}
${stack}{.gallery.mosaic .g{grid-template-columns:1fr 1fr;margin-top:32px}.gallery.mosaic .g figure{grid-column:auto}.gallery.mosaic .g figure:first-child{grid-area:auto/span 2}.gallery.mosaic .g figure:first-child .pic{aspect-ratio:4/3}.gallery.mosaic .g figure .pic{aspect-ratio:4/5}}`],
    strip: ["Sideways strip", "heading above; horizontal scroll-snap row, 3:4 pictures 340 wide, gap 16, running off the right edge", `
.gallery.strip{overflow:hidden}
.gallery.strip .g{display:flex;gap:16px;margin:48px calc(50% - 50vw) 0 0;overflow-x:auto;scroll-snap-type:x mandatory}
.gallery.strip figure{flex:0 0 min(340px,72vw);scroll-snap-align:start}
.gallery.strip .pic{aspect-ratio:3/4}`] } },
  prices: { name: "Prices or menu", list: { h: "New item", p: "What is included.", x: "₱000" }, css: "", v: {
    lines: ["Menu lines", "grid 1fr 2fr, gap 64: heading left; right, one row per item under a 1px line, title and price on one baseline, text below", `
.prices.lines .w{display:grid;grid-template-columns:1fr 2fr;gap:64px}
.prices.lines li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 24px;align-items:baseline;padding:20px 0;border-top:1px solid var(--l)}
.prices.lines li p{grid-row:2}
.prices .x{font:var(--hw) var(--h3)/1.2 var(--disp);font-variant-numeric:tabular-nums}
${stack}{.prices.lines .w{grid-template-columns:1fr;gap:32px}}`],
    columns: ["Columns", "heading above; equal columns split by 1px lines: title, price at h2 size, text; stacked under 860", `
.prices.columns ul{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;margin-top:56px}
.prices.columns li{padding:4px 28px;border-left:1px solid var(--l);display:flex;flex-direction:column}
.prices.columns .x{order:1;font:var(--hw) var(--h2)/1.1 var(--disp);letter-spacing:var(--ht);margin:12px 0}
.prices.columns li p{order:2}
${stack}{.prices.columns ul{grid-auto-flow:row;gap:32px;margin-top:32px}.prices.columns li{padding:0 0 0 20px}}`] } },
  quote: { name: "In your words", css: `.quote blockquote{margin:0;font:var(--hw) var(--h2)/1.15 var(--disp);letter-spacing:var(--ht);text-wrap:balance}
.quote .by{margin-top:24px;color:var(--m)}
`, v: {
    large: ["Large words", "statement at h2 size, max 20 words a line, name below", ".quote.large blockquote{max-width:22em}"],
    photo: ["With a face", "grid 1fr 2fr, gap 64, 1:1 image left, statement right, centred; stacked under 860", `
.quote.photo .w{display:grid;grid-template-columns:1fr 2fr;gap:64px;align-items:center}
.quote.photo .pic{aspect-ratio:1;order:-1}
${stack}{.quote.photo .w{grid-template-columns:1fr;gap:32px}.quote.photo .pic{max-width:240px;width:100%}}`] } },
  steps: { name: "How it goes", list: { h: "Next step", p: "What happens here." }, css: `.steps ol{counter-reset:n}
.steps li{counter-increment:n}
.steps li::before{content:counter(n);font:var(--hw) var(--h2)/1 var(--disp)}
.steps li p{margin-top:8px}
`, v: {
    across: ["Across", "heading above; equal columns, 2px top line, CSS-counter number at h2 size over title and text; stacked under 860", `
.steps.across ol{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:24px;margin-top:56px}
.steps.across li{border-top:2px solid;padding-top:16px}
.steps.across li::before{display:block;margin-bottom:32px}
${stack}{.steps.across ol{grid-auto-flow:row;margin-top:32px}.steps.across li::before{margin-bottom:12px}}`],
    down: ["Down", "grid 1fr 2fr, gap 64: heading left; right, rows of number (80px column) and text under 1px lines", `
.steps.down .w{display:grid;grid-template-columns:1fr 2fr;gap:64px}
.steps.down li{display:grid;grid-template-columns:80px 1fr;padding:24px 0;border-top:1px solid var(--l)}
${stack}{.steps.down .w{grid-template-columns:1fr;gap:32px}.steps.down li{grid-template-columns:56px 1fr}}`] } },
  facts: { name: "Key numbers", list: { x: "00", h: "What it counts" }, css: `.facts .x{font:var(--hw) var(--h2)/1 var(--disp);letter-spacing:var(--ht)}
.facts li div:last-child{margin-top:8px}
`, v: {
    row: ["One row", "equal columns, no heading, number at h2 size over its label; 2 columns under 860", `
.facts.row{padding-block:calc(var(--pad)*.6)}
.facts.row ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:32px}
${small}{.facts.row ul{grid-template-columns:1fr 1fr}}`],
    big: ["First one huge", "first number at 2.2x h1 beside the rest stacked in a column (2fr 1fr); stacked under 860", `
.facts.big ul{display:grid;grid-template-columns:2fr 1fr;gap:32px 64px}
.facts.big li:first-child{grid-row:1/span 6;align-self:end}
.facts.big li:first-child .x{font-size:calc(var(--h1)*2.2);line-height:.85}
.facts.big li:not(:first-child){border-top:1px solid var(--l);padding-top:16px}
${stack}{.facts.big ul{grid-template-columns:1fr}.facts.big li:first-child{grid-row:auto}}`] } },
  faq: { name: "Questions", list: { h: "A question people ask?", p: "The answer, in a sentence or two." }, css: `.faq details{border-top:1px solid var(--l)}
.faq summary{cursor:pointer;padding:20px 0;font-weight:600;font-size:1.1em}
.faq details p{padding-bottom:24px}
`, v: {
    side: ["Heading left", "grid 1fr 2fr, gap 64; native details/summary rows under 1px lines, first one open", `
.faq.side .w{display:grid;grid-template-columns:1fr 2fr;gap:64px}
${stack}{.faq.side .w{grid-template-columns:1fr;gap:32px}}`],
    stack: ["Heading on top", "heading above; details/summary rows full width under 1px lines, first one open", ".faq.stack .g{margin-top:40px}"] } },
  contact: { name: "Visit or contact", list: { h: "Label", p: "Detail" }, css: `.contact .txt p{margin-top:20px}
.contact dl>div{display:grid;grid-template-columns:1fr 2fr;gap:16px;padding:16px 0;border-top:1px solid var(--l)}
.contact dt{color:var(--m)}
.contact dd{margin:0}
`, v: {
    details: ["Details list", "grid 1fr 1fr, gap 64: heading, text, button left; label | value rows right under 1px lines", `
.contact.details .w{display:grid;grid-template-columns:1fr 1fr;gap:64px}
${stack}{.contact.details .w{grid-template-columns:1fr;gap:32px}}`],
    photo: ["Details and image", "three columns 1fr 1fr 1fr, gap 48: text, 3:4 image, details; stacked under 860", `
.contact.photo .w{display:grid;grid-template-columns:repeat(3,1fr);gap:48px}
.contact.photo .pic{aspect-ratio:3/4}
.contact.photo dl>div{grid-template-columns:1fr;gap:2px}
${stack}{.contact.photo .w{grid-template-columns:1fr;gap:32px}.contact.photo .pic{aspect-ratio:4/3}}`] } },
  cta: { name: "Last call", css: "", v: {
    band: ["Side by side", "heading left, button right on one baseline row; wraps on phones", `
.cta.band .w{display:flex;justify-content:space-between;align-items:end;gap:32px;flex-wrap:wrap}
.cta.band h2{max-width:14em;flex:1 1 420px}
.cta .btn{font-size:1.15em}
.cta.band .acts{margin:0}
${small}{.cta.band h2{flex-basis:100%}}`],
    centre: ["Centred, large", "heading at h1 size, centred, button below", ".cta.centre{text-align:center}\n.cta.centre h2{font-size:var(--h1)}\n.cta.centre .acts{justify-content:center;margin-top:40px}"] } },
  footer: { name: "Footer", css: `.footer{padding-block:40px}
.footer .f{display:flex;flex-wrap:wrap;gap:12px 32px;justify-content:space-between}
.footer nav{display:flex;flex-wrap:wrap;gap:4px 24px}
.footer nav a{color:inherit;padding:10px 0}
.footer .f>p{padding:10px 0}
`, v: {
    line: ["One line", "small print left, links right, one wrapping row", ""],
    big: ["Giant name", "links and small print row, then the name in display type filling the full width", `
.footer.big .name{font:var(--hw) 60px/1 var(--disp);font-size:calc(min(100vw - 2*var(--side),var(--max))/var(--n)*var(--wf));letter-spacing:var(--ht);margin-top:56px;white-space:nowrap}
.footer.big{overflow:hidden}`] } }
};

/* ---------- html ---------- */
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const slugs = d => { const n = {}; return Object.fromEntries(d.sections.map(s => [s.id, s.type + ((n[s.type] = (n[s.type] || 0) + 1) > 1 ? "-" + n[s.type] : "")])); };
const target = (d, to) => d.sections.find(s => s.id === to) || d.sections.find(s => s.type === to);
const slugId = f => f.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "field";
const safeURL = u => /^(https?:\/\/|mailto:|tel:)/i.test(u || "") ? u : "";

/* Placeholder art drawn from the page's own palette; swapped out by real photos. */
function art(seed, kind) {
  const r = rng(seed), k = kind ?? seed % 12, a = ["var(--soft)", "var(--pop)", "var(--ink)", "var(--bg)"], f = (n, i) => `fill="${a[i % 4]}"`;
  let s = "";
  if (k === 0) { const y = 170 + r() * 60; s = `<path ${f(0, 0)} d="M0 0h400v400H0z"/><circle ${f(0, 1)} cx="${120 + r() * 160}" cy="${y - 30}" r="${62 + r() * 30}"/><path ${f(0, 2)} d="M0 ${y + 60}Q110 ${y - 40} 220 ${y + 50}T400 ${y}V400H0z"/><path ${f(0, 3)} d="M0 ${y + 130}Q140 ${y + 60} 260 ${y + 130}T400 ${y + 110}V400H0z"/>`; }
  if (k === 1) { s = `<path ${f(0, 1)} d="M0 0h400v400H0z"/>`; for (let i = 0; i < 4; i++) { const w = 340 - i * 84; s += `<path ${f(0, [0, 2, 3, 1][i])} d="M${200 - w / 2} 400V${60 + i * 42 + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V400z"/>`; } }
  if (k === 2) { s = `<path ${f(0, 0)} d="M0 0h400v400H0z"/>`; for (let i = 0; i < 16; i++) { const x = i % 4 * 100, y = (i >> 2) * 100, q = r() * 4 | 0, c = 1 + (r() * 3 | 0); s += `<path ${f(0, c)} transform="translate(${x} ${y}) rotate(${q * 90} 50 50)" d="${r() > .4 ? "M0 0h100A100 100 0 0 1 0 100z" : "M0 0h100L0 100z"}"/>`; } }
  if (k === 3) { s = `<path ${f(0, 2)} d="M0 0h400v400H0z"/><path ${f(0, 0)} d="M0 290h400v110H0z"/><ellipse ${f(0, 1)} cx="150" cy="290" rx="105" ry="22"/><path ${f(0, 3)} d="M52 232h196q-6 72-70 78h-56q-64-6-70-78z"/><path ${f(0, 1)} d="M282 310V170q0-22 16-32V96h26v42q16 10 16 32v140z"/><circle ${f(0, 1)} cx="112" cy="220" r="32"/><circle ${f(0, 0)} cx="168" cy="212" r="38"/>`; }
  if (k === 4) { s = `<path ${f(0, 3)} d="M0 0h400v400H0z"/>`; for (let i = 0; i < 5; i++) { const y = 60 + i * 70; s += `<path ${f(0, [0, 1, 2, 0, 1][i])} d="M0 ${y}C100 ${y - 60 + r() * 40} 180 ${y + 70} 400 ${y - 20 + r() * 40}V400H0z"/>`; } }
  if (k === 5) { s = `<path ${f(0, 0)} d="M0 0h400v400H0z"/><path stroke="var(--ink)" stroke-width="8" fill="none" d="M200 400C190 280 220 180 200 60"/>`; for (let i = 0; i < 6; i++) { const y = 350 - i * 50, z = i % 2 ? 1 : -1; s += `<path ${f(0, i % 3 ? 2 : 1)} d="M203 ${y}q${z * 40} ${-80} ${z * 140} ${-70}q${-z * 30} 80 ${-z * 140} 70z"/>`; } }
  if (k === 6) { s = `<path ${f(0, 0)} d="M0 0h400v400H0z"/>`; for (let i = 0; i < 64; i++) { const x = i % 8 * 50, y = (i >> 3) * 50, h = (x + y) / 50 % 2; s += `<path ${f(0, [1, 2, 3][(i * 7 + (i >> 3)) % 3])} d="M${x + (h ? 0 : 6)} ${y + (h ? 6 : 0)}h${h ? 50 : 38}v${h ? 38 : 50}h-${h ? 50 : 38}z"/>`; } }
  if (k === 7) { s = `<path ${f(0, 3)} d="M0 0h400v400H0z"/>`; const n = 8, cx = 200, cy = 170, q = 70 + r() * 16; s += `<path stroke="var(--ink)" stroke-width="9" fill="none" d="M200 190Q214 300 196 400"/><path ${f(0, 2)} d="M203 320q60-50 120-30q-40 56-120 40z"/>`; for (let i = 0; i < n; i++) s += `<ellipse ${f(0, i % 2)} cx="${cx}" cy="${cy - q}" rx="40" ry="66" transform="rotate(${i * 360 / n} ${cx} ${cy})"/>`; s += `<circle ${f(0, 2)} cx="${cx}" cy="${cy}" r="36"/>`; }
  if (k === 8) { const y = 150 + r() * 14; s = `<path ${f(0, 0)} d="M0 0h400v400H0z"/><path ${f(0, 3)} d="M0 300h400v100H0z"/><path ${f(0, 2)} d="M140 ${y - 34}h72l16 34h96a22 22 0 0 1 22 22v130a22 22 0 0 1-22 22H76a22 22 0 0 1-22-22V${y + 22}a22 22 0 0 1 22-22h48z"/><path ${f(0, 1)} d="M54 ${y + 40}h292v26H54z"/><circle ${f(0, 3)} cx="200" cy="${y + 92}" r="66"/><circle ${f(0, 2)} cx="200" cy="${y + 92}" r="52"/><circle ${f(0, 0)} cx="200" cy="${y + 92}" r="26"/><circle ${f(0, 3)} cx="318" cy="${y + 22}" r="9"/>`; }
  if (k === 9) { s = `<path ${f(0, 1)} d="M0 0h400v400H0z"/>`; for (let i = 0; i < 7; i++) { const x = i * 58, h = 110 + r() * 220; s += `<path ${f(0, [2, 0, 3][i % 3])} d="M${x} 400V${400 - h}l58 -40V400z"/>`; } }
  if (k === 10) { s = `<path ${f(0, 0)} d="M0 0h400v400H0z"/>`; for (let j = 0; j < 4; j++) { const y = 34 + j * 96, q = 26 + r() * 18; s += `<path stroke="var(--ink)" stroke-width="5" fill="none" d="M0 ${y}Q200 ${y + q * 2} 400 ${y}"/>`; for (let i = 0; i < 7; i++) { const x = 8 + i * 57, t = (x + 22) / 400, h = y + 4 * q * t * (1 - t); s += `<path ${f(0, [1, 2, 3][(i + j) % 3])} d="M${x} ${h}h44l-22 56z"/>`; } } }
  if (k === 11) { const x = 120 + r() * 40; s = `<path ${f(0, 0)} d="M0 0h400v400H0z"/><path ${f(0, 3)} d="M0 0h${x + 60}v300H0z"/><path ${f(0, 2)} d="M0 300h400v100H0z"/><path ${f(0, 1)} d="M${x} 300c-52-30-52-120 0-150v-26h70v26c52 30 52 120 0 150z"/><path stroke="var(--ink)" stroke-width="7" fill="none" d="M${x + 36} 126Q${x + 30} 60 ${x + 80} 28M${x + 36} 110Q${x + 20} 70 ${x - 20} 54"/><circle ${f(0, 1)} cx="${x + 86}" cy="28" r="17"/><circle ${f(0, 2)} cx="${x - 24}" cy="52" r="13"/><circle ${f(0, 0)} cx="${x + 170}" cy="270" r="30" stroke="var(--ink)" stroke-width="6"/>`; }
  return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s.replace(/\d+\.\d+/g, n => Math.round(n))}</svg>`;
}
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* edit=true adds the hooks the canvas needs; exports are clean. */
function sectionHTML(d, s, o = {}) {
  const ids = o.ids || slugs(d), t = s.t, E = o.edit, k = p => E ? ` data-e="${p}"` : "";
  const el = (tag, key, cls) => t[key] ? `<${tag}${cls ? ` class="${cls}"` : ""}${k("t." + key)}>${esc(t[key])}</${tag}>` : "";
  const li = (it, i, key, tag, cls) => it[key] ? `<${tag}${cls ? ` class="${cls}"` : ""}${k(`items.${i}.${key}`)}>${esc(it[key])}</${tag}>` : "";
  const pic = (key, seed, alt, flat, i = 0) => { const src = o.imgs?.[key]; return `<div class="pic${flat ? " flat" : ""}"${E ? ` data-p="${esc(key)}"` : ""}>${src ? `<img src="${esc(o.src ? o.src(key) : src)}" alt="${esc(alt || "")}">` : art(seed, s.art === undefined ? undefined : (s.art + i * 5) % 12)}</div>`; };
  const link = to => { const x = target(d, to); return x ? "#" + ids[x.id] : "#"; };
  const btn = (key, cls = "") => { if (!t[key]) return ""; const a = s.act?.[key] || {};
    const at = a.k === "form" ? `href="#${ids[s.id]}-${key}" data-open="${ids[s.id]}-${key}"` : `href="${esc(a.k === "url" ? safeURL(a.u) || "#" : a.k === "go" ? link(a.to) : "#")}"`;
    return `<a class="btn${cls}" ${at}${k("t." + key)}>${esc(t[key])}</a>`; };
  const acts = () => t.a || t.b ? `<div class="acts">${btn("a")}${btn("b", " b")}</div>` : "";
  const seed = s.seed || 1, P = f => pic(s.id, seed, t.title || t.text, f), items = s.items || [];
  const lis = f => items.map(f).join("\n");
  const links = () => `<nav aria-label="${s.type === "nav" ? "Main" : "Footer"}">${items.map((it, i) => `<a href="${esc(link(it.to))}"${k(`items.${i}.h`)}>${esc(it.h)}</a>`).join("")}</nav>`;
  const cyc = ["pop", "soft", "dark", "base"].filter(x => x !== s.tone);
  const other = s.tone === "base" ? "soft" : "base";
  let h = "";
  switch (s.type) {
    case "nav": h = `<div class="w">${`<a class="brand" href="#"${k("t.brand")}>${esc(t.brand)}</a>`}${links()}${btn("a")}</div>`; break;
    case "hero": {
      const h1 = el("h1", "title"), p = el("p", "body");
      h = s.v === "cover" ? `${P(1)}<div class="w"><div class="txt">${h1}${p}${acts()}</div></div>`
        : s.v === "poster" ? `<div class="w">${h1}<div class="sub">${p}${acts()}</div></div>`
        : s.v === "stack" ? `<div class="w"><div class="txt">${h1}<div class="sub">${p}${acts()}</div></div>${P(1)}</div>`
        : s.v === "duo" ? `<div class="w">${P()}${pic(s.id + ".2", seed + 5, t.title)}<div class="txt">${h1}${p}${acts()}</div></div>`
        : `<div class="w"><div class="txt">${h1}${p}${acts()}</div>${P(s.v === "strip" || s.v === "arch")}</div>`; break; }
    case "offer": h = `<div class="w">${el("h2", "title")}<ul>${lis((it, i) => `<li${s.v === "tiles" || s.v === "bento" ? ` class="${cyc[i % cyc.length]}"` : ""}>${s.v === "pictured" || s.v === "zigzag" ? pic(s.id + "." + it.id, seed + i * 7 + 1, it.h, 0, i) : ""}${li(it, i, "h", "h3")}${li(it, i, "p", "p", "mut")}</li>`)}</ul></div>`; break;
    case "feature": h = `<div class="w"><div class="txt">${el("h2", "title")}${el("p", "body")}${acts()}</div>${P(s.v === "bleed")}</div>`; break;
    case "gallery": h = `<div class="w">${el("h2", "title")}<div class="g n${items.length}">${lis((it, i) => `<figure>${pic(s.id + "." + it.id, seed + i * 7 + 1, it.h, 0, i)}${li(it, i, "h", "figcaption")}</figure>`)}</div></div>`; break;
    case "prices": h = `<div class="w">${el("h2", "title")}<ul${s.v === "receipt" ? ` class="${other}"` : ""}>${lis((it, i) => `<li>${li(it, i, "h", "h3")}${li(it, i, "x", "span", "x")}${li(it, i, "p", "p", "mut")}</li>`)}</ul></div>`; break;
    case "quote": h = `<div class="w"><div${s.v === "note" ? ` class="${other}"` : ""}>${el("blockquote", "text")}${el("p", "by", "by")}</div>${s.v === "photo" ? P() : ""}</div>`; break;
    case "steps": h = `<div class="w">${el("h2", "title")}<ol>${lis((it, i) => `<li><div>${li(it, i, "h", "h3")}${li(it, i, "p", "p", "mut")}</div></li>`)}</ol></div>`; break;
    case "facts": h = `<div class="w"><ul>${lis((it, i) => `<li>${li(it, i, "x", "div", "x")}${li(it, i, "h", "div", "mut")}</li>`)}</ul></div>`; break;
    case "faq": h = s.v === "open" ? `<div class="w">${el("h2", "title")}<div class="g">${lis((it, i) => `<div>${li(it, i, "h", "h3")}${li(it, i, "p", "p", "mut")}</div>`)}</div></div>` : `<div class="w">${el("h2", "title")}<div class="g">${lis((it, i) => `<details${E || i === 0 ? " open" : ""}>${li(it, i, "h", "summary")}${li(it, i, "p", "p", "mut")}</details>`)}</div></div>`; break;
    case "contact": h = `<div class="w">${s.v === "card" ? `<div class="${other}">` : ""}<div class="txt">${el("h2", "title")}${el("p", "body")}${acts()}</div>${s.v === "photo" ? P() : ""}<dl>${lis((it, i) => `<div>${li(it, i, "h", "dt")}${li(it, i, "p", "dd")}</div>`)}</dl>${s.v === "card" ? "</div>" : ""}</div>`; break;
    case "cta": h = `${s.v === "photo" ? P(1) : ""}<div class="w${s.v === "ticket" ? " " + other : ""}">${el("h2", "title")}${acts()}</div>`; break;
    case "footer": h = s.v === "columns" || s.v === "centre" ? `<div class="w"><div class="f"><div><div class="name"${k("t.brand")}>${esc(t.brand)}</div>${s.v === "columns" ? el("p", "small") : ""}</div>${links()}${s.v === "centre" ? el("p", "small") : ""}</div></div>` : `<div class="w"><div class="f">${el("p", "small")}${links()}</div>${s.v === "big" ? `<div class="name" style="--n:${wide(t.brand, TYPES[d.type][3])}"${k("t.brand")}>${esc(t.brand)}</div>` : ""}</div>`; break;
  }
  const tag = { nav: "header", footer: "footer" }[s.type] || "section";
  const forms = ["a", "b"].filter(x => t[x] && s.act?.[x]?.k === "form").map(x => formHTML(ids[s.id] + "-" + x, t[x], s.act[x].f)).join("");
  return `<${tag} id="${ids[s.id]}" class="${s.type} ${s.v} ${s.tone}${(s.pic || d.pic || "plain") === "plain" ? "" : " p-" + (s.pic || d.pic)}"${E ? ` data-s="${s.id}"` : ""}>${h}${forms}</${tag}>`;
}
/* rough width of a name in average letters, so the giant footer name fills the line in any typeface */
const wide = (n, up) => Math.max(3.4, [...n].reduce((a, c) => a + (/[mwMW]/.test(c) ? 1.55 : /[ijl.,'I |]/.test(c) ? .52 : /[ftr]/.test(c) && !up ? .72 : /[A-Z]/.test(c) && !up ? 1.24 : 1), 0)).toFixed(2);
const fieldsOf = f => (f || "Name, Email, Message").split(",").map(x => x.trim()).filter(Boolean).slice(0, 10);
function formHTML(id, title, f) {
  return `<dialog id="${id}" class="base" aria-label="${esc(title)}"><form method="dialog"><h3>${esc(title)}</h3>${fieldsOf(f).map(n => { const i = id + "-" + slugId(n), l = n.toLowerCase();
    const ty = /mail/.test(l) ? "email" : /phone|mobile|number to/.test(l) ? "tel" : /date/.test(l) ? "date" : /time/.test(l) ? "time" : /guest|how many|quantity/.test(l) ? "number" : "";
    return `<label for="${i}">${esc(n)}</label>` + (/message|notes|details/.test(l) ? `<textarea id="${i}" name="${i}" rows="3"></textarea>` : `<input id="${i}" name="${i}" type="${ty || "text"}">`); }).join("")}<div class="acts"><button class="btn" value="send">Send</button><button class="btn b" value="cancel" formnovalidate>Cancel</button></div></form></dialog>`;
}

/* ---------- css ---------- */
function tokens(d) {
  const c = d.color, ty = TYPES[d.type], sh = SHAPES[d.shape], sp = SPACES[d.space], lo = LOUDS[d.loud];
  const h = (px, min) => { const m = Math.round(px * ty[5]), n = Math.round(min * ty[5]); return `clamp(${n}px,${+(m / 12.8).toFixed(2)}vw,${m}px)`; };
  return { "--bg": c.bg, "--soft": c.soft, "--ink": c.ink, "--pop": c.pop, "--disp": `"${ty[0]}",${/Serif|News|Glo|Zilla|Capra|Bodoni|Cormorant|Abril|Yeseva/.test(ty[0]) ? "serif" : "sans-serif"}`, "--body": `"${ty[4]}",${/News|Zilla/.test(ty[4]) ? "serif" : "sans-serif"}`,
    "--hw": ty[1], "--ht": ty[2] + "em", "--h1": h(lo[1], 44), "--h2": h(lo[2], 32), "--h3": Math.round(22 * Math.sqrt(ty[5])) + "px",
    "--r": sh[1] + "px", "--rb": sh[2] + "px", "--pad": `clamp(${sp[2]}px,${(sp[1] / 12.8).toFixed(1)}vw,${sp[1]}px)`, "--side": "max(20px,5vw)", "--max": "1200px", "--wf": ty[6] };
}
function toneVars(c, t) {
  const b = { base: c.bg, soft: c.soft, dark: c.ink, pop: c.pop }[t], i = t === "base" || t === "soft" ? best(b, c.ink, ...(contrast(c.ink, b) < 4.5 ? [c.bg, "#000000", "#ffffff"] : [])) : best(b, ...(t === "dark" ? [c.bg] : [c.bg, c.ink]), ...(Math.max(contrast(c.bg, b), t === "dark" ? 0 : contrast(c.ink, b)) < 4.5 ? ["#000000", "#ffffff"] : []));
  let p = t === "pop" ? i : contrast(c.pop, b) >= 1.6 ? c.pop : i, o = best(p, c.bg, c.ink);
  if (contrast(o, p) < 4.5) o = best(p, "#000000", "#ffffff");
  return { "--b": b, "--i": i, "--m": quiet(i, b), "--l": mix(b, i, .24), "--k": mix(b, i, .09), "--p": p, "--o": o };
}
const decl = o => Object.entries(o).map(([k, v]) => k + ":" + v).join(";");
function css(d) {
  const upper = TYPES[d.type][3];
  const fin = (o, k) => o?.[k]?.[2] || "", used = {}; d.sections.forEach(s => (used[s.type] ||= new Set()).add(s.v));
  const form = d.sections.some(s => ["a", "b"].some(x => s.act?.[x]?.k === "form"));
  return `*{box-sizing:border-box;margin:0}
:root{${decl(tokens(d))}}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--ink);font:17px/1.55 var(--body);overflow-x:clip}
${Object.keys(TONES).map(t => `.${t}{${decl(toneVars(d.color, t))}}`).join("\n")}
section,header,footer{background:var(--b);color:var(--i);padding:var(--pad) var(--side)}
.w{max-width:var(--max);margin:auto}
.w>*,.txt>*{min-width:0}
h1,h2,h3{font-family:var(--disp);font-weight:var(--hw);letter-spacing:var(--ht);line-height:1.04;text-wrap:balance;overflow-wrap:break-word}
${upper ? "h1,h2,h3,.brand,.name,blockquote{text-transform:uppercase}\n" : ""}h1{font-size:var(--h1)}
h2{font-size:var(--h2)}
h3{font-size:var(--h3);line-height:1.2}
p{max-width:60ch;text-wrap:pretty}
ul,ol{list-style:none;padding:0}
.mut{color:var(--m)}
.btn{display:inline-block;padding:.8em 1.35em;border-radius:var(--rb);border:2px solid var(--p);background:var(--p);color:var(--o);font:600 1em/1.3 var(--body);text-decoration:none;cursor:pointer}
.btn.b{background:none;color:inherit;border-color:currentColor}
.btn:hover{text-decoration:underline;text-underline-offset:.25em}
:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
.pic{position:relative;overflow:hidden;border-radius:var(--r);background:var(--soft)}
.pic>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
${form ? `dialog{margin:auto;width:min(460px,92vw);border:0;border-radius:var(--r);background:var(--b);color:var(--i);padding:32px}
dialog::backdrop{background:rgb(0 0 0/.55)}
dialog label{display:block;margin:16px 0 6px;font-weight:600}
dialog input,dialog textarea{width:100%;font:inherit;color:inherit;background:none;border:1px solid var(--m);border-radius:min(var(--r),10px);padding:10px 12px}
` : ""}${Object.entries(used).map(([t, vs]) => (KINDS[t].css + "\n" + [...vs].map(v => KINDS[t].v[v][2]).join("\n"))).join("\n").replace(/\n{2,}/g, "\n").replace(/^\n/, "")}
${[fin(API.EDGES, d.edge), ...[...new Set(d.sections.map(s => s.pic || d.pic))].map(k => fin(API.PICS, k)), fin(API.PAPERS, d.paper), fin(API.BTNS, d.btn)].filter(Boolean).join("\n")}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`;
}
/* The canvas shows the same css; only the units and queries are pointed at the frame. */
const canvasCSS = d => css(d).replace(/@media \(max-width/g, "@container (max-width").replace(/(\d)vw/g, "$1cqw").replace(":root{", ".pg{").replace("html{scroll-behavior:smooth}\n", "").replace("body{", ".pg{").replace("overflow-x:clip", "overflow:clip");
const bodyHTML = (d, o) => { const ids = slugs(d); return d.sections.map(s => sectionHTML(d, s, { ...o, ids })).join("\n"); };
function page(d, imgs, src) {
  const b = bodyHTML(d, { imgs, src });
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(d.name)}</title>
<link rel="stylesheet" href="${esc(fontURL([d.type]))}">
<style>
${css(d)}
</style>
</head>
<body>
${b}
${b.includes("data-open") ? `<script>
document.addEventListener("click", e => {
  const a = e.target.closest("[data-open]");
  if (a) { e.preventDefault(); document.getElementById(a.dataset.open).showModal(); }
});
// Forms close on Send. Connect them to your backend here.
</script>
` : ""}</body>
</html>
`;
}

/* ---------- compact spec ---------- */
const STACKS = { html: "One HTML file and its CSS, no framework.", react: "React components with plain CSS or CSS modules, one component per section.", tailwind: "React and Tailwind; put the tokens in the theme.", next: "Next.js App Router with Tailwind; server components, next/font for the fonts.", mine: "Use this project's existing stack, router and component conventions." };
const q = s => '"' + String(s).replace(/"/g, "'") + '"';
function act(d, ids, a, key, id) { if (!a) return " -> ?"; const x = a.k === "go" && target(d, a.to);
  return a.k === "form" ? ` -> dialog form [${fieldsOf(a.f).join(", ")}]` : a.k === "url" && safeURL(a.u) ? " -> " + a.u : x ? " -> #" + ids[x.id] : " -> ?"; }
/* keyed lines, so an update can send only the lines that changed */
function specLines(d, imgs = {}) {
  const ids = slugs(d), T = tokens(d), L = [], ty = TYPES[d.type];
  L.push(["colour", `bg ${d.color.bg}, soft ${d.color.soft}, ink ${d.color.ink}, pop ${d.color.pop}`]);
  [...new Set(d.sections.flatMap(s => s.v === "tiles" || s.v === "bento" ? ["base", "soft", "dark", "pop"] : ["receipt", "note", "card", "ticket"].includes(s.v) ? [s.tone, s.tone === "base" ? "soft" : "base"] : [s.tone]))].forEach(t => { const v = toneVars(d.color, t); L.push(["tone " + t, `fill ${v["--b"]}, text ${v["--i"]}, quiet ${v["--m"]}, line ${v["--l"]}, button ${v["--p"]} on ${v["--o"]}`]); });
  L.push(["type", `headings ${ty[0]} ${ty[1]}, ${ty[2]}em${ty[3] ? ", uppercase" : ""}, line-height 1.04; h1 ${T["--h1"]}, h2 ${T["--h2"]}, h3 ${T["--h3"]}/1.2; body ${ty[4]} 17px/1.55, button text 600`]);
  L.push(["shape", `radius ${T["--r"]}, buttons ${T["--rb"]} with .8em 1.35em padding and 2px border; section padding ${T["--pad"]} by ${T["--side"]}; content max 1200px; body text max 60ch`]);
  const fin = [API.EDGES?.[d.edge]?.[1], API.PICS?.[d.pic]?.[1] && "pictures: " + API.PICS[d.pic][1], API.PAPERS?.[d.paper]?.[1], API.BTNS?.[d.btn]?.[1]].filter(Boolean); if (fin.length) L.push(["finish", fin.join("; ")]);
  d.sections.forEach((s, i) => {
    const t = s.t, V = KINDS[s.type].v[s.v], p = [];
    ["brand", "title", "text", "body", "by", "small"].forEach(k => { if (t[k] && !(k === "brand" && s.type === "footer" && s.v !== "big")) p.push((k === "title" ? (s.type === "hero" ? "h1 " : "h2 ") : "") + q(t[k])); });
    (s.items || []).forEach(it => { const x = (s.type === "nav" || s.type === "footer") && target(d, it.to); p.push("- " + (s.type === "facts" ? [it.x, it.h] : [it.h, it.p, it.x]).filter(Boolean).map(q).join(" | ") + (x ? " -> #" + ids[x.id] : "")); });
    ["a", "b"].forEach(k => { if (t[k]) p.push(`${k === "a" ? "button" : "outline button"} ${q(t[k])}${act(d, ids, s.act?.[k])}`); });
    const names = Object.keys(imgs).filter(k => k === s.id || k.startsWith(s.id + ".")).length;
    if (names) p.push(`${names} supplied photo${names > 1 ? "s" : ""}`);
    if (s.pic && s.pic !== d.pic) p.push("picture: " + (API.PICS?.[s.pic]?.[1] || "plain rectangle"));
    if (s.note) p.push("note: " + s.note);
    const list = p.filter(x => x[0] === "-"), rest = p.filter(x => x[0] !== "-");
    L.push(["#" + ids[s.id], `tone ${s.tone}${["receipt", "note", "card", "ticket"].includes(s.v) ? `, other tone ${s.tone === "base" ? "soft" : "base"}` : ["tiles", "bento"].includes(s.v) ? `, tiles in turn ${["pop", "soft", "dark", "base"].filter(x => x !== s.tone).join(", ")}` : ""}. ${KINDS[s.type].say ? KINDS[s.type].say + "; " : ""}${V[1]}.\n  ${rest.join("; ")}${list.length ? "\n  " + list.join("\n  ") : ""}`]);
  });
  return L;
}
const order = d => { const ids = slugs(d); return d.sections.map(s => ids[s.id]).join(", "); };
function prompt(d, stack, imgs) {
  return `Build this page exactly. The spec was drawn, not guessed: keep the order, words and values, and add nothing.
${STACKS[stack] || STACKS.html} Each section gets the id shown. Semantic HTML, visible focus, 44px tap targets. No image supplied: a flat shape in the palette, no stock photo.
If tracework-check.mjs is in the project, run it on the running page and fix only what it prints.

# ${d.name}
${specLines(d, imgs).map(([k, v]) => k + ": " + v).join("\n")}
`;
}
function delta(d, prev, imgs) {
  const now = specLines(d, imgs), was = new Map(prev.lines), keys = new Set(now.map(x => x[0]));
  const ch = now.filter(([k, v]) => was.get(k) !== v), gone = prev.lines.filter(([k]) => !keys.has(k) && k[0] === "#").map(x => x[0]), moved = order(d) !== prev.order;
  if (!ch.length && !gone.length && !moved) return "";
  return `Update the page you built. Change only this; leave everything else as it is.\n${moved ? "section order: " + order(d) + "\n" : ""}${gone.length ? "remove: " + gone.join(", ") + "\n" : ""}${ch.map(([k, v]) => { const w = was.get(k); if (!w) return (k[0] === "#" ? "add " : "") + k + ": " + v; const cut = x => { const l = x.split("\n").map(y => y.trim()); return [l[0], l.slice(1).filter(y => y[0] !== "-").join(" "), l.filter(y => y[0] === "-").join("\n  ")]; }, a = cut(v), b = cut(w);
    return k + ": " + a.map((x, i) => x === b[i] ? "" : i === 2 ? (x ? "items are now\n  " + x : "no items") : x || "no other text").filter(Boolean).join("\n  "); }).join("\n")}\n`;
}
const toks = s => Math.ceil(s.length / 4);

/* ---------- contract: where every word sits, in what type and colour ---------- */
/* Self-contained: also stringified into tracework-check.mjs and run in the built page. */
function measure(root) {
  root = root && root.querySelectorAll ? root : document;
  const top = root.host || root.documentElement, R = top.getBoundingClientRect(), W = R.width, out = [], n = s => s.replace(/\s+/g, " ").trim();
  const cv = (measure.c ||= document.createElement("canvas").getContext("2d", { willReadFrequently: true }));
  const hex = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return d[3] < 8 ? "" : "#" + [d[0], d[1], d[2]].map(v => v.toString(16).padStart(2, "0")).join(""); };
  for (const s of root.querySelectorAll("header[id],section[id],footer[id],main>[id],body>[id]")) {
    if (s.tagName === "DIALOG" || out.some(o => o.id === s.id)) continue;
    let e = s, bg = ""; while (e && e.nodeType === 1 && !(bg = hex(getComputedStyle(e).backgroundColor))) e = e.parentElement;
    const o = { id: s.id, bg: bg || "#ffffff", t: [], m: [] };
    for (const x of s.querySelectorAll("*")) {
      if (x.closest("dialog,svg,script,style")) continue;
      const tn = [...x.childNodes].filter(c => c.nodeType === 3 && c.data.trim());
      if (tn.length) { const g = document.createRange(); g.setStartBefore(tn[0]); g.setEndAfter(tn[tn.length - 1]); const r = g.getBoundingClientRect(), c = getComputedStyle(x), t = n(tn.map(c => c.data).join(" "));
        o.t.push(r.width ? { t, x: Math.round(r.left - R.left), y: Math.round(r.top - s.getBoundingClientRect().top), s: Math.round(parseFloat(c.fontSize) * 10) / 10, w: +c.fontWeight, c: hex(c.color), b: x.matches("a,button") ? hex(c.backgroundColor) : "", f: c.fontFamily.split(",")[0].replace(/["']/g, "").trim() } : { t }); }
    }
    for (const x of s.querySelectorAll("svg,img,video,picture,[role=img]")) { if (x.closest("dialog") || x.parentElement.closest("svg,picture")) continue; const r = x.getBoundingClientRect(); if (r.width > 80 && r.height > 80) o.m.push([r.left - R.left, r.width, r.height].map(Math.round)); }
    out.push(o);
  }
  return { w: Math.round(W), sw: root.host ? Math.round(W) : root.documentElement.scrollWidth, s: out };
}
function compare(want, got) {
  let n = 0, ok = 0; const f = [], at = "@" + want.w, chk = (c, m) => { n++; c ? ok++ : f.push(m); };
  const far = (a, b) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); if (!a || !b) return true; a = p(a); b = p(b); return Math.max(...a.map((v, i) => Math.abs(v - b[i]))) > 6; };
  const G = new Map(got.s.map(s => [s.id, s])), ids = want.s.map(s => s.id), have = got.s.map(s => s.id).filter(i => ids.includes(i));
  chk(have.join() === ids.filter(i => have.includes(i)).join(), `${at} section order is ${have.join(", ")}; want ${ids.join(", ")}`);
  chk(got.sw <= want.w + 1, `${at} page scrolls sideways (${got.sw}px wide)`);
  for (const s of want.s) {
    const g = G.get(s.id); if (!g) { n += s.t.length; chk(false, `${at} #${s.id} is missing`); continue; }
    chk(!far(s.bg, g.bg), `${at} #${s.id} background ${g.bg}; want ${s.bg}`);
    const pool = g.t.slice();
    for (const a of s.t) {
      const i = pool.findIndex(b => b.t.toLowerCase() === a.t.toLowerCase()), nm = `${at} #${s.id} "${a.t.length > 40 ? a.t.slice(0, 38) + "…" : a.t}"`;
      if (i < 0) { chk(false, nm + " is missing or reworded"); continue; } const b = pool.splice(i, 1)[0]; chk(true);
      if (a.x === undefined || b.x === undefined) continue;
      chk(Math.abs(a.x - b.x) <= 6 + want.w * .02, `${nm} starts at x ${b.x}; want ${a.x}`);
      chk(Math.abs(a.s - b.s) <= Math.max(1, a.s * .05), `${nm} is ${b.s}px; want ${a.s}px`);
      chk(!far(a.c, b.c), `${nm} colour ${b.c}; want ${a.c}`);
      if (a === s.t[0]) chk(Math.abs(a.y - b.y) <= 8 + a.y * .12, `${nm} sits ${b.y}px below the section top; want ${a.y}px`);
      if (a.b) chk(!far(a.b, b.b), `${nm} button fill ${b.b || "none"}; want ${a.b}`);
      chk(a.f.toLowerCase() === b.f.toLowerCase() || b.f.toLowerCase().replace(/[^a-z]/g, "").includes(a.f.toLowerCase().replace(/[^a-z]/g, "")), `${nm} font ${b.f}; want ${a.f}`);
      chk(Math.abs(a.w - b.w) < 150, `${nm} weight ${b.w}; want ${a.w}`);
    }
    s.m.forEach((m, i) => { const b = g.m[i]; chk(b && Math.abs(m[0] - b[0]) <= 6 + want.w * .02 && Math.abs(m[1] - b[1]) <= 8 + m[1] * .06 && Math.abs(m[2] - b[2]) <= 8 + m[2] * .12, `${at} #${s.id} image ${i + 1} ${b ? `x ${b[0]}, ${b[1]}x${b[2]}` : "missing"}; want x ${m[0]}, ${m[1]}x${m[2]}`); });
  }
  /* the same mistake in many places is one line to fix */
  const g = new Map(); f.forEach(m => { const k = m.replace(/^@\d+ #\S+ ".*?" (?=font|colour|button fill)/, ""); if (k === m) g.set(m, [m]); else g.set(k, [...(g.get(k) || []), m]); });
  return { n, ok, off: f.length, f: [...g].map(([k, m]) => m.length > 2 ? `${at} ${k} (${m.length} places)` : m).flat() };
}
const checkScript = (d, contract) => `// Tracework check for ${JSON.stringify(d.name)}
// npm i -D playwright && npx playwright install chromium
// node tracework-check.mjs http://localhost:3000   (or a path to an .html file)
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
const want = ${JSON.stringify(contract).replace(/</g, "\\u003c")};
const measure = ${measure.toString()};
const compare = ${compare.toString()};
const arg = process.argv[2] || "http://localhost:3000";
const url = /^https?:/.test(arg) ? arg : pathToFileURL(arg).href;
const browser = await chromium.launch();
let n = 0, ok = 0, f = [];
for (const w of want) {
  const page = await browser.newPage({ viewport: { width: w.w, height: 900 } });
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready.then(() => 0));
  const r = compare(w, await page.evaluate("(" + measure.toString() + ")()"));
  n += r.n; ok += r.ok; f.push(...r.f);
  await page.close();
}
await browser.close();
console.log(f.length ? \`\${ok}/\${n} match. Fix these:\\n\` + f.slice(0, 25).join("\\n") + (f.length > 25 ? \`\\n…and \${f.length - 25} more\` : "") : \`\${ok}/\${n} match. The page is what was drawn.\`);
process.exit(f.length ? 1 : 0);
`;

/* ---------- making and cleaning designs ---------- */
let c = 0; const uid = () => "s" + Date.now().toString(36).slice(-5) + (c++).toString(36);
const colorsOf = k => { const [, bg, soft, ink, pop] = PALETTES[k]; return { bg, soft, ink, pop }; };
const okId = x => typeof x === "string" && /^[a-z0-9]{1,20}$/i.test(x);
function clean(d) {
  const str = (x, n = 600) => typeof x === "string" ? x.slice(0, n) : "", has = (o, k, f) => Object.hasOwn(o, k) ? k : f, isHex = x => /^#[0-9a-f]{6}$/i.test(x);
  const color = { ...colorsOf("dagat") }; Object.keys(color).forEach(k => { if (isHex(d.color?.[k])) color[k] = d.color[k]; });
  if (!d.color && Object.hasOwn(PALETTES, d.palette)) Object.assign(color, colorsOf(d.palette));
  const seen = new Set();
  const sections = (Array.isArray(d.sections) ? d.sections : []).filter(s => s && Object.hasOwn(KINDS, s.type)).slice(0, 24).map((s, i) => {
    const K = KINDS[s.type]; let id = okId(s.id) ? s.id : uid(); if (seen.has(id)) id = uid(); seen.add(id);
    const o = { id, type: s.type, v: has(K.v, s.v, Object.keys(K.v)[0]), tone: has(TONES, s.tone, "base"), seed: Number.isInteger(s.seed) ? Math.abs(s.seed) : i * 5 + 3, t: {}, act: {} };
    ["brand", "title", "body", "text", "by", "small", "a", "b"].forEach(k => { const v = str(s.t?.[k]); if (v) o.t[k] = v; });
    if (s.type === "nav" || s.type === "footer") o.t.brand ||= str(d.name) || "Your name";
    if (K.list || s.type === "nav" || s.type === "footer") o.items = (Array.isArray(s.items) ? s.items : []).slice(0, 16).map(it => { const r = { id: okId(it?.id) ? it.id : uid() }; ["h", "p", "x", "to"].forEach(k => { const v = str(it?.[k]); if (v) r[k] = v; }); return r; });
    ["a", "b"].forEach(k => { const a = s.act?.[k]; if (a && ["go", "form", "url"].includes(a.k)) o.act[k] = { k: a.k, to: str(a.to, 40), f: str(a.f), u: str(a.u) }; });
    if (str(s.note)) o.note = str(s.note);
    if (API.PICS && Object.hasOwn(API.PICS, s.pic)) o.pic = s.pic;
    if (Number.isInteger(s.art) && s.art >= 0 && s.art < 12) o.art = s.art;
    return o;
  });
  return { tracework: 1, name: str(d.name, 80) || "Untitled page", color, type: has(TYPES, d.type, "young"), shape: has(SHAPES, d.shape, "soft"), space: has(SPACES, d.space, "roomy"), loud: has(LOUDS, d.loud, "clear"), edge: has(API.EDGES || {}, d.edge, "straight"), pic: has(API.PICS || {}, d.pic, "plain"), paper: has(API.PAPERS || {}, d.paper, "plain"), btn: has(API.BTNS || {}, d.btn, "solid"), sections };
}
const pick = (r, a) => a[r() * a.length | 0];
/* A new take on the same words. Locks keep colour, type, shape or layout as they are. */
function remix(d, seed, lock = {}) {
  const r = rng(seed), n = structuredClone(d), other = (o, cur) => pick(r, Object.keys(o).filter(k => k !== cur));
  if (!lock.colour) { let k; do k = pick(r, Object.keys(PALETTES)); while (PALETTES[k][1] === d.color.bg && PALETTES[k][4] === d.color.pop); n.color = colorsOf(k); }
  if (!lock.type) { n.type = other(TYPES, d.type); n.loud = pick(r, Object.keys(LOUDS)); }
  if (!lock.shape) { n.shape = pick(r, Object.keys(SHAPES)); n.space = pick(r, ["tight", "roomy", "roomy", "airy"]); const some = (o, k, p) => { n[k] = o && r() < p ? pick(r, Object.keys(o)) : Object.keys(o || { x: 0 })[0]; }; some(API.EDGES, "edge", .55); some(API.PICS, "pic", .6); some(API.PAPERS, "paper", .3); some(API.BTNS, "btn", .5); }
  if (!lock.layout) {
    let last = "base", pop = 0, dark = 0;
    n.sections.forEach((s, i) => {
      s.v = pick(r, Object.keys(KINDS[s.type].v)); s.seed = r() * 997 | 0; delete s.pic; delete s.art;
      const deck = ["base", "base", "soft", "soft"]; if (pop < 1) deck.push("pop", "pop"); if (dark < 1) deck.push("dark");
      let t = s.type === "nav" ? "base" : pick(r, deck.filter(x => x !== last || x === "base")); if (s.type === "hero" && r() < .35 && !pop) t = "pop";
      if (t === "pop") pop++; if (t === "dark") dark++; s.tone = last = t;
    });
    const nav = n.sections[0], he = n.sections[1]; if (nav?.type === "nav" && he?.type === "hero" && he.v !== "cover") nav.tone = he.tone;
  }
  return n;
}

/* ---------- review: craft problems and the habits that make pages look machine-made ---------- */
const HYPE = /\b(unlock|unleash|supercharge|seamless(ly)?|revolutioni[sz]e|next-gen|elevate|empower|game-?chang\w+|cutting-edge|effortless(ly)?|transform your)\b/i;
function review(d, extra = {}) {
  const out = [], bad = (m, fix, label, id) => out.push({ m, fix, label, id }), S = d.sections, ids = slugs(d), good = [];
  const by = (c, m) => { if (c) good.push(m); return !c; };
  const cr = Math.min(contrast(d.color.ink, d.color.bg), contrast(d.color.ink, d.color.soft));
  if (by(cr >= 4.5, "Text is readable on every background")) bad(`Main text contrast is ${cr.toFixed(1)}:1. It needs 4.5:1.`, x => { x.color.ink = best(x.color.bg, "#111418", "#FFFFFF"); }, "Fix the text colour");
  if (by(contrast(d.color.pop, d.color.bg) >= 1.6, "The accent stands out from the page")) bad("The accent is almost the page colour, so buttons fall back to the text colour.");
  const loose = []; S.forEach(s => ["a", "b"].forEach(k => { const a = s.act?.[k]; if (s.t[k] && !(a && (a.k === "form" || a.k === "url" && safeURL(a.u) || a.k === "go" && target(d, a.to)))) loose.push([s, k]); }));
  if (by(!loose.length, "Every button does something")) loose.slice(0, 4).forEach(([s, k]) => bad(`“${s.t[k]}” doesn't go anywhere yet.`, null, "Choose what it does", s.id));
  const words = S.flatMap(s => [...Object.values(s.t), ...(s.items || []).flatMap(i => [i.h, i.p])].filter(Boolean).map(t => [s, t])), hy = words.find(([, t]) => HYPE.test(t));
  if (by(!hy, "No empty sales words")) bad(`“${hy[1].match(HYPE)[0]}” is a word every generated page uses. Say what actually happens instead.`, null, "Show me", hy[0].id);
  const h1 = S.find(s => s.type === "hero"); if (by(!h1 || (h1.t.title || "").length <= 70, "The headline is short enough to read at a glance")) bad(`The headline is ${h1.t.title.length} characters. Under 70 reads in one look.`, null, "Show me", h1.id);
  const [hu, sa, li] = hsl(d.color.bg), [pu, ps] = hsl(d.color.pop), serif = /Serif|News|Gloock|Zilla|Capra/.test(TYPES[d.type][0]);
  const cream = hu > 25 && hu < 60 && li > .9 && sa > .05 && sa < .8 && serif && pu > 5 && pu < 30, purple = pu > 245 && pu < 285 && ps > .5 && li > .93;
  if (by(!cream && !purple, "The colours aren't a stock AI look")) bad(cream ? "Cream, a serif and rust is the most common generated look right now." : "Purple on white is a stock generated look.", x => { x.color = colorsOf(cream ? "dagat" : "jeepney"); }, "Try other colours");
  const cols = S.filter(s => ["columns", "across"].includes(s.v)); if (by(cols.length < 3, "Sections don't repeat the same three-column grid")) bad(`${cols.length} sections are equal columns. That rhythm is what makes a page feel templated.`, x => { const y = x.sections.find(s => s.id === cols[1].id); y.v = Object.keys(KINDS[y.type].v)[0]; }, "Vary one");
  let run = 1, mx = 1; S.forEach((s, i) => { run = i && s.tone === S[i - 1].tone ? run + 1 : 1; mx = Math.max(mx, run); });
  if (by(mx < 5, "Background colour changes give the page a rhythm")) bad(`${mx} sections in a row share one background.`, x => { let r = 0; x.sections.forEach((s, i) => { r = i && s.tone === x.sections[i - 1].tone ? r + 1 : 0; if (r === 2) { s.tone = s.tone === "soft" ? "base" : "soft"; r = 0; } }); }, "Add a tint");
  if (by(S.filter(s => s.tone === "pop").length <= 2, "The accent is used sparingly")) bad("More than two sections are filled with the accent, so nothing stands out.", x => { let n = 0; x.sections.forEach(s => { if (s.tone === "pop" && ++n > 1) s.tone = "soft"; }); }, "Keep one");
  if (extra.sample > 3) bad(`${extra.sample} lines are still sample copy. Your real words matter more than any style.`, null, "", ""); else good.push("The words are yours");
  return { bad: out, good };
}
const API = { finish() { if (Object.keys(PALETTES).length < 20) throw Error("library missing"); }, PALETTES, TYPES, SHAPES, SPACES, LOUDS, TONES, KINDS, STACKS, contrast, mix, hsl, hex, rgb, lum, best, esc, slugs, target, fontURL, sectionHTML, bodyHTML, css, canvasCSS, page, prompt, delta, specLines, order, toks, measure, compare, checkScript, clean, remix, review, uid, colorsOf, fieldsOf, safeURL, toneVars, wide };
return API;
})();
