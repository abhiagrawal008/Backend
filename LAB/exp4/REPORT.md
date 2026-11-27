# Experiment 4 Report

## Objective

Build the same responsive page with two CSS frameworks, Bootstrap and Tailwind CSS, and understand their philosophies, common classes and tradeoffs.

## Work Completed

### Part A: Bootstrap

1. **Task 1 — Setup:** added the Bootstrap 5.3.3 CSS CDN link in `<head>` (`bootstrap/tasks/task1.html`).
2. **Task 2 — Responsive navbar:** `navbar navbar-expand-lg navbar-dark bg-dark` with a `navbar-toggler` button (`data-bs-toggle="collapse"`, `data-bs-target="#navMenu"`). The links are in `collapse navbar-collapse` and pushed right with `ms-auto`. Added `bootstrap.bundle.min.js` so the toggle button works.
3. **Task 3 — Hero section:** `container my-5` → `row align-items-center` with two `col-lg-6` columns: a `display-4 fw-bold` heading, `lead text-muted` text, `btn-primary` and `btn-outline-secondary` buttons, and the sheet's 500×300 placeholder image with `img-fluid rounded shadow`.
4. **Task 4 — Card grid and footer:** `row g-4` with three `col-md-6 col-lg-4` columns, each a `card h-100` with a coloured title (`text-primary`, `text-success`, `text-danger`) and a matching outline button. Added a `bg-dark` footer. This is the final page, `bootstrap/index.html`.

### Part B: Tailwind CSS

5. **Task 5 — Setup:** added `<script src="https://cdn.tailwindcss.com">` (the CDN served Tailwind v3.4.17).
6. **Task 6 — Navbar:** `bg-gray-900 text-white` bar, inner `max-w-6xl mx-auto px-4 py-3 flex items-center justify-between`, links in a `flex gap-6` list with `hover:text-gray-300`.
7. **Task 7 — Hero section:** `flex flex-col lg:flex-row items-center gap-12` with two `lg:w-1/2` halves. Both buttons are built only from utilities, e.g. `bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700`.
8. **Task 8 — Card grid and footer:** `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`, each card `bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow`, plus a `bg-gray-900` footer. This is the final page, `tailwind/index.html`.

### Exercises

9. **Exercise 1:** added a "Contact Us" form (Name, Email, Subject, Message, Send) to the Bootstrap page using `form-group`, `form-label` and `form-control`. Name and Email are in a `row` with `col-md-6`, so they sit side by side from 768px and stack on phones. The form is centred with `col-lg-8`. Bootstrap 5.3.3 no longer has any `.form-group` styles, so `mb-3` was added for the spacing between fields.
10. **Exercise 2:** recreated the same form in Tailwind: inputs `w-full border rounded px-3 py-2`, labels `block mb-2`, Name and Email in `grid grid-cols-1 md:grid-cols-2 gap-4`, form width `lg:w-2/3 mx-auto`.
11. **Exercise 3:** counted the class names in both files (see `exercises/exercise3-compare.md`): Bootstrap page 85, Tailwind page 124.

### Results observed

Both pages were served with `python3 -m http.server` and checked in Chrome at each width. Every page returned HTTP 200 and parsed with no unclosed or mismatched tags.

**Bootstrap (`bootstrap/index.html`)**

| Viewport width | Navbar | Hero | Cards per row |
|----------------|--------|------|---------------|
| 375px (phone) | Hamburger button, links hidden | Stacked | 1 |
| 768px (tablet) | Hamburger button | Stacked | 2 |
| 991px | Hamburger button | Stacked | 2 |
| 992px | Full links in one row | Side by side | 3 |
| 1280px (desktop) | Full links in one row | Side by side | 3 |

Clicking the hamburger at 375px opened the menu and showed all 4 links stacked. The three cards always had equal height (`h-100`).

**Tailwind (`tailwind/index.html`)**

| Viewport width | Navbar | Hero | Cards per row |
|----------------|--------|------|---------------|
| 375px (phone) | Links stay in one row | Stacked | 1 |
| 768px (tablet) | Links in one row | Stacked | 2 |
| 1023px | Links in one row | Stacked | 2 |
| 1024px | Links in one row | Side by side | 3 |
| 1280px (desktop) | Links in one row | Side by side | 3 |

- The Tailwind navbar from the sheet has no hamburger menu. At 375px the links only just fit, with 0px of space between "MySite" and "Home". At 320px the link list is wider than the screen.
- Between 992px and 1023px the two pages differ: Bootstrap already shows 3 cards and a side-by-side hero, while Tailwind still shows 2 cards and a stacked hero. This is because `lg` starts at 992px in Bootstrap and at 1024px in Tailwind.
- In both exercise forms, Name and Email were stacked at 375px and side by side from 768px.
- No page scrolled horizontally at any tested width from 375px to 1280px. The placeholder image loaded at 500×300, and there were no console errors.

## Bootstrap vs Tailwind

| Aspect | Bootstrap | Tailwind CSS |
|--------|-----------|--------------|
| Approach | Ready-made components (`navbar`, `card`, `btn-primary`) | Small utility classes combined in the HTML |
| Class names on the same page | 85 | 124 |
| Responsive navbar | Collapses to a hamburger automatically (`navbar-expand-lg` + JS bundle) | Not included; it has to be built by hand |
| `lg` breakpoint | 992px | 1024px |
| Look | Standard Bootstrap look out of the box | Custom look (rounded-xl cards, shadows, gray-100 background) |
| What the browser downloaded | `bootstrap.min.css` 233 KB + `bootstrap.bundle.min.js` 81 KB | CDN script 407 KB that generates the CSS in the browser |

Bootstrap was faster to get working: one class like `navbar-expand-lg` gave a full collapsing menu. Tailwind needed more classes per element, but every style was visible in the HTML and easy to change without fighting a framework theme. As the sheet says, the Tailwind CDN is only for development; a production site would use the Tailwind build step to keep only the classes that are used.

## Conclusion

Both frameworks produced the same responsive page without writing any custom CSS. Bootstrap's 12-column grid (`col-md-6 col-lg-4`) and Tailwind's mobile-first prefixes (`md:grid-cols-2 lg:grid-cols-3`) both changed the layout from 1 to 2 to 3 columns as the screen got wider. Bootstrap suits quick prototypes and admin-style pages because its components are ready to use. Tailwind suits custom designs, at the cost of longer class lists in the HTML.
