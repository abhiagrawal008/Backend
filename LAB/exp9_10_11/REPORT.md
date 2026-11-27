# Experiment 9, 10 and 11 Report

## Objective

Build an interactive student directory with HTML, CSS and JavaScript that loads data asynchronously with AJAX, without reloading the page: JSON with the Fetch API and with jQuery `$.ajax()`, and XML with the Fetch API and `DOMParser`.

## Work Completed

### Part A: Project structure

Created `index.html`, `style.css`, `app.js`, `students.json` and `students.xml` in the `exp9_10_11` folder. Because the page uses `fetch()`, it was served over a local HTTP server (`python3 -m http.server`). Opened as `file://`, Chrome blocked both requests with a CORS error, so a server is required.

### Part B: JSON and XML data sources

`students.json` holds a `students` array of three objects (`id`, `name`, `course`). `students.xml` holds the same three records as `<student id="...">` elements with `<name>` and `<course>` children.

### Part C: AJAX with the Fetch API

1. Wrote the page (two buttons, a `role="status"` paragraph and a table with an empty `<tbody id="studentTable">`) and the stylesheet.
2. The **Load JSON Students** handler calls `fetch("students.json")`, checks `response.ok`, parses the body with `response.json()` and passes `data.students` to `displayStudents()`.
3. `displayStudents()` clears the table with `replaceChildren()` and builds each row with `createElement()` and `textContent`.
4. Clicking the button filled the table with 101 Aarav, 102 Meera and 103 Kabir. The status changed from "Loading JSON data..." to "JSON data loaded successfully.", and the Network tab showed a `fetch` request for `students.json` but no new document request, so the page did not reload.

### Part D: XML with DOMParser

1. Added the **Load XML Students** handler: `fetch("students.xml")`, `response.text()`, then `new DOMParser().parseFromString(xmlText, "application/xml")`.
2. Each `<student>` is turned into an object with `getAttribute("id")` and `querySelector("name").textContent`, and the same `displayStudents()` shows it.
3. The same three records appeared, with the status "XML data loaded successfully.".
4. To test malformed XML, I removed the `</name>` closing tag after Meera. The page showed "Error: The XML document is invalid." because the `parsererror` check caught it. The file was then restored.

### Part E: jQuery DOM manipulation and AJAX

1. Added `<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>` immediately before `app.js`.
2. Replaced the Fetch JSON handler with `$("#loadJson").on("click", ...)` and `$.ajax({ url: "students.json", method: "GET", dataType: "json", success, error })`. The XML handler and `displayStudents()` were kept.
3. Only the jQuery handler is active: each click sent one request and showed "JSON data loaded using jQuery.".
4. With the CDN request blocked, the console showed `Uncaught ReferenceError: $ is not defined` from `app.js`. Neither button responded, because the error stops `app.js` before the XML handler is registered. Unblocking the CDN made both buttons work again.

### Part F: Complete and test the website

1. Both buttons work, and the status line shows the "Loading ..." message and then the result.
2. At a 375px (phone) width, the three-column table fits and the page has no horizontal scroll.
3. After renaming `students.json`, the JSON button showed "Request failed: File not found" (HTTP 404). Restoring the name made it work again.
4. Reviewed the code for duplication, function names and safe DOM updates (see [Code review](#code-review-task-6)).

### Practice tasks

- **Task 1** (`tasks/task1.html`): added `email` and `semester` to every record in `tasks/students.json` and `tasks/students.xml`. The table has two new columns, and the XML reader also reads `<email>` and `<semester>`.
- **Task 2** (`tasks/task2.html`): the last loaded records are kept in `loadedStudents`. On every `input` event, `filterByName()` filters that array (case-insensitive) and redraws the table, so no request is sent.
- **Task 3** (`tasks/task3.html`): a course `<select>` with two buttons. *Load Course (JavaScript)* uses `fetch()` + `Array.filter()`, and *Load Course (jQuery)* uses `$.ajax()` + `$.grep()`.
- **Task 4** (`tasks/task4.html`): `tasks/courses.json` holds five courses (code, name, department, duration), loaded with `fetch()` and shown in a table.
- **Task 5** (`tasks/task5/`): an Express server (`server.js`) with `GET /api/students` returning `{ "students": [...] }`, the same shape as `students.json`. It also serves the page from `public/`. The page's jQuery `$.ajax()` URL was changed from `students.json` to `/api/students`, and nothing else changed.
- **Task 6:** see [Code review](#code-review-task-6).

## Observation Table

| Observation | Fetch API | jQuery AJAX |
|-------------|-----------|-------------|
| Library required | No additional library | jQuery required (3.7.1 from `code.jquery.com`) |
| Request method used | GET | GET |
| JSON parsing | `response.json()` | `dataType: "json"` |
| Success handling | `try` / `await` | `success` callback |
| Error handling | `catch` and `response.ok` status check | `error` callback |
| DOM manipulation | Native JavaScript (`textContent`, `createElement`) | jQuery (`$("#status").text()`) and native JavaScript (`displayStudents()`) |
| Type shown in the Network tab | `fetch` | `xhr` (jQuery uses `XMLHttpRequest`) |
| HTTP status code | 200 | 200 |
| Response format (Content-Type) | `application/json` (XML: `application/xml`) | `application/json` |
| Transferred size | 461 B for `students.json`, 556 B for `students.xml` (body plus headers) | 461 B for `students.json` |
| Approximate request duration | 1–4 ms (localhost) | 1–5 ms (localhost) |
| Message for a missing file (404) | `Error: HTTP error: 404` | `Request failed: File not found` |

The jQuery file itself (about 30.7 kB transferred) took 50–280 ms to load from the CDN. Each local data file took under 5 ms.

**Differences between Fetch and jQuery AJAX:** `fetch()` is built into the browser and returns a Promise. It does not reject on HTTP errors, so `response.ok` has to be checked by hand. `$.ajax()` needs the jQuery library and uses callbacks. It sends 404s, network failures and invalid JSON to the same `error` callback, and its message comes from the server's status text ("File not found" from Python's server).

## Results observed

| Test | Result |
|------|--------|
| Load JSON Students (jQuery) | 3 rows: 101 Aarav, 102 Meera, 103 Kabir. Status "JSON data loaded using jQuery." |
| Load XML Students (Fetch + `DOMParser`) | Same 3 rows. Status "XML data loaded successfully." |
| Malformed `students.xml` | "Error: The XML document is invalid." |
| `students.json` renamed | "Request failed: File not found" (404) |
| `students.xml` renamed | "Error: HTTP error: 404" |
| jQuery CDN blocked | `Uncaught ReferenceError: $ is not defined`; buttons do nothing |
| Page opened as `file://` | "Request failed: error" / "Error: Failed to fetch" (CORS block) |
| 375px width | Main page fits. Tasks 1–3 fit after the code review fix |
| Task 1 | 5 columns, e.g. `101 · Aarav · B.Tech CSE · aarav@example.com · 5`, from both JSON and XML |
| Task 2: search "me", "AR", "zz" | Meera only / Aarav only / no rows ("Showing 0 of 3 students."). No extra request was sent |
| Task 3: B.Tech CSE, then B.Tech IT | 2 rows (Aarav, Kabir), then 1 row (Meera), with both the JavaScript and the jQuery button |
| Task 4 | "5 courses loaded successfully." BT-CSE, BT-IT, BT-ECE, BCA, MCA |
| Task 5: `curl http://localhost:3291/api/students` | `200`, `Content-Type: application/json; charset=utf-8`, 3 students. The page showed them with "JSON data loaded from the Express API." |

## Code review (Task 6)

I reviewed the finished code against the checklist in Part F step 7 and section 5.10: are HTTP errors handled, are DOM updates safe, is the correct response format processed, and are there duplicates or unclear names? Each point was checked in Chrome, using a temporarily changed data file that was restored afterwards. The Part A–F files are kept exactly as the lab sheet gives them, so accepted changes were applied to the task pages.

| Check | How it was verified | Result |
|-------|--------------------|--------|
| HTTP errors | Renamed `students.xml` and `students.json` | Fetch: `response.ok` is false, "Error: HTTP error: 404". jQuery: `error` callback, "Request failed: File not found" |
| Response format | Checked Content-Type and removed the last `}` from `students.json` | Server sends `application/json` / `application/xml`. The broken JSON came back with status 200 but still reached the `error` callback ("Request failed: SyntaxError: Expected ',' or '}' after property value in JSON ..."). Broken XML is caught by the `parsererror` check |
| Safe DOM updates | Changed a name to `<img src=x onerror="window.__xss=1">Aarav` | Shown as plain text. No `<img>` element was created and the handler never ran |
| Duplication and names | Read the code | `displayStudents()` is shared by both handlers. Function names say what they do (`displayStudents`, `filterByName`, `displayCourses`) |

| # | Suggestion | Independent check | Decision |
|---|-----------|-------------------|----------|
| 1 | Let wide tables scroll inside the card on phones | At 375px, the 5-column tables of Tasks 1–3 made the page 486px wide | **Accepted.** Wrapped the table in `<div class="table-wrapper">` with `overflow-x: auto` (`tasks/tasks.css`). The page is now 375px wide. The main page and Task 4 already fitted |
| 2 | Add Subresource Integrity to the jQuery `<script>` | The SHA-256 of the CDN file is `/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=`, the same as jQuery's published hash | **Accepted** in the task pages (Tasks 1–3 and 5): `integrity` plus `crossorigin="anonymous"`. jQuery 3.7.1 still loads, and the browser will refuse the file if the CDN copy ever changes |
| 3 | Build rows with `innerHTML` and a template string (shorter) | Put the same `<img onerror>` string into a cell with `innerHTML`, and the handler ran (`window.__xss` became 1) | **Rejected.** `textContent` keeps data as text; `innerHTML` would run markup that comes from the data |
| 4 | Use `?.textContent` so a missing XML element does not throw | Removed Meera's `<course>`: "Error: Cannot read properties of null (reading 'textContent')". The error is caught and nothing crashes | **Rejected.** The error is already caught and reported. Showing an empty cell instead would hide broken data |
| 5 | Disable the buttons while a request is running | Two quick clicks sent two GET requests, both 200, with the same table | **Rejected.** The requests are small, read-only GETs with identical results, so the extra code is not worth it here |
| 6 | Make `app.js` survive a missing jQuery (feature check, or register the XML handler first) | With the CDN blocked, `$ is not defined` also stops the XML button | **Rejected for this lab.** Part E sets up the page this way and asks to observe exactly this failure. A real site would also host a local copy of jQuery |
| 7 | Clear the table when a request fails | After a failed request, the previous rows stay while the status shows the error | **Rejected.** The status line already reports the failure, and the rows are still valid data from the last successful request |

## Conclusion

AJAX lets the page request data and update only the table and the status line, with no page reload. The Fetch API needs no library but requires a manual `response.ok` check. jQuery `$.ajax()` is shorter for JSON and sends every kind of failure to one `error` callback, but the page now depends on the CDN. XML needs `response.text()` and `DOMParser` and more code to read values than JSON, which `response.json()` turns straight into objects. Writing values with `textContent` keeps the table safe from HTML in the data. Task 5 showed that pointing the same frontend at a real Express endpoint (`/api/students`) only changes the request URL.
