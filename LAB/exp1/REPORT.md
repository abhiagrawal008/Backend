# Experiment 1 Report

## Objective

Create a web page that uses the main elements of HTML5 (semantic layout, text formatting, lists, tables, forms, multimedia and interactive elements) and see how each one is shown by the browser.

## Work Completed

1. **Part A – Basic page structure:** Created `index.html` with the HTML5 boilerplate (`<!DOCTYPE html>`, `lang="en"`, `UTF-8` charset and the viewport meta tag). Added a `header` with an `h1` and a `nav` list, a `main` with two `section`s (Introduction and About) and a `footer` with copyright text. Saved as `parts/part-a.html`.
2. **Part B – Text formatting and lists:** Extended the About section with `strong`, `em`, `mark`, `del`, `ins`, `code` and `kbd`. Added a Courses section with a nested unordered list, an ordered "Learning Path" list and a description list (`dl`, `dt`, `dd`). Saved as `parts/part-b.html`.
3. **Part C – Tables:** Added a comparison table with `caption`, `thead`, `tbody`, `tfoot` and a footer cell using `colspan="4"`. The table uses the `border`, `cellpadding` and `cellspacing` attributes from Step 1. Step 2 (CSS) is marked *Optional* in the sheet, so it was skipped. Saved as `parts/part-c.html`.
4. **Part D – Forms:** Added a contact form (`action="/submit"`, `method="POST"`) with three `fieldset`s and `legend`s. It uses the input types text, email, tel (with `pattern`), number (`min`/`max`), date, radio, checkbox, range, color, file (`accept`) and url, plus a `select` with two `optgroup`s, a `textarea`, an `output` and submit/reset buttons. Step 2 (JavaScript) is marked *Optional*, so it was skipped. Saved as `parts/part-d.html`.
5. **Part E – Multimedia:** Added a `picture` element with two `source`s (`min-width: 800px` and `400px`) and a fallback `img`, a `figure` with `figcaption`, an `audio` and a `video` player with two sources each, a `track` element, and `progress`/`meter` bars. Saved as `parts/part-e.html`.
6. **Part F – Interactive elements:** Added two `details`/`summary` blocks, a search box using `datalist` with 12 options, and a `dialog` with a script that opens it with `showModal()` and closes it with `close()`. Saved as `parts/part-f.html`.
7. **Complete HTML file:** `index.html` is the complete file from the sheet. It joins all the sections, adds `abbr` and `address`, links all seven sections from the nav, and has an internal stylesheet with breakpoints at 768px and 480px. Its script updates the range output, stops the demo form submit with an alert, and handles the dialog (Close button and backdrop click).
8. **Practice tasks:**
   - **Task 1** (`tasks/task1.html`): blog post page with header and nav, an `article` containing three `section`s, `time`, `pre`/`code` and `blockquote`, an `aside` sidebar (author and recent posts) and a footer with `address`.
   - **Task 2** (`tasks/task2.html`): event registration form with name, email, phone and age, an event dropdown with three `optgroup`s, diet radio buttons, session checkboxes, special requests `textarea`, experience range slider with `output`, and a profile picture upload (`accept="image/*"`, `enctype="multipart/form-data"`).
   - **Task 3** (`tasks/task3.html`): table comparing 7 frameworks by language, learning curve, community size and use cases, with `caption`, `colgroup`, `thead`, `tbody`, `tfoot` and CSS (zebra rows, hover, coloured learning curve).
   - **Task 4** (`tasks/task4.html`): multimedia gallery with a responsive `picture` (local SVGs at 800, 400 and 200 px wide), three `figure`s with captions, audio and video players, and `progress`/`meter` (including an indeterminate progress bar and a meter with `low`/`high`/`optimum`).
   - **Task 5** (`tasks/task5.html`): FAQ using `details`/`summary`, a `datalist` search that shows the result on the page, a modal `dialog` (Close button, Esc, or backdrop click), and range sliders with live `output` (one by JavaScript, one using the form's `oninput`).

### Results observed

| Check | Result |
|-------|--------|
| All 12 HTML pages served with `python3 -m http.server` | 200 for every page |
| Local files referenced (6 SVG images, `subtitles.vtt`) | 200, no 404s |
| Tag check with Python's `html.parser` | No unclosed or stray tags in any page |
| `index.html` compared with the sheet's complete file | Identical |
| Every page opened in Chrome | No JavaScript errors; `index.html` prints its two `console.log` lines |
| Range slider on `index.html` | Moving it to 7 changed the output to 7 |
| Dialog on `index.html` and Part F | Opens with *Open Dialog*, closes with *Close* |
| Contact form on `index.html` | Shows the demo alert, page does not reload |
| Images and media | Placeholder images loaded at their real size; audio (6:12) and video (0:10) loaded |
| `<picture>` | 800×400 image in a 1280px window, 200×100 image in a narrow window |
| Task 2 form | Empty form fails `required` validation; filled form shows the demo alert; Clear resets the slider output to 2 |
| Task 5 | Search shows "You searched for: Django"; A + B output updates (25 + 20 = 45) |

Other things noticed:

- In Part E the sheet puts `<track>` after `</video>`, so the browser ignores it (the video had 0 text tracks). The complete file leaves the `track` out.
- In the About section of the complete file, `<address>` is inside a `<p>`. The browser closes the paragraph before the address, so the email shows on its own line in italics.
- The `.ogg` audio source from the sheet gives a server error, but the browser plays the first (`.mp3`) source, so audio still works.
- In Parts A to C, the nav links *Courses* and *Contact* point to sections that are only added in later parts.
- Parts D to F have no submit script because that step is optional. Pressing *Submit Application* there sends a real POST to `/submit`, and a static server answers `501`. In `index.html` the script stops the submit.

## Conclusion

HTML5 semantic elements (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) describe the layout of a page instead of plain `div`s, which helps screen readers and search engines. The new input types give date pickers, colour pickers, sliders and built-in validation without extra code, and the `name` of each field is what a backend receives when the form is submitted. Native `audio`, `video`, `picture`, `details`, `datalist` and `dialog` replace what used to need plugins or a lot of JavaScript.
