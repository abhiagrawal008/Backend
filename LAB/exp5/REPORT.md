# Experiment 5 Report

## Objective

Write JavaScript programs that use arrays, objects and functions, run them both in a browser and in Node.js, and use them to build a small library-book manager (PBL activity).

## Work Completed

1. **Task 1 (`script.js`):** created the `fruits` array and added `'Orange'` with `push()`, created a `student` object and read `student.name` with dot notation, and wrote `greet(name)`, which returns a template-literal greeting. It is called with my name.
2. **Task 2 (`script2.js`):** used the string methods `toUpperCase()`, `toLowerCase()` and `split(" ")`. Did add / read / update on an array (`push()`, `items[0]`, `items[0] = 'Node.js'`) and on an object (`user.age = 25`, `user.name`, `user.role = "Senior Dev"`).
3. **Task 3 (`index.html`):** an HTML page that loads `script.js` with `<script src="script.js"></script>`. The output appears in the browser console (F12).
4. **Task 4:** ran `script.js` and `script2.js` in the terminal with Node.js (v26.9.0).
5. **PBL activity (`pbl/library.js`):**
   - `library`: an array that holds the book objects.
   - `addBook(title, author)`: builds a `{ title, author }` object, pushes it into `library` and returns it.
   - `findBook(title)`: uses `Array.find()` and compares titles in lower case, so `"clean code"` also finds `"Clean Code"`. It returns `undefined` when there is no match.
   - Tested in Node.js by adding three books, printing the library and searching for two titles that exist and one that does not.

### Results observed

`node script.js`

```
--- Array Demonstration ---
Fruits array: [ 'Apple', 'Banana', 'Mango' ]
After push: [ 'Apple', 'Banana', 'Mango', 'Orange' ]

--- Object Demonstration ---
Student object: { name: 'John Doe', age: 20, course: 'Backend Development' }
Student Name: John Doe

--- Function Demonstration ---
Hello, Abhi Kumar Agrawal! Welcome to Backend Development Lab.
```

`node script2.js`

```
--- String Methods ---
Original: Backend Development
Upper Case: BACKEND DEVELOPMENT
Lower Case: backend development
Split by space: [ 'Backend', 'Development' ]

--- Array Methods ---
After Adding: [ 'Node', 'Express', 'MongoDB' ]
First Item (Read): Node
After Updating: [ 'Node.js', 'Express', 'MongoDB' ]

--- Object Methods ---
After Adding Key: { name: 'John', role: 'Dev', age: 25 }
User Name (Read): John
After Updating Role: { name: 'John', role: 'Senior Dev', age: 25 }
```

`index.html` in Chrome: the page shows the heading and the note, and the console shows the same messages as `node script.js` (from `--- Array Demonstration ---` to `Hello, Abhi Kumar Agrawal! Welcome to Backend Development Lab.`) with no errors.

`node pbl/library.js`

```
--- Adding Books ---
Added: { title: 'The Alchemist', author: 'Paulo Coelho' }
Added: { title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam' }
Added: { title: 'Clean Code', author: 'Robert C. Martin' }

--- Library ---
All books: [
  { title: 'The Alchemist', author: 'Paulo Coelho' },
  { title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam' },
  { title: 'Clean Code', author: 'Robert C. Martin' }
]
Total books: 3

--- Finding Books ---
Search "Wings of Fire": { title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam' }
Search "clean code": { title: 'Clean Code', author: 'Robert C. Martin' }
Search "Harry Potter": Book not found
```

## Conclusion

Arrays keep an ordered list that can grow with `push()` and be read or changed by index. Objects group related values under keys that can be added or updated at any time. Functions wrap a piece of logic so it can be called again with different inputs. The same `script.js` ran unchanged in Node.js and in the browser. In the PBL activity, an array of book objects with `addBook` and `findBook` worked as a simple in-memory store for adding and searching records.
