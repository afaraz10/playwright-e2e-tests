/**
 * Named function
 * @definition
 * Function that has a name/identifier.
 * @example
 * function add(a, b) {
 *   return a + b;
 * }
 * 
 * @scenario:
 * 1. Function that returns a value
 * 2. Function that does an action
 * 3. Calling function
 * 4. Any type of data can be provided and no type checking is done
 * 5. More or less args can be provided and -
 *    no check is performed on # number of parameter(s) Vs Number of args received
 * 6. Function name and typeof Operator
 * 
 */

// 1. Function that returns a value
function addTwoNumbers(num1, num2) {
  let sum = num1 + num2;
  return sum;
}

// 2. Function that does an action
function click(element) {
    console.log(`Clicked on the given element: ${element}`);
}

// // 3. Calling function
// let total = addTwoNumbers(5, 5); // 10
// console.log(total);

// click('logInButton'); // Clicked on the given element: logInButton

// // 4. Any type of data can be provided and no type checking is done
// let total = addTwoNumbers("five", "five");
// console.log(total); // fivefive
// let total = addTwoNumbers(5, 5, 5);


// 5. More or less args can be provided and -
//    no check is performed on # number of parameter(s) Vs Number of args received
let total1 = addTwoNumbers(5); // NaN
let total2 = addTwoNumbers(5, 5, 5); // 10

console.log(typeof addTwoNumbers);
console.log(typeof addTwoNumbers(2,2));

