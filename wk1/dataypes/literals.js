/**
 * 1. String
 * 2. Number
 * 3. Boolean
 * 4. Object
 * 5. Array
 * 6. Regexp
 * 7. Undefined and null
 */

// string
let str = 'Hello'
let str1 = "Hello"
let str3 = `${str} World!`
console.log(str3);

// number
let num = 5
let num2 = 5.5

// boolean
let bool = true

// Object
let obj = {}

// Array
let arr = []

// Regexp
let regex = /abc/

// undefined and null
let val1 = undefined
let val2 = null

let val3
let tempObj = null

console.log(`The type of string is: ${typeof str}`);
console.log(`The type of number is: ${typeof num}`);
console.log(`The type of boolean is: ${typeof bool}`);
console.log(`The type of object is: ${typeof obj}`);   
console.log(`The type of array is: ${typeof arr}`);
console.log(`The type of regex is: ${typeof regex}`);
console.log(`The type of undefined is: ${typeof val1}`);
console.log(`The type of null is: ${typeof val2}`);
console.log(`The type of val3 is: ${typeof val3}`);
console.log(`The type of tempObj is: ${typeof tempObj}`);   
