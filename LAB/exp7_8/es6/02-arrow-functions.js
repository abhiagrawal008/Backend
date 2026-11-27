// 3.2 Arrow Functions
// Run: node es6/02-arrow-functions.js

// Traditional function
// (named addTraditional here because the arrow version below is also called add,
//  and the same name cannot be declared twice in one file)
function addTraditional(a, b) {
    return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// Single parameter — parentheses optional
const square = x => x * x;

// No parameters
const greet = () => "Hello!";

// Multi-line arrow function
const multiply = (a, b) => {
    const result = a * b;
    return result;
};

console.log(addTraditional(3, 4)); // 7
console.log(add(3, 4));      // 7
console.log(square(5));      // 25
