# Exercise 3 — Compare

Opened the Bootstrap file and the Tailwind file side by side and counted every class name written inside `class="..."`.

## Class count

| File | Elements with a `class` | Total class names | Different class names | Classes per element (avg) | Longest class list |
|------|-------------------------|-------------------|-----------------------|---------------------------|--------------------|
| `bootstrap/index.html` (Task 4) | 47 | **85** | 51 | 1.8 | 4 |
| `tailwind/index.html` (Task 8) | 34 | **124** | 59 | 3.6 | 9 |
| `exercise1-bootstrap-form.html` (page + form) | 65 | **113** | 57 | 1.7 | 4 |
| `exercise2-tailwind-form.html` (page + form) | 49 | **175** | 66 | 3.6 | 9 |

Contact form section on its own: Bootstrap 28 class names, Tailwind 51.

Longest lists:

- Bootstrap: `<nav class="navbar navbar-expand-lg navbar-dark bg-dark">` (4)
- Tailwind: `<section class="max-w-6xl mx-auto px-4 py-16 flex flex-col lg:flex-row items-center gap-12">` (9). The "Learn More" outline button also has 9.

Command used to count the total class names in a file:

```bash
grep -o 'class="[^"]*"' bootstrap/index.html | sed 's/class="//; s/"$//' | tr ' ' '\n' | grep -c .
```

## Which file has more total class names?

The **Tailwind** file: 124 against 85, about 1.5 times as many (175 against 113 with the contact form). The Bootstrap page actually has more elements with a class (47 against 34), because its navbar and cards use extra wrapper elements such as `nav-item` and `card-body`. Each of those elements needs only one or two classes, though. In Tailwind every element lists each style it needs, so a single element can carry 9 classes.

## Which is easier to read?

The **Bootstrap** file is easier to read. Names like `navbar`, `card`, `card-body` and `btn-primary` say what the element *is*, so the structure of the page is clear at a glance. The Tailwind file says how each element *looks* (`px-6 py-3 rounded-lg font-semibold hover:bg-blue-700`), so you have to read the whole list to picture it. The advantage of Tailwind is that nothing is hidden: you can see every style in the HTML without looking up what a component class does.
