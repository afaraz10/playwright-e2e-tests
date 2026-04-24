/**
 * Anonymous function (function expression)
 * @Scenario
 * 1. funciton (without name is assigned to a variable)
 * 2. function with name is assigned to a variable
 * 
 * @usage
 * In callback context (a function requires another function at its argument)
 * 
 */

// 1. funciton (without name is assigned to a variable)
let addTwoNumbers = function(num1, num2) {
    let sum = num1 + num2;
    return sum;
}
console.log(typeof addTwoNumbers);
let val = addTwoNumbers(5, 5);
console.log(val); // 10

// 2. function with name is assigned to a variable
let sumFn = function addTwoNumbers(num1, num2) {
    let sum = num1 + num2;
    return sum;
}
// addTwoNumbers(5, 5); // ReferenceError: addTwoNumbers is not defined
let val2 = sumFn(5, 5);
console.log(val2); // 10


