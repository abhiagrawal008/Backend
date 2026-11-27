// 3.10 Enhanced Object Literals
// Run: node es6/10-enhanced-object-literals.js

const name = "Alice";
const age = 25;

// Shorthand property
const person = { name, age };

// Shorthand method
const calculator = {
    add(a, b) { return a + b; },
    subtract(a, b) { return a - b; }
};

// Computed property names
const key = "dynamicKey";
const obj = { [key]: "value" };
console.log(obj.dynamicKey); // "value"
