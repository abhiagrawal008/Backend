# exp15
Experiment 15: Django To-Do application with SQLite

- [Open experiment report](REPORT.md)
- Project: [django_todo_app/](django_todo_app/)
- Settings and routes: [todo_project/settings.py](django_todo_app/todo_project/settings.py), [todo_project/urls.py](django_todo_app/todo_project/urls.py)
- App: [todo/models.py](django_todo_app/todo/models.py), [todo/views.py](django_todo_app/todo/views.py), [todo/urls.py](django_todo_app/todo/urls.py), [todo/admin.py](django_todo_app/todo/admin.py)
- Templates: [todo/templates/todo/](django_todo_app/todo/templates/todo/)
- Static files: [todo/static/todo/](django_todo_app/todo/static/todo/) (lab assignment)
- v2 sheet project: [django_todo_v2/](django_todo_v2/) — Task Tracker with admin, template inheritance and static files

## Setup (first time only)

```bash
cd django_todo_app
python3 -m venv venv
source venv/bin/activate
pip install django
python manage.py migrate
python manage.py createsuperuser
```

`venv/` and `db.sqlite3` are not committed, so run these after a fresh clone.

## How to run

```bash
cd django_todo_app
source venv/bin/activate
python manage.py runserver          # http://127.0.0.1:8000/
```

| URL | What it does |
|-----|--------------|
| `/` | List all tasks, newest first |
| `/add/` | Form to add a task (POST) |
| `/toggle/<id>/` | Mark a task completed / not completed |
| `/delete/<id>/` | Delete a task |
| `/admin/` | Django admin (log in with the superuser) |

`requirements.txt` pins the Django version used (`Django==6.1.3`), so `pip install -r requirements.txt` also works.

---

## Lab Assignment — static files, extends and include

The same `django_todo_app` now uses one shared layout and serves CSS, JavaScript and an image from a `static` folder. The model, URLs and the Toggle / Delete links work as before.

- [todo/static/todo/](django_todo_app/todo/static/todo/) — `css/style.css`, `js/script.js`, `images/logo.png`
- [base.html](django_todo_app/todo/templates/todo/base.html) — the page skeleton: loads the `static` library, links the stylesheet and script, includes the header and footer, and defines the `title` and `content` blocks
- [includes/header.html](django_todo_app/todo/templates/todo/includes/header.html) — logo and navigation
- [includes/footer.html](django_todo_app/todo/templates/todo/includes/footer.html) — footer line
- [includes/task_item.html](django_todo_app/todo/templates/todo/includes/task_item.html) — one task row (title, Toggle, Delete)
- [task_list.html](django_todo_app/todo/templates/todo/task_list.html), [add_task.html](django_todo_app/todo/templates/todo/add_task.html) — extend `base.html` and only fill in the `title` and `content` blocks

| Template feature | Where | What it does |
|------------------|-------|--------------|
| `extends` | `task_list.html`, `add_task.html` | Inherit the whole page layout from `base.html` |
| `block` | `base.html` (`title`, `content`) | Spots that each child page fills in |
| `include` | `base.html` → `includes/header.html`, `includes/footer.html` | Same header and footer on every page, written once |
| `include` … `with` | `task_list.html` → `includes/task_item.html` | Reuse the task row inside the loop, passing `task` |
| `load static` + `static` | `base.html`, `includes/header.html` | Build `/static/...` URLs from `STATIC_URL` instead of hardcoding them |

### How the static files are served

`django.contrib.staticfiles` is in `INSTALLED_APPS` and `settings.py` has `STATIC_URL = 'static/'`. With `DEBUG = True`, `runserver` looks inside each installed app's `static/` folder and serves the files under `/static/`. The extra `todo/` folder inside `static/` keeps this app's files separate from other apps' files.

| URL | File | Used for |
|-----|------|----------|
| `/static/todo/css/style.css` | `todo/static/todo/css/style.css` | Layout, colours, task list, responsive header |
| `/static/todo/js/script.js` | `todo/static/todo/js/script.js` | Focuses the title box on `/add/`; asks before following a Delete link |
| `/static/todo/images/logo.png` | `todo/static/todo/images/logo.png` | Logo in the header |

```bash
python manage.py findstatic todo/css/style.css     # shows which file Django serves for that path
```

In production the development server does not serve static files; you set `STATIC_ROOT`, run `python manage.py collectstatic` and let the web server serve that folder.

`toggle_task` and `delete_task` now use `get_object_or_404`, so `/toggle/<id>/` or `/delete/<id>/` with an id that does not exist returns `404` instead of a server error.

---

## Experiment 15 (v2 sheet) — Task Tracker

[django_todo_v2/](django_todo_v2/) is a separate project built from the v2 lab sheet (project `todo_project`, app `todo`). Toggle and delete only accept POST, tasks are managed in a customised Django Admin, and both pages share `base.html`, `header.html`, `footer.html` and static CSS, JavaScript and a logo.

- [todo/models.py](django_todo_v2/todo/models.py) — `Task` with `title`, `completed`, `created_at`
- [todo/views.py](django_todo_v2/todo/views.py) — `task_list`, `add_task`, `toggle_task`, `delete_task` (`require_POST`, `get_object_or_404`)
- [todo/urls.py](django_todo_v2/todo/urls.py), [todo_project/urls.py](django_todo_v2/todo_project/urls.py) — named routes, included from the project
- [todo/admin.py](django_todo_v2/todo/admin.py) — `TaskAdmin` with `list_display`, `list_filter`, `search_fields`, `list_editable`
- [todo/templates/todo/](django_todo_v2/todo/templates/todo/) — `base.html`, `header.html`, `footer.html`, `task_list.html`, `add_task.html`
- [todo/static/todo/](django_todo_v2/todo/static/todo/) — `css/style.css`, `js/app.js`, `images/logo.png`

### Setup (first time only)

```bash
cd django_todo_v2
python3 -m venv venv
source venv/bin/activate
python -m pip install -r requirements.txt     # Django 6.1.3
python manage.py migrate
python manage.py createsuperuser
```

`venv/` and `db.sqlite3` are not committed, so run these after a fresh clone. `createsuperuser` asks for your own username and password for `/admin/`.

### How to run

```bash
cd django_todo_v2
source venv/bin/activate
python manage.py check
python manage.py runserver          # http://127.0.0.1:8000/
```

| URL | Method | What it does |
|-----|--------|--------------|
| `/` | GET | List all tasks, newest first; "No tasks yet. Add your first task." when empty |
| `/add/` | GET, POST | Show the form / create a task (blank titles are ignored) |
| `/toggle/<id>/` | POST | Mark a task complete or incomplete (`405` for GET, `404` for a missing id) |
| `/delete/<id>/` | POST | Delete a task (`405` for GET, `404` for a missing id) |
| `/admin/` | GET | Django admin (log in with the superuser) |
| `/static/todo/css/style.css` | GET | Shared stylesheet |
| `/static/todo/js/app.js` | GET | Shared JavaScript |
| `/static/todo/images/logo.png` | GET | Header logo |

Every form that changes data sends a CSRF token; a POST without one gets `403`.

### Django Admin

[todo/admin.py](django_todo_v2/todo/admin.py) registers `Task` with `@admin.register(Task)` and a `TaskAdmin` class:

| Option | Value | Effect on `/admin/todo/task/` |
|--------|-------|-------------------------------|
| `list_display` | `('title', 'completed', 'created_at')` | Three columns in the task list |
| `list_filter` | `('completed',)` | "By completed" filter in the sidebar (All / Yes / No) |
| `search_fields` | `('title',)` | Search box that searches task titles |
| `list_editable` | `('completed',)` | Tick or untick `completed` straight from the list and press Save |

`apps.py` is left as `startapp` created it (`TodoConfig` with `name = 'todo'`). It configures the app; model registration belongs in `admin.py`.

### Template inheritance

| File | Role |
|------|------|
| [base.html](django_todo_v2/todo/templates/todo/base.html) | Full HTML document: `title` block, shared stylesheet, `extra_css` block, header include, `content` block, footer include, shared `app.js` (with `defer`), `extra_js` block |
| [header.html](django_todo_v2/todo/templates/todo/header.html) | Logo, "Task Tracker" and navigation links; loads the `static` library itself because it uses the `static` tag |
| [footer.html](django_todo_v2/todo/templates/todo/footer.html) | Footer message and student name |
| [task_list.html](django_todo_v2/todo/templates/todo/task_list.html) | Extends `base.html`; fills `title`, `content` and `extra_css` (page-only style for the empty-list message) |
| [add_task.html](django_todo_v2/todo/templates/todo/add_task.html) | Extends `base.html`; fills `title`, `content` and `extra_js` (page-only character counter, "0 / 200 characters") |

Internal links use the `url` tag with the route names `task_list`, `add_task`, `toggle_task` and `delete_task`, so no app paths are hardcoded in the templates.

### Static files

```text
todo/static/todo/
├── css/style.css      # layout, buttons, task rows, media query for screens up to 600px
├── js/app.js          # focuses the title input, confirms Delete, logs "Task Tracker JavaScript loaded."
└── images/logo.png    # 80×80 logo shown at 40×40 in the header, alt="Task Tracker logo"
```

No extra settings were needed: `django.contrib.staticfiles` and `todo` are in `INSTALLED_APPS` and `STATIC_URL = 'static/'` is the default. `python manage.py findstatic todo/js/app.js` confirms Django can find a file.

### Final assignment checklist

| Check | Result |
|-------|--------|
| Home page lists tasks correctly | Done — newest first |
| Adding a task creates a database record | Done — `POST /add/` → `302`, row in `todo_task` |
| Complete/incomplete state can be changed | Done — `POST /toggle/<id>/` → `302`, title struck through, button text changes |
| Deleting a task removes it | Done — `POST /delete/<id>/` → `302`, task gone |
| Empty task list has a helpful message | Done — "No tasks yet. Add your first task." |
| POST forms contain the CSRF token | Done — add, toggle and delete forms; POST without a token → `403` |
| Both page templates extend `base.html` | Done |
| Header and footer are included from separate templates | Done — `header.html`, `footer.html` |
| CSS loads and changes the page appearance | Done — `style.css` `200 text/css` |
| JavaScript loads without Console errors | Done — Console shows only "Task Tracker JavaScript loaded." |
| Logo/image loads with correct alternative text | Done — `logo.png` `200 image/png`, `alt="Task Tracker logo"` |
| Layout remains usable on a narrow screen | Done — at 375px the header and task rows stack, no sideways scrolling |
| Django Admin shows tasks with list display, filter, and search | Done |
| Tasks remain in the database after a server restart | Done |

Full test results are in the [report](REPORT.md#experiment-15-v2-sheet--task-tracker).

---

## Lecture 27 — Django Middleware and URL Routing

[student_system/](student_system/) follows the Lecture 27 notes: a `student_system` project with a `students` app.

- [students/middleware.py](student_system/students/middleware.py) — `SimpleLoggingMiddleware` prints the method, path, status code and time taken for every request
- [student_system/settings.py](student_system/student_system/settings.py) — middleware registered at the top of `MIDDLEWARE`
- [students/urls.py](student_system/students/urls.py), [students/views.py](student_system/students/views.py) — `/api/students/` and `/api/students/<int:student_id>/` return JSON
- [student_system/urls.py](student_system/student_system/urls.py) — includes the app routes under `api/students/`

```bash
cd student_system
python3 -m venv venv
source venv/bin/activate
pip install django
python manage.py runserver          # http://127.0.0.1:8000/api/students/
```

| Request | Response | Terminal |
|---------|----------|----------|
| `GET /api/students/` | `200` `{"students": [], "message": "Student list endpoint"}` | `Request: GET /api/students/` · `Response: 200` · `Time taken: …ms` |
| `GET /api/students/42/` | `200` `{"student_id": 42, "message": "Student detail endpoint"}` | `Request: GET /api/students/42/` · `Response: 200` · `Time taken: …ms` |

Routing error (PBL): changing `<int:student_id>` to `<int:id>` in `students/urls.py` gives `500` with `TypeError: student_detail() got an unexpected keyword argument 'id'`, because the route parameter no longer matches the view argument. Changing it back fixes it.

