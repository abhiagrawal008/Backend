# exp4
Experiment 4: Create Responsive Web Pages with Bootstrap and Tailwind CSS

- [Open Bootstrap page](bootstrap/index.html) — final Part A page (Task 4, the sheet's `exp04-bootstrap.html`)
- [Open Tailwind page](tailwind/index.html) — final Part B page (Task 8, the sheet's `exp04-tailwind.html`)
- [Open experiment report](REPORT.md)

## Part A: Bootstrap — step-by-step tasks

| File | What it adds |
|------|--------------|
| [bootstrap/tasks/task1.html](bootstrap/tasks/task1.html) | Bootstrap 5.3.3 CSS from the CDN |
| [bootstrap/tasks/task2.html](bootstrap/tasks/task2.html) | `navbar-expand-lg` navbar that collapses to a hamburger below 992px, plus the Bootstrap JS bundle |
| [bootstrap/tasks/task3.html](bootstrap/tasks/task3.html) | Hero section: `row` with two `col-lg-6` columns (stacked on mobile, side by side on desktop) |
| [bootstrap/tasks/task4.html](bootstrap/tasks/task4.html) | "Our Services" card grid (`col-md-6 col-lg-4`, `g-4`, `h-100`) and footer |

## Part B: Tailwind CSS — step-by-step tasks

| File | What it adds |
|------|--------------|
| [tailwind/tasks/task5.html](tailwind/tasks/task5.html) | Tailwind CSS from the CDN script |
| [tailwind/tasks/task6.html](tailwind/tasks/task6.html) | Navbar built from utilities (`bg-gray-900`, `flex justify-between`, `gap-6`) |
| [tailwind/tasks/task7.html](tailwind/tasks/task7.html) | Hero section: `flex-col lg:flex-row` with two `lg:w-1/2` halves |
| [tailwind/tasks/task8.html](tailwind/tasks/task8.html) | Card grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) and footer |

## Exercises

| File | What it contains |
|------|------------------|
| [exercises/exercise1-bootstrap-form.html](exercises/exercise1-bootstrap-form.html) | 1. Bootstrap page with a contact form (`form-group`, `form-label`, `form-control`). Name and Email sit side by side from 768px and stack on phones |
| [exercises/exercise2-tailwind-form.html](exercises/exercise2-tailwind-form.html) | 2. The same contact form recreated in Tailwind (`w-full border rounded px-3 py-2` inputs) |
| [exercises/exercise3-compare.md](exercises/exercise3-compare.md) | 3. Class count of both files: Bootstrap 85, Tailwind 124 class names |

## How to run

Open `bootstrap/index.html` and `tailwind/index.html` in a browser (or right-click → *Open with Live Server* in VS Code) and resize the window. Bootstrap, Tailwind and the placeholder image load from CDNs, so an internet connection is needed.

Or serve the folder:

```bash
cd exp4
python3 -m http.server 8000
# http://localhost:8000/bootstrap/index.html
# http://localhost:8000/tailwind/index.html
```
