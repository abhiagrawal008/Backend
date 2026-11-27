# exp1
Experiment 1: Create a web page with all possible elements of HTML5

- [Open experiment page](index.html) — final page (the "Complete HTML File" from the lab sheet)
- [Open experiment report](REPORT.md)

## Step-by-step parts

Each part page keeps everything from the earlier parts and adds the new section, the same way the sheet keeps building one `index.html`.

| File | What it adds |
|------|--------------|
| [parts/part-a.html](parts/part-a.html) | HTML5 boilerplate, `header` with `nav`, `main` with two `section`s, `footer` |
| [parts/part-b.html](parts/part-b.html) | Text formatting (`strong`, `em`, `mark`, `del`, `ins`, `code`, `kbd`), nested `ul`, `ol` and `dl` |
| [parts/part-c.html](parts/part-c.html) | Comparison table with `caption`, `thead`, `tbody`, `tfoot` and `colspan` |
| [parts/part-d.html](parts/part-d.html) | Contact form: 3 `fieldset`s, 11 input types, `select` with `optgroup`, `textarea`, `output`, submit/reset buttons |
| [parts/part-e.html](parts/part-e.html) | Multimedia: `picture`, `figure`/`figcaption`, `audio`, `video`, `track`, `progress`, `meter` |
| [parts/part-f.html](parts/part-f.html) | Interactive: `details`/`summary`, `datalist` autocomplete, `dialog` opened with `showModal()` |

## Practice tasks

| File | Task |
|------|------|
| [tasks/task1.html](tasks/task1.html) | Blog post page: header with nav, `article` with `section`s, `aside` sidebar, footer with contact info |
| [tasks/task2.html](tasks/task2.html) | Event registration form: personal details, event dropdown with `optgroup`s, diet radios, session checkboxes, textarea, range slider, picture upload |
| [tasks/task3.html](tasks/task3.html) | Backend framework comparison table with caption, header, body, footer and CSS styling |
| [tasks/task4.html](tasks/task4.html) | Multimedia gallery: responsive `picture`, audio, video, `progress`/`meter`, figures with captions |
| [tasks/task5.html](tasks/task5.html) | Interactive elements: `details` FAQ, `datalist` search, modal `dialog`, range sliders with live `output` |

Other files: `images/` has the SVG placeholder images used in Task 4, and `parts/subtitles.vtt` is the subtitle file named in Part E.

## How to run

Open `index.html` in a browser (or right-click → *Open with Live Server* in VS Code). The images, audio and video in `index.html` and the part pages load from the URLs given in the lab sheet, so an internet connection is needed for them.

Or serve the folder:

```bash
python3 -m http.server 3201
```

and open http://localhost:3201/
