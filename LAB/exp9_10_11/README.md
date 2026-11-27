# exp9_10_11
Experiment 9, 10 and 11: AJAX, XML, JSON and jQuery

- [Open experiment page](index.html) (student directory, Parts A–F: JSON with jQuery `$.ajax()`, XML with `fetch()` + `DOMParser`)
- [Open experiment report](REPORT.md)

## Project files (Part A)

| File | What it contains |
|------|------------------|
| [index.html](index.html) | Two buttons, a status line and the student table. Loads jQuery 3.7.1 from the CDN before `app.js` |
| [style.css](style.css) | Page, button and table styling |
| [app.js](app.js) | `displayStudents()`, the jQuery JSON handler (Part E) and the Fetch + `DOMParser` XML handler (Part D) |
| [students.json](students.json) | Three student records as JSON (Part B) |
| [students.xml](students.xml) | The same three records as XML (Part B) |

## Practice tasks

| File | Task |
|------|------|
| [tasks/task1.html](tasks/task1.html) | 1. `email` and `semester` added to [tasks/students.json](tasks/students.json) and [tasks/students.xml](tasks/students.xml) and shown as two new columns |
| [tasks/task2.html](tasks/task2.html) | 2. Search box that filters the loaded records by name without sending another request |
| [tasks/task3.html](tasks/task3.html) | 3. Loads only the students of the selected course, once with `fetch()` + `filter()` and once with `$.ajax()` + `$.grep()` |
| [tasks/task4.html](tasks/task4.html) | 4. Course directory: five courses in [tasks/courses.json](tasks/courses.json), loaded with `fetch()` |
| [tasks/task5/](tasks/task5) | 5. Express server: `GET /api/students` returns the records as JSON and the same page shows them in the same table |
| [REPORT.md](REPORT.md#code-review-task-6) | 6. Code review |

Each task page has a script with the same name (`task1.js` … `task4.js`). [tasks/tasks.css](tasks/tasks.css) holds the table scroll fix from the code review.

## How to run

`fetch()` and `$.ajax()` only work when the page is served over HTTP. If `index.html` is opened directly (`file://`), the browser blocks the requests for `students.json` and `students.xml` and the page shows "Request failed: error" / "Error: Failed to fetch".

Use Live Server in VS Code (right-click `index.html` → *Open with Live Server*), or run this from the `exp9_10_11` folder:

```bash
python3 -m http.server 5500
```

Then open http://localhost:5500/ for the main page and http://localhost:5500/tasks/task1.html … `task4.html` for the tasks. An internet connection is needed for the jQuery CDN.

Task 5 (Express backend):

```bash
cd tasks/task5
npm install        # first time only
npm start          # http://localhost:3000
```

Open http://localhost:3000 and click **Load Students from API**, or run `curl http://localhost:3000/api/students`.
