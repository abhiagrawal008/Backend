// 3.1 let and const
// Run: node es6/01-let-const.js

// var — function-scoped, can be redeclared
var x = 10;
var x = 20; // allowed

// let — block-scoped, cannot be redeclared in same scope
let y = 10;
// let y = 20; // Error!

// const — block-scoped, cannot be reassigned
const z = 30;
// z = 40; // Error!

// Block scope demonstration
if (true) {
    let blockVar = "inside";
    var funcVar = "outside";
}
// console.log(blockVar); // ReferenceError
console.log(funcVar);     // "outside"
