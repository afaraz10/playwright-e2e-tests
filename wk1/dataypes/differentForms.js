/**
 * A data type can be represented in one of these forms:
 * 1. Literal form
 * 2. Variable
 * 3. Expression
 * 
 */

// string
console.log("Hello!"); //literals
let str = "Hello!" // variable
console.log(str);
console.log("He" + "llo!"); // expression

// boolean
console.log(true); // literals
let bool = true // variable
console.log(bool);
console.log(5 < 10); // expression
console.log(typeof(5 < 10)); // expression

// Function

function sum(num1, num2) {
    return num1 + num2 // return type is a number
}

sum(2, 2)
console.log(sum(2, 2)); // 4
console.log(typeof (sum(2, 2))); // number

