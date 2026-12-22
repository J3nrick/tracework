<img src="brand/mark.svg" width="72" alt="Tracework logo">

# Tracework

**[Open Tracework](https://j3nrick.github.io/tracework/)**

Draw a web page in your browser. Hand it to an AI coding tool, or skip the AI and use the finished page. Then check that what was built is what you drew.

You trace the outline; the build fills it in.

![Tracework showing a café page with floating panels](docs/cover.png)

![Eight of the 28 looks, all showing the same café page](docs/looks.png)

## Use it

Use the link above, or download this folder and open `index.html`. There is no install, account or build step. Your page is saved in your browser.

1. **Pages**: start from one of twelve pages, or open a saved design.
2. **Click any words** on the page to change them. Arrow keys switch the layout of the selected section.
3. **Looks**: 28 complete directions for food, weddings, shops, services, tech, personal pages and events, shown on your own words. **Surprises** makes six more at random; keep the colour, type, shape or layout you like.
4. **Ideas**: click a section for specific things to try on it, each shown live. There are 59 layouts and 8 picture shapes behind them.
5. **Review**: fixes for unreadable text, dead buttons, empty sales words and stock AI looks.
6. **Hand off**:
   - **Prompt for your AI**: a compact spec. After the first copy, you can send only what changed.
   - **Finished page**: the same HTML and CSS the canvas draws.
   - **Check a build**: measures every word's position, size, font and colour at 1280 and 390 px.

## Check a running project

```bash
npm i -D playwright && npx playwright install chromium
node tracework-check.mjs http://localhost:3000
```

Download `tracework-check.mjs` from **Hand off, Check a build**. It contains the measurements of your design and prints only what doesn't match. It exits with 1 on a mismatch, so it also works in CI.

## Files

| File | What it does |
| --- | --- |
| `engine.js` | Design data to HTML, CSS, spec and measurements. Also loads in Node. |
| `looks.js` | The design library: looks, ideas, extra layouts, palettes, typefaces and finishes. |
| `icons.js` | Interface icons ([Phosphor](https://phosphoricons.com), MIT) and the section glyphs drawn for Tracework. |
| `brand/` | Logo files. |
| `tests/` | `npm install`, then `npm test`. |
| `starters.js` | The sample pages. |
| `app.js` | The editor. |
| `index.html` | Markup and editor styles. |

To add a layout, add one entry to `looks.js` (or `KINDS` in `engine.js`): a name, a one-line build note for the prompt, and its CSS. The canvas, takes, prompt, export and checker pick it up.

## Keys

Ctrl+K: search everything. R: surprise me. Left and right: change layout. Alt+Up and Alt+Down: move the section. Ctrl+Z: undo. Ctrl+D: duplicate. Delete: remove. Esc: deselect.

## Put it online

It is a static site. On Vercel, import this repository, or drag the folder onto [vercel.com/new](https://vercel.com/new). No build settings are needed.

## Limits

- Websites only: no dashboards or phone app screens yet.
- Forms open and validate nothing on a server. Connect them to your own backend.
- Token counts are estimates (four characters each).

Inspired by [layoutkit](https://github.com/Shiroe28/layoutkit-skill). Written from scratch; no code is shared.

MIT licence.
