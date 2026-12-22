/* The design library: extra palettes, typefaces, layouts and finishes, plus named looks and section ideas.
   Loaded after engine.js. Everything here also reaches the prompt, the export and the checker. */
{
const T = Tracework, K = T.KINDS, at = "@media (max-width:860px)", sm = "@media (max-width:560px)";

/* ---------- colours: name, page, tint, text, accent ---------- */
Object.assign(T.PALETTES, {
  karinderya: ["Karinderya", "#FFF8E1", "#FFD95A", "#3B1F0B", "#D7301F"], palengke: ["Palengke night", "#12261A", "#1D3A29", "#F3F7E8", "#FF5D8F"],
  brunch: ["Late brunch", "#FFF6F0", "#FFDCC7", "#3F2B56", "#D9497A"], garden: ["Garden", "#F5F8F1", "#D5E3CB", "#24382B", "#A8507A"],
  blacktie: ["Black tie", "#0F0F10", "#1E1E20", "#F4F1EA", "#C9A96A"], shore: ["Shoreline", "#F2FAFC", "#CDEBF2", "#14394A", "#F08A6B"],
  stills: ["Film stills", "#F3F3F1", "#DEDDD8", "#141414", "#8C1C13"], drop: ["Drop day", "#EDEDED", "#FFFFFF", "#0A0A0A", "#B6FF2E"],
  shelf: ["Quiet shelf", "#F6F5F2", "#E6E4DD", "#2C2B28", "#5B6F55"], candy: ["Candy counter", "#FFF0F7", "#FFC2DD", "#5A0F43", "#00A6A6"],
  ledger: ["Ledger", "#FFFFFF", "#E8EEF6", "#14253D", "#B08A2E"], van: ["Trade van", "#FFFFFF", "#FFE8D2", "#1D2733", "#F26A1B"],
  blueprint: ["Blueprint", "#0E2A5C", "#163A7A", "#EAF2FF", "#7FE0FF"], control: ["Control room", "#101418", "#1B2229", "#E3EAF0", "#59E0A0"],
  zine: ["Zine", "#FFFDF5", "#F2F25C", "#111111", "#FF3D7F"], fiesta: ["Fiesta", "#FFF4D6", "#FFC93C", "#2B0F54", "#E8175D"],
  gig: ["Gig poster", "#FF4F2E", "#E63E1F", "#1A0B08", "#FFE9D9"], race: ["Race day", "#F5F7FA", "#D9E4F2", "#0B1B33", "#FF3B30"]
});
Object.assign(T.TYPES, {
  bodoni: ["Bodoni Moda", 500, -.02, 0, "Jost", 1.02, 1.65], cormorant: ["Cormorant Garamond", 500, -.02, 0, "Mulish", 1.2, 1.77],
  archivob: ["Archivo Black", 400, -.03, 0, "Archivo", .88, 1.54], abril: ["Abril Fatface", 400, -.01, 0, "Karla", 1, 1.7],
  dmserif: ["DM Serif Display", 400, -.015, 0, "DM Sans", 1.04, 1.85], yeseva: ["Yeseva One", 400, -.01, 0, "Josefin Sans", .94, 1.61],
  lilita: ["Lilita One", 400, 0, 0, "Quicksand", 1.08, 1.71], spaceg: ["Space Grotesk", 600, -.04, 0, "Space Grotesk", .98, 1.85]
});

/* ---------- finishes: [name, build note, css] ---------- */
const edge = (h, mask) => `section,footer{--e:${h}px}
section{padding-bottom:calc(var(--pad) + var(--e))}
section+section,section+footer.footer{margin-top:calc(-1*var(--e));mask:${mask},linear-gradient(#000 0 0) 0 calc(var(--e) - 1px)/100% 100% no-repeat}
section+section{padding-top:calc(var(--pad) + var(--e))}
section+footer.footer{padding-top:calc(40px + var(--e))}`;
T.EDGES = {
  straight: ["Straight", "", ""],
  scallop: ["Scallops", "each section's top edge is a row of 40px scallops overlapping the section above", edge(20, "radial-gradient(circle at 50% 100%,#000 19.5px,#0000 20px) 50% 0/40px 20px repeat-x")],
  zigzag: ["Zigzag", "each section's top edge is a 32px zigzag overlapping the section above", edge(16, "conic-gradient(from 135deg at 50% 0,#000 90deg,#0000 0) 50% 0/32px 16px repeat-x")],
  curve: ["Curve", "each section's top edge is one wide 56px arc overlapping the section above", edge(56, "radial-gradient(50% 100% at 50% 100%,#000 99%,#0000) 0 0/100% 56px no-repeat")],
  slant: ["Slant", "each section's top edge slants 56px, high on the left, overlapping the section above", edge(56, "linear-gradient(to top right,#000 49.6%,#0000 50%) 0 0/100% 56px no-repeat")],
  tabs: ["Rounded tabs", "each section overlaps the one above by 40px with 40px rounded top corners", `section{padding-bottom:calc(var(--pad) + 40px)}\nsection+section,section+footer{margin-top:-40px;border-radius:40px 40px 0 0;position:relative}`]
};
const P = (k, css) => css.replace(/@/g, `.p-${k} .pic:not(.flat)`);
T.PICS = {
  plain: ["Plain", "", ""],
  arch: ["Arch", "arched top (fully rounded top corners)", P("arch", "@{border-radius:50vw 50vw var(--r) var(--r)}")],
  oval: ["Oval", "oval, border-radius 50%", P("oval", "@{border-radius:50%}")],
  leaf: ["Leaf", "two opposite corners rounded 35%", P("leaf", "@{border-radius:35% 0 35% 0}")],
  cut: ["Cut corners", "28px corners cut at 45 degrees", P("cut", "@{border-radius:0;clip-path:polygon(28px 0,calc(100% - 28px) 0,100% 28px,100% calc(100% - 28px),calc(100% - 28px) 100%,28px 100%,0 calc(100% - 28px),0 28px)}")],
  block: ["Colour block", "hard 14px offset block of the button colour behind, no blur", P("block", "@{box-shadow:14px 14px 0 var(--p)}")],
  tape: ["Taped print", "white 10px print border, tilted 2 degrees with a soft shadow", P("tape", "@{border:10px solid #fff;border-bottom-width:34px;border-radius:2px;rotate:-2deg;box-shadow:0 10px 24px rgb(0 0 0/.22)}") + "\n.p-tape figure:nth-child(even) .pic{rotate:1.6deg}"],
  line: ["Double line", "1px outline set 10px outside the picture", P("line", "@{outline:1px solid currentColor;outline-offset:10px}")]
};
T.PAPERS = {
  plain: ["Plain", "", ""],
  dots: ["Dots", "faint 1px dots every 22px on section backgrounds", "section,footer{background-image:radial-gradient(var(--k) 1.4px,#0000 1.9px);background-size:22px 22px}"],
  grid: ["Graph", "faint 1px grid every 32px on section backgrounds", "section,footer{background-image:linear-gradient(var(--k) 1px,#0000 1px),linear-gradient(90deg,var(--k) 1px,#0000 1px);background-size:32px 32px}"],
  stripe: ["Awning", "faint 40px vertical stripes on section backgrounds", "section,footer{background-image:repeating-linear-gradient(90deg,var(--k) 0 40px,#0000 40px 80px)}"]
};
T.BTNS = {
  solid: ["Solid", "", ""],
  stamp: ["Stamped", "buttons have a 2px text-colour border and a hard 4px 4px offset shadow", ".btn{border-color:var(--i);box-shadow:4px 4px 0 var(--i)}\n.btn:active{translate:4px 4px;box-shadow:none}"],
  lined: ["Outline", "main buttons are outlined in the text colour with no fill; second buttons are underlined text", ".btn{background:none;color:inherit;border-color:currentColor}\n.btn.b{border-color:transparent;padding-inline:0;text-decoration:underline;text-underline-offset:.3em}"]
};

/* ---------- more layouts ---------- */
const add = (k, v) => Object.assign(K[k].v, v);
add("nav", {
  centre: ["Name in the middle", "three columns: links left, brand centred, button right; brand first and centred under 860", `
.nav.centre .w{display:grid;grid-template-columns:1fr auto 1fr}
.nav.centre nav{order:-1}
.nav.centre .btn{justify-self:end}
${at}{.nav.centre .w{grid-template-columns:1fr auto}.nav.centre nav{order:3;grid-column:1/-1}}`],
  capsule: ["Capsule", "everything inside one outlined pill, 1.5px line, padding 8 8 8 24", `
.nav.capsule .w{border:1.5px solid var(--l);border-radius:40px;padding:8px 8px 8px 24px}
.nav.capsule nav{margin-left:auto}
.nav.capsule .btn{border-radius:40px}
${at}{.nav.capsule .w{padding:12px 12px 12px 20px;border-radius:28px}}`] });
add("hero", {
  arch: ["Chapel window", "everything centred; below the buttons a 520px wide arched image sits on the section's bottom edge", `
.hero.arch{padding-bottom:0;text-align:center}
.hero.arch p{margin-inline:auto}
.hero.arch h1{max-width:14em;margin:auto}
.hero.arch .acts{justify-content:center}
.hero.arch .pic{width:min(520px,100%);aspect-ratio:1/1.05;margin:64px auto 0;border-radius:50vw 50vw 0 0!important}`],
  frame: ["Magazine cover", "2:1 image first; the text sits in a section-coloured panel that cuts 96px into the image's bottom-left, max 760 wide, padding 36 48 0 0", `
.hero.frame .pic{aspect-ratio:2/1}
.hero.frame .w{display:flex;flex-direction:column-reverse}
.hero.frame .txt{background:var(--b);position:relative;z-index:1;margin-top:-96px;padding:36px 48px 0 0;max-width:760px}
${at}{.hero.frame .pic{aspect-ratio:4/3}.hero.frame .txt{margin-top:-40px;padding:24px 24px 0 0}}`],
  duo: ["Two portraits", "three columns 1fr 1.5fr 1fr, gap 48, h1 at 0.72x, text centred between two 3:4 images, the second 64px lower; under 860 text first, images side by side", `
.hero.duo .w{display:grid;grid-template-columns:1fr 1.5fr 1fr;gap:48px;align-items:center;text-align:center}
.hero.duo h1{font-size:calc(var(--h1)*.72)}
.hero.duo .pic{aspect-ratio:3/4}
.hero.duo .txt{order:1}
.hero.duo .pic+.pic{order:2;margin-top:64px}
.hero.duo p{margin-inline:auto}
.hero.duo .acts{justify-content:center}
${at}{.hero.duo .w{grid-template-columns:1fr 1fr;gap:32px 16px}.hero.duo .txt{order:-1;grid-column:1/-1}.hero.duo .pic+.pic{margin-top:32px}}`],
  strip: ["Tall strip", "h1 at 1.15x; a 26vw image fills the full height of the right edge; under 860 a 16:9 image on top", `
.hero.strip{padding:0}
.hero.strip .w{max-width:none;display:grid;grid-template-columns:1fr 26vw;min-height:640px}
.hero.strip .txt{padding:var(--pad) 64px var(--pad) var(--side);align-self:end}
.hero.strip h1{font-size:calc(var(--h1)*1.15)}
${at}{.hero.strip .w{grid-template-columns:1fr;min-height:0}.hero.strip .pic{order:-1;aspect-ratio:16/9}.hero.strip .txt{padding:40px var(--side) 56px}}`] });
add("offer", {
  bento: ["Uneven tiles", "3-column grid, gap 14, tiles filled with the listed tones in turn; first tile 2x2 with its title at h2 size, others 1x1 min-height 200; one column under 560", `
.offer.bento ul{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:48px}
.offer.bento li{background:var(--b);color:var(--i);border-radius:var(--r);padding:26px;min-height:200px;display:flex;flex-direction:column;justify-content:space-between;gap:16px}
.offer.bento li:first-child{grid-area:span 2/span 2}
.offer.bento li:first-child h3{font-size:var(--h2);line-height:1.05}
.offer.bento li:nth-child(4){grid-column:span 2}
.offer.bento li:nth-child(4):last-child,.offer.bento li:nth-child(6):last-child{grid-column:1/-1}
${at}{.offer.bento ul{grid-template-columns:1fr 1fr}.offer.bento li:nth-child(4){grid-column:auto}}
${sm}{.offer.bento ul{grid-template-columns:1fr}.offer.bento li,.offer.bento li:first-child{grid-area:auto;min-height:150px}}`],
  pictured: ["Picture columns", "heading above; equal columns, gap 24, each a 4:5 image over title and text; stacked 2-up under 860", `
.offer.pictured ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:40px 24px;margin-top:48px}
.offer.pictured .pic{aspect-ratio:4/5;margin-bottom:20px}
.offer.pictured li p{margin-top:6px}
${sm}{.offer.pictured ul{grid-template-columns:1fr 1fr;gap:28px 14px}}`],
  zigzag: ["Zigzag story", "heading above; each item is a row of 3:2 image and text (1fr 1fr, gap 56), sides swapping every row; stacked under 860", `
.offer.zigzag ul{display:grid;gap:56px;margin-top:56px}
.offer.zigzag li{display:grid;grid-template-columns:1fr 1fr;gap:4px 56px;align-items:center}
.offer.zigzag .pic{aspect-ratio:3/2;grid-row:1/span 2}
.offer.zigzag h3{align-self:end;font-size:calc(var(--h3)*1.4)}
.offer.zigzag li p{align-self:start}
.offer.zigzag li:nth-child(even) .pic{order:2;grid-column:2}
${at}{.offer.zigzag li,.offer.zigzag li:nth-child(even){grid-template-columns:1fr}.offer.zigzag li .pic,.offer.zigzag li:nth-child(even) .pic{order:0;grid-area:auto;margin-bottom:16px}}`] });
add("feature", {
  overlap: ["Overlapping card", "12-column grid: 16:10 image across columns 1-8, text panel in the section colour across 7-12 over it, bottom-aligned, padding 40 0 0 40; stacked under 860", `
.feature.overlap .w{display:grid;grid-template-columns:repeat(12,1fr);align-items:end}
.feature.overlap .pic{grid-area:1/1/2/9;aspect-ratio:16/10}
.feature.overlap .txt{grid-area:1/7/2/13;background:var(--b);padding:40px 0 0 40px;z-index:1;position:relative;margin-bottom:-24px}
${at}{.feature.overlap .w{display:block}.feature.overlap .txt{padding:0 0 32px;margin:0}}`],
  wide: ["Wide with notes", "21:9 image on top; below it heading left and text right (1fr 1fr, gap 64)", `
.feature.wide .w{display:flex;flex-direction:column-reverse;gap:40px}
.feature.wide .pic{aspect-ratio:21/9}
.feature.wide .txt{display:grid;grid-template-columns:1fr 1fr;gap:0 64px}
.feature.wide .txt p{margin-top:4px}
.feature.wide .acts{grid-column:2}
${at}{.feature.wide .txt{display:block}.feature.wide .txt p{margin-top:16px}.feature.wide .pic{aspect-ratio:4/3}}`] });
add("gallery", {
  stagger: ["Staggered", "heading above; equal columns, gap 20, 3:4 pictures, every second one 48px lower; 2 columns under 860", `
.gallery.stagger .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:20px;margin-top:48px}
.gallery.stagger .pic{aspect-ratio:3/4;flex:none}
.gallery.stagger figure:nth-child(even){margin-top:48px}
${at}{.gallery.stagger .g{grid-template-columns:1fr 1fr;gap:14px}.gallery.stagger figure:nth-child(even){margin-top:28px}}`],
  sheet: ["Contact sheet", "heading above; 3-column grid with 1px lines between cells, 3:2 pictures, 14px cell padding, small captions; 2 columns under 860", `
.gallery.sheet .g{display:grid;grid-template-columns:repeat(3,1fr);margin-top:48px;border:1px solid var(--l);border-width:1px 0 0 1px}
.gallery.sheet figure{padding:14px;border:1px solid var(--l);border-width:0 1px 1px 0}
.gallery.sheet .pic{aspect-ratio:3/2;flex:none;border-radius:0}
.gallery.sheet figcaption{font-size:.88em}
${at}{.gallery.sheet .g{grid-template-columns:1fr 1fr}.gallery.sheet figure{padding:8px}}`],
  lead: ["One big, rest small", "heading above; first picture 21:9 full width, the others in one row of equal 1:1 pictures, gap 14; 2 columns under 860", `
.gallery.lead .g{display:grid;grid-auto-columns:1fr;gap:14px;margin-top:48px}
.gallery.lead figure{grid-row:2}
.gallery.lead .pic{aspect-ratio:1;flex:none}
.gallery.lead figure:first-child{grid-area:1/1/2/-1}
.gallery.lead .n3 figure:first-child{grid-column:1/span 2}.gallery.lead .n4 figure:first-child{grid-column:1/span 3}.gallery.lead .n5 figure:first-child{grid-column:1/span 4}.gallery.lead .n6 figure:first-child{grid-column:1/span 5}
.gallery.lead figure:first-child .pic{aspect-ratio:21/9}
${at}{.gallery.lead .g{grid-template-columns:1fr 1fr}.gallery.lead .g figure{grid-area:auto}.gallery.lead .g figure:first-child{grid-column:1/-1}.gallery.lead figure:first-child .pic{aspect-ratio:3/2}}`] });
const lead = s => `
${s} li{display:grid;grid-template-columns:fit-content(70%) minmax(16px,1fr) auto;gap:2px 10px;align-items:baseline}
${s} li::after{content:"";grid-area:1/2;border-bottom:2px dotted var(--m);translate:0 -4px}
${s} .x{grid-area:1/3}
${s} li p{grid-area:2/1/3/-1}`;
add("prices", {
  board: ["Menu board", "heading centred above a 3px framed box with a second 1px line 8px inside, padding 48; items in 2 columns, gap 28 64, dotted leaders from title to price; one column under 860", `
.prices.board h2{text-align:center}
.prices.board ul{border:3px solid;outline:1px solid;outline-offset:-11px;margin-top:40px;padding:48px;display:grid;grid-template-columns:1fr 1fr;gap:28px 64px}${lead(".prices.board")}
${at}{.prices.board ul{grid-template-columns:minmax(0,1fr);padding:36px 26px}}`],
  receipt: ["Receipt", "heading beside a 460px paper card in the other tone, square corners, zigzag bottom edge, padding 36 32 52, dotted leaders from title to price; stacked under 860", `
.prices.receipt .w{display:grid;grid-template-columns:1fr minmax(0,460px);gap:48px;align-items:start}
.prices.receipt ul{background:var(--b);color:var(--i);padding:36px 32px 52px;display:grid;gap:20px;mask:linear-gradient(#000 0 0) 0 0/100% calc(100% - 13px) no-repeat,conic-gradient(from -45deg at 50% 100%,#000 90deg,#0000 0) 50% 100%/28px 14px repeat-x}${lead(".prices.receipt")}
.prices.receipt h3,.prices.receipt .x{font-size:1.1em}
${at}{.prices.receipt .w{grid-template-columns:minmax(0,1fr);gap:32px}}`] });
add("quote", {
  mark: ["Big quote mark", "grid 160px 1fr: a display-font quote mark at 2.4x h1 in the button colour, then the statement and name", `
.quote.mark .w{display:grid;grid-template-columns:160px 1fr}
.quote.mark .w::before{content:"\\201C";font:var(--hw) calc(var(--h1)*2.4)/.8 var(--disp);color:var(--p);height:.5em}
${at}{.quote.mark .w{grid-template-columns:1fr}.quote.mark .w::before{height:.42em}}`],
  note: ["Pinned note", "statement on a card in the other tone, max 820 wide, centred, padding 56, tilted -1.5 degrees with a soft shadow", `
.quote.note .w>div{background:var(--b);color:var(--i);max-width:820px;margin:auto;padding:56px;rotate:-1.5deg;box-shadow:0 14px 34px rgb(0 0 0/.16)}
${sm}{.quote.note .w>div{padding:32px 26px}}`] });
add("steps", {
  stairs: ["Stairs", "heading above; equal columns, each 44px lower than the last, 2px top line, number at h2 size; stacked under 860", `
.steps.stairs ol{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:24px;margin-top:48px}
.steps.stairs li{border-top:2px solid;padding-top:16px}
.steps.stairs li::before{display:block;margin-bottom:20px}
.steps.stairs li:nth-child(2){margin-top:44px}.steps.stairs li:nth-child(3){margin-top:88px}.steps.stairs li:nth-child(4){margin-top:132px}.steps.stairs li:nth-child(n+5){margin-top:176px}
${at}{.steps.stairs ol{grid-auto-flow:row}.steps.stairs li:nth-child(n){margin-top:0}}`],
  line: ["Timeline", "heading above; a 2px vertical line with a 44px numbered circle in the button colour for each step, text to its right, 40px apart", `
.steps.line ol{margin-top:48px;max-width:720px}
.steps.line li{position:relative;padding:8px 0 44px 76px}
.steps.line li::before{position:absolute;left:0;top:0;width:44px;height:44px;border-radius:50%;background:var(--p);color:var(--o);display:grid;place-items:center;font-size:20px;z-index:1}
.steps.line li:not(:last-child)::after{content:"";position:absolute;left:21px;top:0;bottom:0;border-left:2px solid var(--l)}
.steps.line li:last-child{padding-bottom:0}`] });
add("facts", { cells: ["Boxed cells", "bordered row of equal cells with 1px lines between, padding 32, number at h2 size over its label; 2 columns under 860", `
.facts.cells ul{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;border:1px solid var(--l)}
.facts.cells li{padding:32px;border-left:1px solid var(--l)}
.facts.cells li:first-child{border-left:0}
${at}{.facts.cells ul{grid-auto-flow:row;grid-template-columns:1fr 1fr}.facts.cells li{padding:20px;border:0;border-top:1px solid var(--l)}}`] });
add("faq", { open: ["All open", "heading above; every question and answer visible in 2 columns, gap 40 64, question as h3; one column under 860. No accordion", `
.faq.open .g{display:grid;grid-template-columns:1fr 1fr;gap:40px 64px;margin-top:48px}
.faq.open .g p{margin-top:10px}
${at}{.faq.open .g{grid-template-columns:1fr;gap:28px}}`] });
add("contact", {
  card: ["Notice card", "one card in the other tone, max 760 wide, centred, padding 56, centred text, details as label | value rows", `
.contact.card .w>div{background:var(--b);color:var(--i);max-width:760px;margin:auto;padding:56px;border-radius:var(--r);text-align:center}
.contact.card .txt p{margin-inline:auto}
.contact.card .acts{justify-content:center}
.contact.card dl{text-align:left;margin-top:36px}
${sm}{.contact.card .w>div{padding:32px 22px}}`],
  big: ["Large details", "heading, text and button in one row; below, details in equal columns with values in the heading font at h3 size, 2px top line", `
.contact.big .txt{display:grid;grid-template-columns:1.4fr 1fr;gap:0 64px;align-items:end}
.contact.big .txt .acts{grid-column:1}
.contact.big dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:32px 24px;margin-top:64px}
.contact.big dl>div{display:block;border-top:2px solid}
.contact.big dd{font:var(--hw) var(--h3)/1.25 var(--disp);margin-top:8px}
${at}{.contact.big .txt{display:block}.contact.big dl{margin-top:40px}}`] });
add("cta", {
  ticket: ["Ticket", "a ticket in the other tone across the content width, padding 48 56, 20px half-circle notches at both side middles, dashed line before the button; stacked under 860", `
.cta.ticket .w{background:var(--b);color:var(--i);padding:48px 56px;display:grid;grid-template-columns:1fr auto;gap:48px;align-items:center;mask:radial-gradient(circle at 0 50%,#0000 19.5px,#000 20px) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% 50%,#0000 19.5px,#000 20px) 100% 0/51% 100% no-repeat}
.cta.ticket .acts{margin:0;padding:32px 0 32px 48px;border-left:2px dashed var(--m)}
${at}{.cta.ticket .w{grid-template-columns:1fr;gap:28px;padding:36px 34px}.cta.ticket .acts{border-left:0;border-top:2px dashed var(--m);padding:28px 0 0}}`],
  photo: ["Over a photo", "edge-to-edge image, min-height 520, with a centred section-coloured panel, max 620, padding 56; under 860 image 4:3 then panel", `
.cta.photo{position:relative;display:grid;place-items:center;min-height:520px}
.cta.photo .pic{position:absolute;inset:0;border-radius:0}
.cta.photo .w{position:relative;background:var(--b);max-width:620px;padding:56px;text-align:center}
.cta.photo .acts{justify-content:center}
${at}{.cta.photo{display:block;padding:0;min-height:0}.cta.photo .pic{position:relative;aspect-ratio:4/3}.cta.photo .w{padding:40px var(--side) 56px}}`] });
add("footer", {
  columns: ["Name and links", "brand at h2 size and small print left, links in one right-hand column", `
.footer.columns .f{align-items:start}
.footer.columns .name{font:var(--hw) var(--h2)/1.05 var(--disp);letter-spacing:var(--ht)}
.footer.columns nav{flex-direction:column;min-width:200px}`],
  centre: ["Centred sign-off", "brand at h2 size, then links, then small print, all centred", `
.footer.centre{text-align:center;padding-block:64px}
.footer.centre .name{font:var(--hw) var(--h2)/1.05 var(--disp);letter-spacing:var(--ht)}
.footer.centre .f{flex-direction:column;align-items:center}
.footer.centre nav{justify-content:center}
.footer.centre .f>p{order:3}`] });

/* ---------- looks: complete art directions, by the kind of page they suit ----------
   tones: one letter per section after the top bar (b page, s tint, d inverted, p accent); repeats, last letter is the footer */
const L = (name, group, why, c, type, shape, space, loud, f, tones, v, art) => ({ name, group, why, c, type, shape, space, loud, ...f, tones, v, art });
T.LOOKS = {
  board: L("Karinderya board", "Food", "Hand-painted signage and a framed menu.", "karinderya", "lilita", "soft", "tight", "loud", { edge: "scallop", btn: "stamp" }, "sbpbsd", { nav: "left", hero: "split", prices: "board", offer: "bento", gallery: "lead", quote: "note", contact: "card", footer: "centre", cta: "ticket" }, [3, 11]),
  market: L("Night market", "Food", "Dark stalls, neon pink, big appetite.", "palengke", "shoulders", "square", "tight", "loud", { edge: "zigzag", pic: "block" }, "bsbdpb", { nav: "bar", hero: "cover", prices: "lines", offer: "tiles", gallery: "strip", quote: "large", contact: "big", footer: "big" }, [3, 6]),
  brunch: L("Slow brunch", "Food", "Soft arches and a menu you can linger over.", "brunch", "yeseva", "round", "airy", "clear", { edge: "curve", pic: "arch" }, "sbspbd", { nav: "centre", hero: "arch", prices: "columns", offer: "pictured", gallery: "stagger", quote: "large", contact: "photo", footer: "centre" }, [7, 11]),
  receipt: L("Corner bakery", "Food", "Prices on a till receipt, checked tiles.", "shore", "caprasimo", "soft", "roomy", "clear", { paper: "stripe", btn: "stamp" }, "bspbsd", { nav: "bar", hero: "frame", prices: "receipt", offer: "rows", gallery: "mosaic", quote: "mark", contact: "details", footer: "columns", cta: "ticket" }, [3, 2]),
  vows: L("Garden vows", "Weddings", "Leaves, ovals and a gentle serif.", "garden", "cormorant", "round", "airy", "loud", { pic: "oval", btn: "lined" }, "bsbspd", { nav: "centre", hero: "duo", prices: "lines", offer: "zigzag", gallery: "stagger", quote: "large", contact: "card", footer: "centre", cta: "centre", steps: "line", faq: "open" }, [5, 7]),
  blacktie: L("Black tie", "Weddings", "Ink, gold hairlines and formal spacing.", "blacktie", "bodoni", "square", "airy", "loud", { pic: "line", btn: "lined" }, "bbsbbd", { nav: "centre", hero: "arch", prices: "columns", offer: "index", gallery: "lead", quote: "large", contact: "big", footer: "centre", cta: "centre", steps: "across", faq: "side" }, [1, 9]),
  beach: L("Beach ceremony", "Weddings", "Salt air, coral and curved shorelines.", "shore", "yeseva", "pill", "airy", "clear", { edge: "curve", pic: "leaf" }, "sbpbsd", { nav: "capsule", hero: "arch", prices: "lines", offer: "pictured", gallery: "strip", quote: "photo", contact: "photo", footer: "line", cta: "photo", steps: "line" }, [4, 0]),
  stills: L("Film stills", "Weddings", "A contact sheet for people who shoot.", "stills", "news", "square", "roomy", "quiet", { btn: "lined" }, "bbdbbd", { nav: "left", hero: "stack", prices: "lines", offer: "index", gallery: "sheet", quote: "large", contact: "details", footer: "line", cta: "band", feature: "wide", faq: "side" }, [8, 0]),
  stall: L("Weaver's stall", "Shops", "Woven pattern, warm hands, small batches.", "manila", "zilla", "square", "roomy", "clear", { pic: "cut", paper: "grid" }, "sbpbsd", { nav: "bar", hero: "split", prices: "lines", offer: "zigzag", gallery: "mosaic", quote: "mark", contact: "details", footer: "columns", feature: "overlap" }, [6, 2]),
  drop: L("Drop day", "Shops", "Streetwear black, white and one loud green.", "drop", "archivob", "square", "tight", "loud", { btn: "stamp" }, "psbdsd", { nav: "left", hero: "strip", prices: "columns", offer: "bento", gallery: "strip", quote: "large", contact: "big", footer: "big", feature: "bleed", cta: "band", faq: "open" }, [9, 10]),
  shelf: L("Quiet shelf", "Shops", "Lots of air, small type, one thing at a time.", "shelf", "familjen", "square", "airy", "quiet", { btn: "lined" }, "bbsbbs", { nav: "centre", hero: "frame", prices: "lines", offer: "pictured", gallery: "stagger", quote: "large", contact: "details", footer: "line", feature: "wide", faq: "side" }, [11, 3]),
  candy: L("Candy counter", "Shops", "Rounded, sweet and a little silly.", "candy", "bagel", "pill", "roomy", "loud", { edge: "scallop", pic: "leaf" }, "sbpbsd", { nav: "capsule", hero: "split", prices: "columns", offer: "bento", gallery: "mosaic", quote: "note", contact: "card", footer: "big", feature: "right", cta: "ticket" }, [10, 7]),
  desk: L("Front desk", "Services", "Clear, friendly, answers first.", "sampaguita", "schibsted", "soft", "roomy", "clear", {}, "sbbdsb", { nav: "bar", hero: "split", prices: "lines", offer: "rows", gallery: "mosaic", quote: "photo", contact: "details", footer: "columns", steps: "line", faq: "side", cta: "band", facts: "cells" }, [5, 1]),
  coat: L("White coat", "Services", "Clean clinic white with a calm blue-green.", "halohalo", "dmserif", "round", "roomy", "clear", { edge: "tabs" }, "dbsbpb", { nav: "capsule", hero: "split", prices: "columns", offer: "columns", gallery: "stagger", quote: "large", contact: "photo", footer: "line", steps: "stairs", faq: "open", cta: "centre", facts: "row" }, [4, 7]),
  ledger: L("Ledger", "Services", "Ruled lines and gold for law and accounts.", "ledger", "gloock", "square", "roomy", "clear", { pic: "line", btn: "lined" }, "bsbdbd", { nav: "bar", hero: "poster", prices: "board", offer: "index", gallery: "sheet", quote: "mark", contact: "big", footer: "columns", steps: "down", faq: "side", cta: "band", facts: "cells" }, [9, 1]),
  van: L("Trade van", "Services", "Big, plain and easy to call. For trades.", "van", "anton", "soft", "tight", "loud", { edge: "slant", btn: "stamp" }, "dbpbsd", { nav: "left", hero: "strip", prices: "lines", offer: "tiles", gallery: "lead", quote: "large", contact: "big", footer: "big", steps: "across", faq: "open", cta: "ticket", facts: "row" }, [9, 6]),
  notes: L("Release notes", "Tech", "Black on white, tight type, one blue.", "concrete", "spaceg", "square", "roomy", "clear", {}, "bbsbdb", { nav: "bar", hero: "poster", prices: "columns", offer: "index", gallery: "sheet", quote: "large", contact: "details", footer: "line", steps: "down", faq: "side", cta: "band", feature: "wide", facts: "cells" }, [8, 2]),
  blueprint: L("Blueprint", "Tech", "Drafting blue with a working grid.", "blueprint", "spaceg", "square", "roomy", "clear", { paper: "grid", btn: "lined", pic: "cut" }, "bbsbpb", { nav: "bar", hero: "split", prices: "board", offer: "columns", gallery: "sheet", quote: "large", contact: "big", footer: "columns", steps: "stairs", faq: "open", cta: "ticket", facts: "cells", feature: "overlap" }, [9, 8]),
  friendly: L("Friendly app", "Tech", "Round, bright and never intimidating.", "jeepney", "unbounded", "pill", "roomy", "clear", { edge: "tabs", pic: "block" }, "sbpbsd", { nav: "capsule", hero: "duo", prices: "columns", offer: "bento", gallery: "strip", quote: "note", contact: "card", footer: "big", steps: "stairs", faq: "stack", cta: "centre", facts: "row" }, [2, 10]),
  control: L("Control room", "Tech", "Dark console, signal green, dense facts.", "control", "familjen", "soft", "tight", "clear", { paper: "dots" }, "bsbbdb", { nav: "left", hero: "stack", prices: "columns", offer: "bento", gallery: "lead", quote: "mark", contact: "details", footer: "line", steps: "line", faq: "open", cta: "band", facts: "big", feature: "right" }, [8, 9]),
  wall: L("Wall text", "Personal", "A museum label beside very large words.", "stills", "familjen", "square", "airy", "loud", { btn: "lined" }, "bbbsbd", { nav: "left", hero: "poster", prices: "lines", offer: "rows", gallery: "lead", quote: "large", contact: "details", footer: "line", feature: "left", cta: "centre", facts: "row" }, [11, 0]),
  zine: L("Zine", "Personal", "Photocopied, taped down, proudly rough.", "zine", "archivob", "square", "tight", "loud", { edge: "zigzag", pic: "tape", paper: "dots", btn: "stamp" }, "sbpbsd", { nav: "bar", hero: "split", prices: "receipt", offer: "tiles", gallery: "stagger", quote: "note", contact: "card", footer: "big", feature: "left", cta: "ticket", steps: "stairs", facts: "big" }, [10, 6]),
  card: L("Business card", "Personal", "Everything you need, nothing you don't.", "ledger", "schibsted", "soft", "tight", "quiet", {}, "bbbbsb", { nav: "bar", hero: "frame", prices: "lines", offer: "rows", gallery: "mosaic", quote: "photo", contact: "details", footer: "line", feature: "right", cta: "band", facts: "cells" }, [1, 11]),
  studio: L("Studio desk", "Personal", "Warm dark room, prints on the table.", "blackout", "abril", "soft", "roomy", "loud", { pic: "tape" }, "bsbpbd", { nav: "centre", hero: "duo", prices: "columns", offer: "zigzag", gallery: "strip", quote: "mark", contact: "big", footer: "centre", feature: "overlap", cta: "photo", facts: "row" }, [8, 3]),
  gig: L("Gig poster", "Events", "One hot colour and type you can read across the street.", "gig", "anton", "square", "tight", "loud", { edge: "slant" }, "bdbpsd", { nav: "left", hero: "poster", prices: "board", offer: "index", gallery: "strip", quote: "large", contact: "big", footer: "big", steps: "across", cta: "ticket", facts: "big", faq: "open" }, [10, 9]),
  fiesta: L("Fiesta", "Events", "Banderitas, brass band, everyone invited.", "fiesta", "bagel", "round", "roomy", "loud", { edge: "zigzag", pic: "arch", btn: "stamp" }, "sbpbsd", { nav: "centre", hero: "arch", prices: "board", offer: "bento", gallery: "mosaic", quote: "note", contact: "card", footer: "centre", steps: "line", cta: "ticket", facts: "row", faq: "stack" }, [6, 7]),
  opening: L("Gallery opening", "Events", "Quiet invitation, one image, a date.", "shelf", "bodoni", "square", "airy", "clear", { pic: "line", btn: "lined" }, "bbsbbd", { nav: "centre", hero: "frame", prices: "lines", offer: "rows", gallery: "stagger", quote: "large", contact: "big", footer: "centre", steps: "down", cta: "centre", facts: "cells", faq: "side" }, [11, 1]),
  race: L("Race day", "Events", "Fast slants, bib numbers, clear times.", "race", "archivob", "soft", "tight", "loud", { edge: "slant", pic: "cut" }, "dbspbd", { nav: "bar", hero: "cover", prices: "columns", offer: "tiles", gallery: "lead", quote: "large", contact: "big", footer: "big", steps: "stairs", cta: "band", facts: "big", faq: "open" }, [9, 4])
};
const letter = { b: "base", s: "soft", d: "dark", p: "pop" };
T.applyLook = (d, id, lock = {}) => {
  const l = T.LOOKS[id], n = structuredClone(d);
  if (!lock.colour) n.color = T.colorsOf(l.c);
  if (!lock.type) { n.type = l.type; n.loud = l.loud; }
  if (!lock.shape) Object.assign(n, { shape: l.shape, space: l.space, edge: l.edge || "straight", pic: l.pic || "plain", paper: l.paper || "plain", btn: l.btn || "solid" });
  if (!lock.layout) { let i = 0; n.sections.forEach((s, j) => {
    if (l.v[s.type]) s.v = l.v[s.type]; delete s.pic; s.art = l.art[j % 2]; s.seed = j * 7 + 3;
    s.tone = s.type === "nav" ? "base" : s.type === "footer" ? letter[l.tones.at(-1)] : letter[l.tones[i++ % (l.tones.length - 1)]]; });
    const [a, b] = n.sections; if (a?.type === "nav" && b?.type === "hero" && b.v !== "cover") a.tone = b.tone; }
  return n;
};

/* ---------- ideas: specific things to try on one section ---------- */
T.IDEAS = {
  nav: [["Put the name in the middle", "Feels like a shopfront. Good for restaurants and weddings.", { v: "centre" }], ["Wrap it in a capsule", "Friendly and modern, floats above the page.", { v: "capsule" }], ["Make it a solid band", "Anchors a page that has a lot going on.", { v: "bar", tone: "dark" }]],
  hero: [["Let one photo do the talking", "Use it when you have a single strong picture.", { v: "cover" }], ["Frame it like a chapel window", "Soft and formal. Lovely for weddings and cafés.", { v: "arch", tone: "soft" }], ["Turn the headline into a poster", "No photo needed, just a sentence worth reading.", { v: "poster", tone: "pop" }], ["Two portraits, one line", "Couples, teams, before and after.", { v: "duo" }], ["Cut the words into the picture", "Looks like a magazine cover.", { v: "frame" }], ["Tape a print beside the headline", "Handmade and personal.", { v: "split", pic: "tape" }], ["Show just a slice of the place", "Words lead, the picture sets the mood.", { v: "strip", tone: "dark" }], ["Give the photo a hard colour block", "Bold without adding anything new.", { v: "split", pic: "block", tone: "soft" }]],
  offer: [["Make one thing the star", "The first item gets four times the space.", { v: "bento" }], ["Show it, don't list it", "A picture above every item.", { v: "pictured" }], ["Tell it as a walk-through", "Picture and words swap sides as people scroll.", { v: "zigzag" }], ["Let the names be huge", "Works when the names alone sell it.", { v: "index", tone: "dark" }], ["Keep it calm and readable", "Simple rows people can scan in seconds.", { v: "rows" }]],
  feature: [["Slide the text over the photo", "Adds depth to a flat page.", { v: "overlap" }], ["Go wide, then explain", "A panorama first, two short columns after.", { v: "wide" }], ["Split the screen in half", "Strong pause between busy sections.", { v: "bleed", tone: "pop" }], ["Round it like a leaf", "Softens a page of straight edges.", { v: "right", pic: "leaf" }]],
  gallery: [["Lay out a contact sheet", "Every frame equal, the way photographers choose.", { v: "sheet" }], ["Let them run off the edge", "Invites a swipe on phones.", { v: "strip", tone: "dark" }], ["One hero, small friends", "Lead with your best picture.", { v: "lead" }], ["Stagger the columns", "Relaxed, like prints on a wall.", { v: "stagger" }], ["Tape them down", "A scrapbook feel for events and families.", { v: "stagger", pic: "tape" }]],
  prices: [["Frame it like a menu board", "Dotted lines lead the eye to the price.", { v: "board" }], ["Print it on a receipt", "Small, funny and very easy to read.", { v: "receipt", tone: "pop" }], ["Compare side by side", "Best for two to four packages.", { v: "columns" }], ["Put it on the dark page", "Gives prices their own quiet moment.", { v: "lines", tone: "dark" }]],
  quote: [["Pin it like a note", "Feels personally written.", { v: "note", tone: "soft" }], ["Open with a giant quote mark", "Decoration that means something.", { v: "mark" }], ["Fill the screen with your accent", "One line, impossible to miss.", { v: "large", tone: "pop" }], ["Add the person's face", "Words are trusted more with someone behind them.", { v: "photo", pic: "oval" }]],
  steps: [["Walk down the stairs", "Shows progress without a single arrow.", { v: "stairs" }], ["Draw a timeline", "Good for wedding days and project schedules.", { v: "line" }], ["Go large and vertical", "Easy to follow on a phone.", { v: "down", tone: "soft" }]],
  facts: [["Make one number enormous", "Lead with the one people will repeat.", { v: "big", tone: "pop" }], ["Box them like a scoreboard", "Tidy for three or more numbers.", { v: "cells" }], ["Keep one slim row", "A quick breath between sections.", { v: "row", tone: "dark" }]],
  faq: [["Show every answer", "People skim faster when nothing is hidden.", { v: "open" }], ["Heading beside the questions", "Uses the width well on desktop.", { v: "side", tone: "soft" }]],
  contact: [["Post it as a notice", "Everything on one card, easy to screenshot.", { v: "card" }], ["Write the details big", "Address and hours readable at arm's length.", { v: "big" }], ["Show the place", "A photo helps people recognise the door.", { v: "photo", pic: "arch" }]],
  cta: [["Hand them a ticket", "Great for bookings, events and offers.", { v: "ticket" }], ["Ask over a photo", "End on a feeling, then the button.", { v: "photo" }], ["One line, centre stage", "Nothing else to click.", { v: "centre", tone: "pop" }]],
  footer: [["Sign off with a giant name", "The last thing people see is who you are.", { v: "big", tone: "dark" }], ["End quietly in the middle", "Good for invitations.", { v: "centre" }], ["Give the links a home", "Name on one side, links on the other.", { v: "columns" }]]
};
T.finish();
}
