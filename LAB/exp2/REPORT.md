# Experiment 2 Report

## Objective

Create web pages that use all three types of Cascading Style Sheets (external, internal and inline), and use them to practise CSS selectors, the box model, Flexbox and Grid layouts, media queries, transitions and keyframe animations.

## Work Completed

1. **Part A — External CSS:** Created `index-external.html` and `styles.css` and connected them with `<link rel="stylesheet" href="styles.css">`. The stylesheet has a reset (`box-sizing: border-box`), a gradient header with a rotating `::before` shimmer, cards that lift on hover, list items with a `::before` arrow, a Flexbox row of benefit items, and media queries at 768px and 480px. Opened the page in a browser to check the styles were applied (Step 3).
2. **Part B — Internal CSS:** Created `index-internal.html` with every rule inside a `<style>` tag in the `<head>`: gradient header, Grid feature boxes (`repeat(auto-fit, minmax(250px, 1fr))`), a dark code block, a comparison table with a highlighted row, and primary/secondary buttons. A 600px media query switches the grid to one column.
3. **Part C — Inline CSS:** Created `index-inline.html`, where every style is written in a `style` attribute (no `<style>` tag and no stylesheet link): header, info box, three feature cards in a flex row, a CSS types comparison table, a code example and three colour swatches.
4. **Part D — CSS Selectors:** Created `index-selectors.html` with eleven sections: element, class, ID, descendant, child, adjacent sibling, general sibling, attribute (`[type="text"]`, `[href^="https"]`, `[href$=".pdf"]`, `[title]`), pseudo-class, pseudo-element and combined selectors. Added a small `document.pdf` so the "PDF Document" link opens a file.
5. **Part E — Flexbox & Grid:** Created `index-layout.html` with Flexbox demos (row, column, centring, `space-between`, `flex: 1 / 2 / 3`, wrap), Grid demos (2 and 3 columns, `1fr 2fr 1fr`, `auto-fit`, column span and row span) and a Flexbox vs Grid table. Below 768px every grid becomes one column and the flex rows become columns.
6. **Part F — Animations & Transitions:** Created `index-animations.html` with seven hover transitions (one uses several properties and a `cubic-bezier` curve), six `@keyframes` animations (bounce, pulse, spin, slide-in, rainbow, float), a typewriter effect, and a comparison of timing functions.
7. **Practice tasks** (in `tasks/`):
   - Task 1: one page that uses inline CSS for the header, internal CSS for the main content and an external file, `task1-footer.css`, for the footer.
   - Task 2: thirteen selector types (universal, element, grouping, class, chained class, ID, descendant, child, adjacent sibling, general sibling, attribute, pseudo-class, pseudo-element) with a summary table.
   - Task 3: Flexbox navigation bar, Grid page body (main + sidebar) and a 3-column card grid; 2 columns below 900px, 1 column and a stacked menu below 600px.
   - Task 4: gallery cards that lift, zoom and reveal a caption on hover, a spinning loader, cards that fade up one after another, and a slowly moving background gradient.
   - Task 5: light and dark colours stored as CSS custom properties; a button toggles a `dark-mode` class on `<body>`.

### Results observed

The folder was served with `python3 -m http.server` and every page was opened in Google Chrome at 1280px width (and 375px for the responsive pages).

| Page | What was checked | Result |
|------|------------------|--------|
| index-external.html | Styles come only from `styles.css` | No `<style>` tag or `style` attribute on the page, yet the header has the blue gradient, the heading is white and the benefit row is `display: flex`. At 375px the row turns into a column and the heading drops to 1.4rem |
| index-internal.html | Styles come only from the `<style>` block | Header gradient `#2c3e50` to `#2ecc71`, 3-column feature grid, green table headings, highlighted row `#e8f5e9` |
| index-inline.html | No stylesheet at all | 0 stylesheets and 105 elements with a `style` attribute; the red gradient header and colour swatches still show |
| index-selectors.html | Each selector | Blue border under `#main-heading`, `.box.rounded` is a circle, child items green and grandchildren orange, https link green, 📄 added after the PDF link, 40px first letter, combined boxes orange / purple / red (120px) |
| index-layout.html | Flex and grid sizes | `flex: 1 / 2 / 3` items are 202 / 363 / 525px (the space after padding splits 1 : 2 : 3), `1fr 2fr 1fr` gives 270 / 540 / 270px, the span-2 item is 735px against 360px, the row-span item is 166px tall against 76px. One column at 375px |
| index-animations.html | Animations and transitions | 14 CSS animations running, each box has its own keyframes, the typewriter line is fully shown after 4 seconds, the six balls use six different timing functions |
| tasks/task1.html | All three types on one page | Header styled from its `style` attribute, main from the `<style>` tag, footer rules loaded from `task1-footer.css`; all three are 900px wide |
| tasks/task2.html | Every selector applies | Only the paragraph right after the `<h3>` gets the blue box, the paragraph before the `<h3>` is not italic, unfinished items are orange with ⏳, finished ones get ✅ |
| tasks/task3.html | Breakpoints | 3 / 2 / 1 card columns at 1280 / 800 / 375px, menu stacked at 375px, no horizontal scrolling |
| tasks/task4.html | Hover and animations | Background gradient moves (20s loop), spinner rotates, the hovered card rises 8px and its caption slides into view |
| tasks/task5.html | Dark mode toggle | Dark: background `#121212`, text `#e0e0e0`, cards `#1e1e1e` with orange accents, button reads "Light Mode". Clicking again restores the light theme |

Every page, stylesheet and linked file returned HTTP 200, and no page showed a JavaScript or console error.

One thing noticed while testing: the sheet's adjacent sibling rule in `index-selectors.html` is `h2 + p`, so it styles the first paragraph after every `<h2>` (the blue box under each heading) and not the paragraph after the `<h3>` in section 6. That paragraph only gets the italic style from `h3 ~ p`. The code was kept as given in the sheet.

## Conclusion

All three types of CSS can produce the same result, but they differ in reuse and priority. External CSS keeps one file that many pages can share and the browser can cache, internal CSS suits a single page, and inline CSS has the highest priority but is hard to maintain (105 `style` attributes for one page in Part C). Selectors decide which elements a rule reaches, Flexbox handles one-dimensional rows and columns, Grid handles two-dimensional layouts, and media queries, transitions and `@keyframes` animations work the same way whichever type of CSS they are written in.
