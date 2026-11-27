# Experiment 15 Report

## Objective

Install Django, set up a project, and build a simple To-Do application with SQLite that supports Create, Read, Update and Delete (CRUD).

## Work Completed

1. Created the folder `django_todo_app`, a virtual environment with `python -m venv venv`, and installed Django with `pip install django` (`python -m django --version` → `6.1.2`).
2. Created the project in the current folder with `django-admin startproject todo_project .`, which generated `manage.py` and the `todo_project/` package (`settings.py`, `urls.py`, `wsgi.py`, `asgi.py`, `__init__.py`).
3. Created the app with `python manage.py startapp todo` and added `'todo'` to `INSTALLED_APPS` in `settings.py`.
4. Defined the `Task` model in `todo/models.py` with `title` (`CharField`, max 200), `completed` (`BooleanField`, default `False`) and `created_at` (`DateTimeField`, `auto_now_add`).
5. Ran `python manage.py makemigrations todo`, which created `todo/migrations/0001_initial.py`, then `python manage.py migrate`, which created the tables in `db.sqlite3`.
6. Created an admin account with `python manage.py createsuperuser` and registered `Task` in `todo/admin.py`.
7. Wrote the views `task_list`, `add_task`, `toggle_task` and `delete_task` in `todo/views.py`.
8. Added the app routes in `todo/urls.py` and included them from `todo_project/urls.py` with `path('', include('todo.urls'))`.
9. Created the templates `todo/templates/todo/task_list.html` and `add_task.html`. The add form includes Django's `csrf_token` template tag.
10. Started the server with `python manage.py runserver`.

### Results observed

```
$ python manage.py check
System check identified no issues (0 silenced).

$ python manage.py showmigrations todo
todo
 [X] 0001_initial
```

| Operation | Action | Result |
|-----------|--------|--------|
| Read | Open `/` with no tasks | `200`, "No tasks yet." |
| Create | Add "Finish Experiment 15" | `POST /add/ 302`, task shown in the list |
| Create | Add "Write the lab report" | Shown above the first task (newest first) |
| Update | "Toggle" on "Finish Experiment 15" | `GET /toggle/1/ 302`, `completed` = `True`, title shown with strikethrough |
| Delete | "Delete" on "Write the lab report" | `GET /delete/2/ 302`, task removed |
| Admin | Open `/admin/` | `302` redirect to the admin login page |

Tasks are stored in `db.sqlite3`, so they are still there after the server is stopped and started again.

## manage.py commands used

| Command | Purpose |
|---------|---------|
| `startapp todo` | Create the `todo` app |
| `makemigrations todo` | Generate the migration from `models.py` |
| `migrate` | Apply migrations and create the tables |
| `createsuperuser` | Create an admin account |
| `runserver` | Start the development server on port 8000 |
| `check` | Validate the project |
| `showmigrations todo` | List the app's migrations |

## Conclusion

Django follows the Model-View-Template pattern: the model describes the table, the views handle requests and query the database through the ORM, and the templates render the HTML. Migrations turn changes in `models.py` into SQL, so the table was created without writing SQL by hand, and the admin panel works for the model with one line in `admin.py`.

---

## Lab Assignment — static files, extends and include

### Objective

Extend the To-Do application to show the use of a `static` folder (serving CSS, JavaScript and images) and the use of `extends` and `include` so the templates are modular and reusable.

### Work Completed

1. Created a virtual environment inside `django_todo_app/` (`python3 -m venv venv`), installed Django (`6.1.3`) and added `requirements.txt` with `Django==6.1.3`.
2. Created the app-level static folder `todo/static/todo/` with `css/style.css`, `js/script.js` and `images/logo.png`. The inner `todo/` folder namespaces the files so they cannot clash with another app's `style.css`.
3. Created `todo/templates/todo/base.html`. It loads the `static` template library, links the stylesheet in the head and the script (with `defer`) at the end of the body using the `static` tag, includes the header and footer, and defines two blocks: `title` and `content`.
4. Created the reusable fragments in `todo/templates/todo/includes/`:
   - `header.html` — logo (through the `static` tag, `alt="To-Do App logo"`) and links to the task list and the add page (through the `url` tag). It loads the `static` library itself, because an included template does not inherit the libraries loaded by the page that includes it.
   - `footer.html` — experiment name, student name and SAP ID.
   - `task_item.html` — one task row: the title (struck through when completed), Toggle and Delete links.
5. Rewrote `task_list.html` and `add_task.html` to start with the `extends` tag pointing at `todo/base.html`. Each page now only fills the `title` and `content` blocks. The `for` loop in `task_list.html` uses `include` … `with task=task` to render each row from `task_item.html`. The page text, the Toggle / Delete links and the add form (with the `csrf_token` tag) are the same as before.
6. `style.css` gives the pages a header bar, a card for the content and a media query that stacks the header and the add form below 600px. `script.js` puts the cursor in the title box on `/add/`, asks "Delete this task?" before following a Delete link, and logs a message to the Console.
7. Changed `Task.objects.get(id=task_id)` to `get_object_or_404(Task, id=task_id)` in `toggle_task` and `delete_task`, so a missing id returns `404` instead of a server error. Nothing else in the views or URLs changed.

### Results observed

```
$ python manage.py check
System check identified no issues (0 silenced).

$ python manage.py findstatic todo/css/style.css
Found 'todo/css/style.css' here:
  …/django_todo_app/todo/static/todo/css/style.css
```

Tested with `runserver` on port 8015 and `curl` (the CSRF token was read from the form and sent back with the `csrftoken` cookie, like a browser does):

| Request | Result |
|---------|--------|
| `GET /` | `200`, "No tasks yet.", HTML contains the included header and footer, `/static/todo/css/style.css` and `/static/todo/js/script.js` |
| `GET /add/` | `200`, same header and footer, form with the CSRF hidden input |
| `POST /add/` "Finish Experiment 15", "Write the lab report" | `302` each, both listed, newest first, each row rendered from `includes/task_item.html` |
| `POST /add/` without a CSRF token | `403` |
| `GET /toggle/1/` | `302`, "Finish Experiment 15" shown with strikethrough |
| `GET /delete/2/` | `302`, "Write the lab report" removed |
| `GET /toggle/99999/`, `GET /delete/99999/` | `404` |
| `GET /static/todo/css/style.css` | `200 text/css` |
| `GET /static/todo/js/script.js` | `200 text/javascript` |
| `GET /static/todo/images/logo.png` | `200 image/png` |
| `GET /admin/todo/task/` after logging in | `200`, task listed |

In the browser the Console showed only "To-Do App script.js loaded from the static folder.", the title box had focus on `/add/`, and at a 375px-wide window the header stacked without sideways scrolling.

### extends vs include

| | `extends` | `include` |
|-|-----------|-----------|
| Used in | `task_list.html`, `add_task.html` | `base.html`, `task_list.html` |
| Points to | `base.html` (the layout) | `includes/header.html`, `includes/footer.html`, `includes/task_item.html` (fragments) |
| How it works | The child takes the whole parent page and replaces its blocks | The fragment is rendered in place, with the current context (plus any `with` values) |
| Must be | The first tag in the template | Anywhere |

The page skeleton, stylesheet and script are now written once in `base.html`, and changing the header or footer changes every page.

---

## Experiment 15 (v2 sheet) — Task Tracker

### Objective

Build the To-Do application from the v2 sheet with POST-only state changes, then extend it with a customised Django Admin, template inheritance (`base.html`, `header.html`, `footer.html`) and static CSS, JavaScript and image files, and finish the final assignment: a branded, responsive Task Tracker.

### Work Completed

1. Created the folder `django_todo_v2/` and a virtual environment (`python3 -m venv venv`), then ran `python -m pip install django` (`python -m django --version` → `6.1.3`). `requirements.txt` has `Django==6.1.3`.
2. Ran `django-admin startproject todo_project .` and `python manage.py startapp todo`, and added `'todo'` to `INSTALLED_APPS`.
3. **Section 7 — working To-Do app.** Wrote the `Task` model (`title`, `completed`, `created_at`, `__str__`), ran `python manage.py makemigrations todo` (created `todo/migrations/0001_initial.py`) and `python manage.py migrate`. Wrote the views from the sheet: `add_task` strips the title and ignores blank ones; `toggle_task` and `delete_task` use `require_POST` and `get_object_or_404`, and toggle saves only the `completed` field. Added the named routes in `todo/urls.py` and included them from `todo_project/urls.py`. Created the first `task_list.html` and `add_task.html`, where toggle and delete are POST forms with the `csrf_token` tag. CRUD was tested before the templates were changed.
4. **Section 8 — Django Admin.** Replaced `todo/admin.py` with the `TaskAdmin` class registered with `@admin.register(Task)` (`list_display`, `list_filter`, `search_fields`, `list_editable`). Created a superuser with `python manage.py createsuperuser` and checked the task list in `/admin/todo/task/`. `apps.py` was kept as `startapp` created it.
5. **Section 9 — template inheritance.** Created `header.html`, `footer.html` and `base.html` in `todo/templates/todo/`, then replaced `task_list.html` and `add_task.html` with versions that use the `extends` tag and fill the `title` and `content` blocks.
6. **Section 10 — static files.** Created `todo/static/todo/css/style.css` and `todo/static/todo/js/app.js` from the sheet and added `todo/static/todo/images/logo.png` (80×80 PNG, a white tick on a blue rounded square). Updated `header.html` to show the logo with the `static` tag and added the `load static` line at the top of it. `STATIC_URL = 'static/'` was already in `settings.py`; no other setting was needed.
7. **Section 11 — final assignment.**
   - `task_list.html` fills the `extra_css` block with a page-only style for the empty-list message.
   - `add_task.html` fills the `extra_js` block with a page-only script that shows "0 / 200 characters" under the input and updates it while typing.
   - `app.js` also asks "Delete this task?" before a delete form is submitted (the delete form has the class `delete-form`). The server still requires POST and a CSRF token, so this is only a safeguard in the page.
   - `footer.html` has a second line with the student name and SAP ID.
   - `style.css` keeps the sheet's rules and adds a few at the end: logo lined up with the title, character-counter style, footer spacing and a visible focus outline.

### Results observed

```
$ python manage.py check
System check identified no issues (0 silenced).

$ python manage.py makemigrations --check --dry-run
No changes detected

$ python manage.py showmigrations todo
todo
 [X] 0001_initial

$ python manage.py findstatic todo/css/style.css todo/js/app.js todo/images/logo.png
Found 'todo/css/style.css' here:
  …/django_todo_v2/todo/static/todo/css/style.css
Found 'todo/js/app.js' here:
  …/django_todo_v2/todo/static/todo/js/app.js
Found 'todo/images/logo.png' here:
  …/django_todo_v2/todo/static/todo/images/logo.png
```

The server ran on port 8016 and was tested with `curl`. For each POST the CSRF token was read from the rendered form and sent back with the `csrftoken` cookie:

| Operation | Request | Result |
|-----------|---------|--------|
| Read (empty) | `GET /` | `200`, "No tasks yet. Add your first task." |
| Form | `GET /add/` | `200`, title input with `maxlength="200"` and `required`, CSRF hidden input |
| Create | `POST /add/` "Buy groceries", then "Finish Experiment 15 report" | `302` → `/`, both listed, newest first |
| Create (blank) | `POST /add/` with a title of spaces | `302`, nothing saved |
| CSRF | `POST /add/` without a token | `403`, nothing saved |
| Update | `GET /toggle/1/` | `405` (POST only) |
| Update | `POST /toggle/1/` | `302`, title gets the `completed` class (strikethrough), button reads "Mark incomplete" |
| Update | `POST /toggle/1/` again | `302`, back to incomplete |
| Delete | `GET /delete/2/` | `405` (POST only) |
| Delete | `POST /delete/2/` | `302`, task removed |
| Missing id | `POST /toggle/99999/`, `POST /delete/99999/` | `404` |
| Static | `GET /static/todo/css/style.css` | `200 text/css` |
| Static | `GET /static/todo/js/app.js` | `200 text/javascript` |
| Static | `GET /static/todo/images/logo.png` | `200 image/png` |
| Persistence | Stop and start `runserver` | Tasks still listed |

Server log for the same run:

```
"GET / HTTP/1.1" 200 2030
"GET /add/ HTTP/1.1" 200 2632
"POST /add/ HTTP/1.1" 302 0
"POST /add/ HTTP/1.1" 403 2908
"GET /toggle/1/ HTTP/1.1" 405 0
"POST /toggle/1/ HTTP/1.1" 302 0
"GET /delete/2/ HTTP/1.1" 405 0
"POST /delete/2/ HTTP/1.1" 302 0
"POST /toggle/99999/ HTTP/1.1" 404 3248
"POST /delete/99999/ HTTP/1.1" 404 3528
```

Rendered HTML of `/` and `/add/`: both contain `<header class="site-header">` with the logo (`src="/static/todo/images/logo.png"`, `alt="Task Tracker logo"`) and the navigation, and `<footer class="site-footer">` with "Task Tracker — Django learning project". The titles come from the child templates ("My Tasks | Task Tracker", "Add Task | Task Tracker").

Browser check:

- Console shows only "Task Tracker JavaScript loaded." on both pages, with no errors.
- `style.css` is applied (grey page background, white panels, blue and red buttons).
- On `/add/` the title input has focus, and typing "Read chapter 4" shows "14 / 200 characters".
- Pressing Delete and choosing Cancel in the confirm box keeps the task.
- At a 375px-wide window the header and each task row stack vertically, with no sideways scrolling.

### Django Admin

| Request | Result |
|---------|--------|
| `GET /admin/` (not logged in) | `302` → `/admin/login/?next=/admin/` |
| `POST /admin/login/` with the superuser | `302` → `/admin/` |
| `GET /admin/` | `200`, "Todo" app with "Tasks" |
| `GET /admin/todo/task/` | `200`, columns Title, Completed, Created at; "By completed" filter; search box; a `completed` checkbox in each row (`list_editable`) |
| `GET /admin/todo/task/?q=groceries` | Only "Buy groceries" |
| `GET /admin/todo/task/?completed__exact=1` | Only the completed task |

### admin.py vs apps.py

- `admin.py` connects models to the admin site. Here `@admin.register(Task)` registers `Task` with the `TaskAdmin` class, which chooses the columns (`list_display`), the sidebar filter (`list_filter`), the searchable fields (`search_fields`) and the fields that can be edited from the list (`list_editable`).
- `apps.py` holds the app's configuration class, `TodoConfig`, with the app's `name` (and optionally a `verbose_name` and default primary-key type). Its `ready()` method is for startup code such as importing signal handlers. It is not where models are registered. The app is enabled by listing `'todo'` (or `'todo.apps.TodoConfig'`, not both) in `INSTALLED_APPS`.

### extends vs include

- `extends` (first tag in `task_list.html` and `add_task.html`) makes the page inherit the full document from `base.html`. The child only fills the blocks the parent defines: `title`, `content`, `extra_css`, `extra_js`.
- `include` (used in `base.html`) inserts a fragment, `header.html` or `footer.html`, at that spot. It has no blocks. Each fragment loads the template libraries it uses, which is why `header.html` has its own `load static`.
- The rule: `extends` for the overall page structure, `include` for pieces of markup repeated on many pages.

### Final assignment — requirements

| Requirement | How it is met |
|-------------|---------------|
| F1 Display all tasks on the home page | `task_list` view, newest first |
| F2 Add tasks | `/add/` form, `POST` creates the row |
| F3 Mark complete / incomplete | `POST /toggle/<id>/`, button text changes |
| F4 Delete tasks | `POST /delete/<id>/` |
| F5 Message when there are no tasks | "No tasks yet. Add your first task." (styled through `extra_css`) |
| F6 Tasks kept after restart | Stored in SQLite (`db.sqlite3`) |
| F7 State changes are POST with CSRF tokens | `require_POST` on toggle/delete, `csrf_token` tag in all three forms, `403` without it |
| F8 Admin with list display, filter, search | `TaskAdmin` in `admin.py` |
| T1 `base.html` with document, title block, stylesheet, header include, content block, footer include, shared JS | Yes, plus `extra_css` and `extra_js` blocks |
| T2 `header.html` with name/logo and navigation | Logo, "Task Tracker", "All tasks", "Add task" |
| T3 `footer.html` with a footer message | "Task Tracker — Django learning project" and the student line |
| T4 Both pages extend `base.html` | Yes |
| T5 `include` for header and footer | In `base.html` |
| T6 Named URL routes with the `url` tag | `task_list`, `add_task`, `toggle_task`, `delete_task`; no hardcoded app paths |
| T7 At least one page-specific block | `extra_css` in `task_list.html`, `extra_js` in `add_task.html` |
| S `css/style.css`, `js/app.js`, `images/logo.png` under `todo/static/todo/` | All three, linked with the `static` tag, script loaded with `defer`, logo has `alt` text, media query for narrow screens, JavaScript only improves the page (validation is still done by the view) |

### Final assignment — testing checklist

| Check | Result |
|-------|--------|
| Home page lists tasks correctly | Pass |
| Adding a task creates a database record | Pass |
| Complete/incomplete state can be changed | Pass |
| Deleting a task removes it | Pass |
| Empty task list has a helpful message | Pass |
| POST forms contain the CSRF token | Pass (4 tokens for 2 tasks on `/`, 1 on `/add/`) |
| Both page templates extend `base.html` | Pass |
| Header and footer are included from separate templates | Pass |
| CSS loads and changes the page appearance | Pass |
| JavaScript loads without Console errors | Pass |
| Logo/image loads with correct alternative text | Pass |
| Layout remains usable on a narrow screen | Pass (375px) |
| Django Admin shows tasks with list display, filter, and search | Pass |
| Tasks remain in the database after a server restart | Pass |

### Conclusion

The v2 application keeps the same model, views and URLs as a plain CRUD app but is safer: toggle and delete only accept POST with a CSRF token, and a missing id gives `404`. `admin.py` gives staff a searchable, filterable task list without writing extra pages, while `apps.py` only describes the app. `base.html` holds the page structure once, `header.html` and `footer.html` are shared through `include`, and the two pages only fill blocks. CSS, JavaScript and the logo are served from the app's `static/todo/` folder through the `static` tag, so the templates never hardcode asset paths.
