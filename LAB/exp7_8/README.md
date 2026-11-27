# exp7_8
Experiment 7 & 8: ES6, DOM Manipulation, and Event Handling

- [Open experiment report](REPORT.md)
- Practical exercise: [todo/index.html](todo/index.html) · DOM: [dom/index.html](dom/index.html) · Events: [events/index.html](events/index.html) · ES6: [es6/](es6)

## Part A: ES6 features (`es6/`)

| File | Section |
|------|---------|
| [es6/01-let-const.js](es6/01-let-const.js) | 3.1 `let` and `const` |
| [es6/02-arrow-functions.js](es6/02-arrow-functions.js) | 3.2 Arrow functions |
| [es6/03-template-literals.js](es6/03-template-literals.js) | 3.3 Template literals |
| [es6/04-destructuring.js](es6/04-destructuring.js) | 3.4 Destructuring |
| [es6/05-spread-rest.js](es6/05-spread-rest.js) | 3.5 Spread and rest operators |
| [es6/06-default-parameters.js](es6/06-default-parameters.js) | 3.6 Default parameters |
| [es6/07-classes.js](es6/07-classes.js) | 3.7 Classes (`extends`, `super`, `static`) |
| [es6/modules/](es6/modules): [math.js](es6/modules/math.js), [main.js](es6/modules/main.js), [index.html](es6/modules/index.html) | 3.8 Modules (`import` / `export`), loaded with `<script type="module">` |
| [es6/09-promises-async-await.js](es6/09-promises-async-await.js) | 3.9 Promises and async/await |
| [es6/10-enhanced-object-literals.js](es6/10-enhanced-object-literals.js) | 3.10 Enhanced object literals |

## Part B: DOM manipulation (`dom/`)

| File | Sections |
|------|----------|
| [dom/index.html](dom/index.html) + [dom/script.js](dom/script.js) | 4.2 selecting, 4.3 content, 4.4 attributes, 4.5 styles, 4.6 creating and adding, 4.7 removing, 4.8 traversing |

## Part C: Event handling (`events/`)

| File | Sections |
|------|----------|
| [events/index.html](events/index.html) + [events/script.js](events/script.js) | 5.2 three ways to attach handlers, 5.4 event object, 5.5 keyboard events, 5.6 form events, 5.7 bubbling, 5.9 event delegation |
| [events/stop-propagation.html](events/stop-propagation.html) + [events/stop-propagation.js](events/stop-propagation.js) | 5.8 `stopPropagation()` and `preventDefault()` (own page so it does not cancel the 5.7 bubbling demo) |

## Practical exercise: Interactive To-Do List (`todo/`)

| File | What it is |
|------|------------|
| [todo/index.html](todo/index.html) + [todo/app.js](todo/app.js) | Add a task (button or Enter), click a task to mark it done, Delete to remove it |

## How to run

ES6 scripts (Node.js):

```bash
cd exp7_8
node es6/01-let-const.js
node es6/02-arrow-functions.js
node es6/03-template-literals.js
node es6/04-destructuring.js
node es6/05-spread-rest.js
node es6/06-default-parameters.js
node es6/07-classes.js
node es6/09-promises-async-await.js
node es6/10-enhanced-object-literals.js
```

HTML pages: ES modules do not load from `file://`, so serve the folder first:

```bash
cd exp7_8
python3 -m http.server 8000
```

Then open these and press F12 → Console (or use *Open with Live Server* in VS Code):

- http://localhost:8000/es6/modules/ (3.8 modules)
- http://localhost:8000/dom/ (Part B)
- http://localhost:8000/events/ and http://localhost:8000/events/stop-propagation.html (Part C)
- http://localhost:8000/todo/ (practical exercise)

> `node es6/modules/main.js` does not work in this repo because the root `package.json` sets `"type": "commonjs"`. As the sheet says, the modules run in the browser with `type="module"`.
