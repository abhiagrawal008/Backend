# Experiment 7 & 8 Report

## Objective

Use the main ES6 features of JavaScript, change an HTML page from JavaScript through the DOM, respond to user actions with event listeners, and combine all three in an interactive To-Do list.

## Work Completed

### Part A: ES6 (`es6/`)

1. **3.1 `let` and `const`:** `var` redeclaration, block-scoped `let` and `const`. The lines that would throw (`let y = 20`, `z = 40`, `console.log(blockVar)`) stay commented out, as in the sheet.
2. **3.2 Arrow functions:** the sheet declares `add` twice (a normal function and an arrow function). In one file Node stops with `SyntaxError: Identifier 'add' has already been declared`, so the normal function is named `addTraditional`. Both return 7.
3. **3.3 to 3.7:** template literals, array and object destructuring (skipping, renaming, default values), spread and rest, default parameters, and classes with `extends`, `super` and a `static` method. One file each, code as in the sheet.
4. **3.8 Modules:** `math.js` exports `PI`, `add` and a default `multiply`, `main.js` imports them, and `index.html` loads `main.js` with `<script type="module">` as the sheet notes. Running `node main.js` directly fails in this repo because the root `package.json` sets `"type": "commonjs"`.
5. **3.9 Promises and async/await:** a Promise resolved by `setTimeout` after 1 second, used once with `.then()` and once with `async`/`await` inside `try/catch`.
6. **3.10 Enhanced object literals:** shorthand properties, shorthand methods and computed property names.

### Part B: DOM manipulation (`dom/`)

7. `index.html` has the sheet's `#container` with two `.text` paragraphs, plus the elements the other snippets select: an `<h1>`, an `<a>`, a `.box`, a `.remove-me` paragraph and an `.item` list item. `script.js` runs 4.2 to 4.8 in order. Each section is in its own `{ }` block because 4.2 and 4.6 both declare `const container`.

### Part C: Event handling (`events/`)

8. `index.html` and `script.js` cover:
   - 5.2: an HTML attribute, a DOM property and `addEventListener`, all on the same button.
   - 5.4: the event object.
   - 5.5: `keydown` on `document`.
   - 5.6: form `submit` with `preventDefault()`, and the `input` event.
   - 5.7: bubbling from `#inner` to `#outer`.
   - 5.9: delegation on `#taskList`.
9. 5.8 is on `stop-propagation.html`. Its `stopPropagation()` listener uses the same `#inner` as 5.7, and on one page it would stop the bubbling that 5.7 is meant to show. The page keeps the outer listener from 5.7 so the effect can be seen, and adds the `preventDefault()` link.

### Practical exercise: To-Do list (`todo/`)

10. `index.html` and `app.js` as in section 6:
    - a `Task` class, and a `tasks` array updated with spread, `filter` and `map`;
    - `renderTasks()` builds the list with `createElement` and `dataset`;
    - tasks are added with the Add button or the Enter key;
    - one delegated click listener on the list handles marking done and deleting.

### Results observed

ES6 scripts (Node.js v26.9.0):

```
$ node es6/01-let-const.js
outside

$ node es6/02-arrow-functions.js
7
7
25

$ node es6/03-template-literals.js
Sum: 8
Upper: ALICE

$ node es6/04-destructuring.js
red
green
blue
Bob
30
Bob
India

$ node es6/05-spread-rest.js
[ 1, 2, 3, 4, 5, 6 ]
{ a: 1, b: 2, c: 3 }
10
10
[ 20, 30, 40 ]

$ node es6/06-default-parameters.js
Hello, Guest!
Hello, Alice!
Hi, Bob!

$ node es6/07-classes.js
Rex says Woof
Rex is fetching the ball.
Animals are living beings.

$ node es6/09-promises-async-await.js
Data loaded
Data loaded

$ node es6/10-enhanced-object-literals.js
value
```

Both `Data loaded` lines appear after about one second.

3.8 Modules, browser console for `es6/modules/index.html`:

```
3.14159
5
20
```

DOM page (`dom/index.html`), console:

```
2
First paragraph
Second paragraph
https://developer.mozilla.org
true
```

Page after the script ran:

| Section | Result |
|---------|--------|
| 4.3 | `<h1>` shows "Visible Text" (the last of `textContent`, `innerHTML`, `innerText`) |
| 4.4 | link `href` is `https://example.com` and `target` was removed |
| 4.5 | box is blue with 20px text, `class="box highlight active"` (`hidden` removed) |
| 4.6 | the "I am new!" `.card` ends up right after the first paragraph (each insert moves the same element) |
| 4.7 | the `.remove-me` paragraph is gone |
| 4.8 | `parentElement` is the UL, 2 children ("Child 1" first, "Child 2" last), next sibling "Next item", previous sibling "Previous item" |

Events (`events/index.html` and `events/stop-propagation.html`) in Chrome:

| Action | Console / result |
|--------|------------------|
| Click "Click Me" (5.2, 5.4) | two "Clicked!" alerts (the DOM property replaced the HTML attribute handler, plus `addEventListener`), then `Second handler`, `click`, `button`, then mouse X, mouse Y and the time stamp (for example `41`, `176`, `224.1`) |
| Press `a`, then Shift+A (5.5) | `Key pressed: a`, `Code: KeyA`, `Ctrl pressed: false`, `Shift pressed: false`, then the same for `A` with `Shift pressed: true` |
| Type "Abhi" in the text box (5.6) | `Current value: A`, `Ab`, `Abh`, `Abhi` (plus the 5.5 keydown lines) |
| Click Submit (5.6) | `Submitted: Abhi`; the page did not reload |
| Click the inner button (5.7) | `Inner clicked`, then `Outer clicked` |
| Click "Task 2" (5.9) | `Clicked: Task 2`; the item is struck through, and clicking again removes it. An `<li>` added after the page loaded also responds |
| 5.8 page: click the inner button | only `Inner clicked` (no `Outer clicked`) |
| 5.8 page: click the link | `Link clicked but not followed`; still on the same page |

To-Do list (`todo/index.html`):

| Action | List afterwards |
|--------|-----------------|
| Type "Buy milk", click Add | Buy milk (input box cleared) |
| Type "Finish lab record", press Enter | Buy milk, Finish lab record |
| Type "Revise ES6", click Add | 3 tasks, each `<li>` with its own `data-id` |
| Click Add with an empty or spaces-only input | nothing added |
| Click "Buy milk" | Buy milk is struck through (`.done`); clicking again undoes it |
| Click Delete on "Finish lab record" | Buy milk (done), Revise ES6 |
| Delete the other two | empty list |

No page showed an error in the console.

## Conclusion

ES6 features such as `const`/`let`, arrow functions, template literals, destructuring, spread/rest, default parameters, classes, modules and async/await make JavaScript shorter and easier to read. Through the DOM, JavaScript can find, change, create and remove elements without reloading the page. `addEventListener`, the event object, bubbling, `preventDefault()`, `stopPropagation()` and delegation control how the page responds to the user. The To-Do list uses all three together: one array holds the state, `renderTasks()` redraws the list from it, and a single delegated listener handles marking tasks done and deleting them.
