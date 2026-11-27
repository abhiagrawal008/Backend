# exp5
Experiment 5: Programs to demonstrate JavaScript array, object and functions

- [Open experiment report](REPORT.md)
- Task 1: [script.js](script.js) · Task 2: [script2.js](script2.js) · Task 3: [index.html](index.html) · PBL: [pbl/library.js](pbl/library.js)

## Files

| File | Task | What it shows |
|------|------|---------------|
| [script.js](script.js) | Task 1: Basic JavaScript | An array (`fruits` + `push`), an object (`student` + dot notation) and a function (`greet`) |
| [script2.js](script2.js) | Task 2: Advanced JavaScript Methods | String `toUpperCase()`, `toLowerCase()`, `split()`; add, read and update on an array and on an object |
| [index.html](index.html) | Task 3: HTML Integration | Loads `script.js` in the browser; the output is in the console |
| — | Task 4: Node.js Execution | `script.js` and `script2.js` run with `node` (commands below) |
| [pbl/library.js](pbl/library.js) | PBL Activity | `library` array, `addBook(title, author)`, `findBook(title)` and tests for both |

## How to run

```bash
cd exp5
node script.js        # Task 1 (Task 4)
node script2.js       # Task 2 (Task 4)
node pbl/library.js   # PBL activity
```

Task 3: open `index.html` in a browser (or right-click → *Open with Live Server* in VS Code) and press F12 → Console to see the output of `script.js`.
