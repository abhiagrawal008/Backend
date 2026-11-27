# LAB
Backend Development lab work

**Name:** Abhi Kumar Agrawal  
**SAP ID:** 590014564

| # | Experiment | Folder | Tech |
|---|------------|--------|------|
| 1 | [Create a Web Page with All Possible Elements of HTML5](exp1/README.md) | `exp1` | HTML5 |
| 2 | [Create a Web Page with All Types of Cascading Style Sheets](exp2/README.md) | `exp2` | CSS3, Selectors, Flexbox, Grid, Animations |
| 3 | [Create a Responsive Web Page with HTML and CSS](exp3/README.md) | `exp3` | HTML5, CSS3, Flexbox, Grid, Media Queries |
| 4 | [Create Responsive Web Pages with Bootstrap and Tailwind CSS](exp4/README.md) | `exp4` | Bootstrap 5, Tailwind CSS |
| 5 | [Programs to Demonstrate JavaScript Array, Object and Functions](exp5/README.md) | `exp5` | JavaScript, Node.js |
| 7 & 8 | [ES6, DOM Manipulation and Event Handling](exp7_8/README.md) | `exp7_8` | ES6, DOM, Events |
| 9, 10 & 11 | [AJAX, XML, JSON and jQuery](exp9_10_11/README.md) | `exp9_10_11` | Fetch API, XML, JSON, jQuery, Express |
| 12 A | [Node.js, npm, Express.js, Nodemon and EJS](exp12a/README.md) | `exp12a` | Node.js, Express, EJS, Nodemon |
| 13 | [Installation of MongoDB](exp13/README.md) | `exp13` | MongoDB, Mongoose |
| 13 A | [MongoDB, Mongoose and Express — User Registration and Login](exp13a/README.md) | `exp13a` | Express, Mongoose, MongoDB |
| 14 | [PostgreSQL vs MongoDB (Optional)](exp14/README.md) | `exp14` | PostgreSQL, MongoDB, SQL, JSONB |
| 15 | [Django To-Do Application](exp15/README.md) | `exp15` | Python, Django, SQLite |

---

## [Experiment 1](exp1/README.md) — Web Page with All Possible Elements of HTML5

One page that uses the HTML5 elements from the lab sheet: semantic layout, text formatting, lists, tables, forms with every input type, multimedia and interactive elements.

- `index.html` — the complete HTML file from the lab sheet
- `parts/part-a.html` … `parts/part-f.html` — the page after each part of the procedure
- `tasks/task1.html` … `tasks/task5.html` — practice tasks (blog post, event registration form, comparison table, multimedia gallery, interactive elements)
- [Report](exp1/REPORT.md)

**Run:** open `exp1/index.html` in a browser.

---

## [Experiment 2](exp2/README.md) — All Types of Cascading Style Sheets

External, internal and inline CSS, then selectors, Flexbox and Grid layouts, and transitions and animations.

- `index-external.html` + `styles.css`, `index-internal.html`, `index-inline.html` — the three types of CSS
- `index-selectors.html`, `index-layout.html`, `index-animations.html` — selectors, layout and animation demos
- `tasks/task1.html` … `tasks/task5.html` — practice tasks (including a dark-mode theme)
- [Report](exp2/REPORT.md)

**Run:** open any `exp2/index-*.html` file in a browser.

---

## [Experiment 3](exp3/README.md) — Responsive Web Page with HTML and CSS

A responsive page built without any framework: viewport meta tag, Flexbox navigation, CSS Grid cards and media queries.

- `index.html` — final page with all exercises: 4 columns above 1024px, 3 on laptops, 2 on tablets, 1 on phones; a responsive image; dark mode via `prefers-color-scheme`
- `tasks/task1.html` … `tasks/task5.html` — the page after each step of the lab sheet
- [Report](exp3/REPORT.md)

**Run:** open `exp3/index.html` in a browser and resize the window.

---

## [Experiment 4](exp4/README.md) — Responsive Web Pages with Bootstrap and Tailwind CSS

The same page built twice: with Bootstrap components and with Tailwind utility classes.

- `bootstrap/index.html` (Tasks 1–4) and `tailwind/index.html` (Tasks 5–8), with each step in `bootstrap/tasks/` and `tailwind/tasks/`
- `exercises/` — contact form in Bootstrap and in Tailwind, and the class-count comparison
- [Report](exp4/REPORT.md) — includes the Bootstrap vs Tailwind comparison

**Run:** open `exp4/bootstrap/index.html` and `exp4/tailwind/index.html` in a browser and resize the window.

---

## [Experiment 5](exp5/README.md) — JavaScript Array, Object and Functions

- `script.js` (Task 1), `script2.js` (Task 2), `index.html` (Task 3, runs `script.js` in the browser)
- `pbl/library.js` — PBL activity: `addBook()` and `findBook()` on an array of book objects
- [Report](exp5/REPORT.md)

**Run:**

```bash
cd exp5
node script.js
node script2.js
node pbl/library.js
```

---

## [Experiment 7 & 8](exp7_8/README.md) — ES6, DOM Manipulation and Event Handling

- `es6/` — one script per ES6 feature (let/const, arrow functions, template literals, destructuring, spread/rest, default parameters, classes, modules, promises and async/await, enhanced object literals)
- `dom/` — selecting, changing, creating, removing and traversing elements
- `events/` — event handlers, the event object, keyboard and form events, bubbling, `stopPropagation()`, `preventDefault()` and delegation
- `todo/` — the interactive To-Do list from the practical exercise
- [Report](exp7_8/REPORT.md)

**Run:**

```bash
cd exp7_8
node es6/01-let-const.js           # and the other es6 scripts
python3 -m http.server 8000        # then open the dom/, events/ and todo/ pages
```

---

## [Experiment 9, 10 & 11](exp9_10_11/README.md) — AJAX, XML, JSON and jQuery

A student directory that loads JSON with the Fetch API and jQuery `$.ajax()`, and XML with `DOMParser`, without reloading the page.

- `index.html`, `style.css`, `app.js`, `students.json`, `students.xml`
- `tasks/` — practice tasks 1–4, and `tasks/task5/` — an Express backend serving `/api/students`
- [Report](exp9_10_11/REPORT.md) — includes the observation table and the code review

**Run:**

```bash
cd exp9_10_11
python3 -m http.server 5500        # http://localhost:5500/
```

---

## [Experiment 12 A](exp12a/README.md) — Node.js, npm, Express.js, Nodemon and EJS

An Express server covering response methods, route and query parameters, POST data, EJS templates and Nodemon, plus all five lab tasks.

- `script.js` — basic Node.js script
- `app.js` — Express server (Parts A–C and Lab Tasks 1–5)
- `views/` — EJS templates: `home`, `users`, `profile`, `timetable`, `register`, `result`
- `nodemon.json` — watches `.js` and `.ejs` files
- [Report](exp12a/REPORT.md)

| Lab task | Route |
|----------|-------|
| 1. Name, SAP ID and branch as text / HTML / JSON | `/me/text`, `/me/html`, `/me/json` |
| 2. Calculator (add, subtract, multiply, divide, modulus, power) | `/calculator?num1=2&num2=10&operation=power` |
| 3. Student management | `GET /students`, `GET /students/:id`, `POST /students/add` |
| 4. Course timetable (EJS) | `/timetable` |
| 5. Student registration form (EJS) | `/registration` |

**Run:**

```bash
cd exp12a
npm install
npm run dev        # http://localhost:3000
```

---

## [Experiment 13](exp13/README.md) — Installation of MongoDB

MongoDB installed with Homebrew, then Mongoose scripts for connecting, the schema and model, connection handling and pooling, CRUD, query operators, and sorting, limiting and projection.

- `01-connect.js` … `06-sort-limit-project.js`, `studentModel.js`, `create-user.mongosh.js`
- `output/` — real output of every script
- [Report](exp13/REPORT.md)

**Run** (MongoDB must be running locally):

```bash
cd exp13
npm install
node 04-crud.js        # and the other scripts
```

---

## [Experiment 13 A](exp13a/README.md) — MongoDB, Mongoose and Express

A user registration and login system: Mongoose schema with unique `username` and `email`, signup, login, and a list of all users stored in the `userdb` database.

- `server.js` — Express + Mongoose app
- [Report](exp13a/REPORT.md)

**Run** (MongoDB must be running locally):

```bash
cd exp13a
npm install
npm start          # http://localhost:3000
```

---

## [Experiment 14](exp14/README.md) — PostgreSQL vs MongoDB (Optional)

The same student-management tasks in a relational and a document database: create, insert 5 records, query CSE students and those enrolled after Jan 2024, update a branch, delete a record, aggregate by branch, then use PostgreSQL `jsonb` for document-style data.

- `student_management.sql` — PostgreSQL script
- `mongo_students.js` — MongoDB (mongosh) script
- `output/` — output of both scripts
- [Report](exp14/REPORT.md) — includes the PostgreSQL vs MongoDB comparison

**Run:**

```bash
cd exp14
psql -d postgres -f student_management.sql
mongosh --quiet mongo_students.js
```

---

## [Experiment 15](exp15/README.md) — Django To-Do Application

- `django_todo_app/` — v1 sheet: a `Task` model stored in SQLite, views to list, add, toggle and delete tasks, admin registration, and the lab assignment (static files, and templates using extends and include)
- `django_todo_v2/` — v2 sheet: the To-Do app with Django Admin, template inheritance (header, footer, base), static CSS, JavaScript and images, and the final assignment
- [Report](exp15/REPORT.md)

**Run:**

```bash
cd exp15/django_todo_v2            # or exp15/django_todo_app
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver          # http://127.0.0.1:8000/
```
