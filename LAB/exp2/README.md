# exp2
Experiment 2: Create a web page with all types of Cascading style sheets

- [Open external CSS page](index-external.html) — Part A, styled by `styles.css`
- [Open internal CSS page](index-internal.html) — Part B
- [Open inline CSS page](index-inline.html) — Part C
- [Open CSS selectors page](index-selectors.html) — Part D
- [Open layout page](index-layout.html) — Part E (Flexbox and Grid)
- [Open animations page](index-animations.html) — Part F
- [Open experiment report](REPORT.md)

## Procedure files

| File | Part | What it shows |
|------|------|---------------|
| [index-external.html](index-external.html) | A | Page linked to an external stylesheet with `<link rel="stylesheet" href="styles.css">` |
| [styles.css](styles.css) | A | Reset, gradient header with a rotating shimmer, hover cards, Flexbox benefit row, media queries at 768px and 480px |
| [index-internal.html](index-internal.html) | B | All styles in a `<style>` tag: Grid feature boxes, code block, comparison table, buttons |
| [index-inline.html](index-inline.html) | C | Only `style` attributes, no stylesheet: feature cards, CSS types comparison table, colour swatches |
| [index-selectors.html](index-selectors.html) | D | Element, class, ID, descendant, child, adjacent sibling, general sibling, attribute, pseudo-class, pseudo-element and combined selectors |
| [index-layout.html](index-layout.html) | E | Flexbox (row, column, centre, space-between, grow, wrap) and Grid (2 and 3 columns, `1fr 2fr 1fr`, auto-fit, column and row span) |
| [index-animations.html](index-animations.html) | F | Hover transitions, six `@keyframes` animations, typewriter effect, timing functions |
| [document.pdf](document.pdf) | D | Small sample file for the "PDF Document" link used by the `[href$=".pdf"]` selector |

## Practice tasks

| File | Task |
|------|------|
| [tasks/task1.html](tasks/task1.html) + [tasks/task1-footer.css](tasks/task1-footer.css) | 1. CSS Types Practice — inline CSS header, internal CSS main content, external CSS footer |
| [tasks/task2.html](tasks/task2.html) | 2. Selector Challenge — 13 selector types, listed in a table at the bottom of the page |
| [tasks/task3.html](tasks/task3.html) | 3. Layout Creation — Flexbox navigation bar, Grid page body and card grid, mobile layout at 900px and 600px |
| [tasks/task4.html](tasks/task4.html) | 4. Animation Gallery — hover transitions on cards, loading spinner, slowly moving background gradient |
| [tasks/task5.html](tasks/task5.html) | 5. Theme Creator — dark mode button that changes background, text and card colours using CSS variables |

## How to run

Open any `index-*.html` file (or a file in `tasks/`) in Google Chrome. Keep `styles.css` in the same folder as `index-external.html`, and `task1-footer.css` next to `tasks/task1.html`, otherwise the external styles will not load. Hover over the cards and resize the window to see the transitions and the responsive layouts.
