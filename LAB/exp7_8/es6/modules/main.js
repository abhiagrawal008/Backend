// 3.8 Modules — main.js (imports from math.js)
// Loaded by index.html with <script type="module">

import multiply, { PI, add } from './math.js';

console.log(PI);            // 3.14159
console.log(add(2, 3));     // 5
console.log(multiply(4, 5)); // 20
