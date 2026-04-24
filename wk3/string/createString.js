/**
 * Creating a string - 2 ways
 * 1. Literals
 *  - Single Quote
 *  - Double Quote
 *  - Template Literals (backticks)
 * 2. Objects
 * 
 */

let str1 = 'Hello, World!'; // Using single quotes
let str2 = "Hello, World!"; // Using double quotes
let str3 = `Hello, World!`; // Using template literals - Preferable for multi-line strings and string interpolation
let str4 = String('Hello, World!'); // Using String constructor - Not recommended for creating strings

console.log(str1); // Hello, World!
console.log(str2); // Hello, World!
console.log(str3); // Hello, World!
console.log(str4); // Hello, World!

console.log(str1 === str2); // true
console.log(str1 === str3); // true
console.log(str1 === str4); // true
