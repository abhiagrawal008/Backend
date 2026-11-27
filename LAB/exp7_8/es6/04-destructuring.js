// 3.4 Destructuring
// Run: node es6/04-destructuring.js

// Array destructuring
const colors = ["red", "green", "blue"];
const [first, second, third] = colors;
console.log(first);  // "red"
console.log(second); // "green"

// Skip elements
const [, , thirdColor] = colors;
console.log(thirdColor); // "blue"

// Object destructuring
const person = { name: "Bob", age: 30, city: "Mumbai" };
const { name, age } = person;
console.log(name); // "Bob"
console.log(age);  // 30

// Renaming
const { name: fullName } = person;
console.log(fullName); // "Bob"

// Default values
const { country = "India" } = person;
console.log(country); // "India"
