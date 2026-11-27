// Exp 05 - PBL Activity: Library book manager using arrays, objects and functions
// Run in terminal: node pbl/library.js

// 1. Array that stores all the books (each book is an object)
const library = [];

// 2. Add a new book object { title, author } to the library
function addBook(title, author) {
    const book = { title: title, author: author };
    library.push(book);
    return book;
}

// 3. Search for a book by its title (ignores upper/lower case)
//    Returns the book object, or undefined if it is not in the library
function findBook(title) {
    return library.find(book => book.title.toLowerCase() === title.toLowerCase());
}

// 4. Testing the functions with Node.js
console.log('--- Adding Books ---');
console.log('Added:', addBook('The Alchemist', 'Paulo Coelho'));
console.log('Added:', addBook('Wings of Fire', 'A. P. J. Abdul Kalam'));
console.log('Added:', addBook('Clean Code', 'Robert C. Martin'));

console.log('\n--- Library ---');
console.log('All books:', library);
console.log('Total books:', library.length);

console.log('\n--- Finding Books ---');
console.log('Search "Wings of Fire":', findBook('Wings of Fire'));
console.log('Search "clean code":', findBook('clean code'));

const result = findBook('Harry Potter');
console.log('Search "Harry Potter":', result ? result : 'Book not found');
