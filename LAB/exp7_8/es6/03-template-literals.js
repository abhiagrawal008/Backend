// 3.3 Template Literals
// Run: node es6/03-template-literals.js

const name = "Alice";
const age = 25;

// Old way
const msg1 = "Hello, " + name + "! You are " + age + " years old.";

// Template literal
const msg2 = `Hello, ${name}! You are ${age} years old.`;

// Multi-line strings
const html = `
    <div>
        <h1>${name}</h1>
        <p>Age: ${age}</p>
    </div>
`;

// Expressions inside ${}
console.log(`Sum: ${5 + 3}`);       // Sum: 8
console.log(`Upper: ${name.toUpperCase()}`); // Upper: ALICE
