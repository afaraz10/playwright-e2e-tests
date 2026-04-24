/**
 * Return Statement
 * 
 * @scenario
 * 1. REturn a single primitive value
 * 2. Return an expression [that evaluates to a value]
 * 3. Return an object type
 * 4. Return a function itself
 * 5. Return statement in conditional statements
 * 
 * 
 * 
 */
// function addTwoNumbers(num1, num2) {
//     //return num1 + num2;
//     let sum = num1 + num2;
//     return {total: sum};   
// }

// // returning a function itself
// function addTwoNumbers(num1, num2) {
//   return function() {
//     return num1 + num2;
//     }
// }

// // calling the function
// // let total = addTwoNumbers(2, 2);
// // console.log(total); // 4

// // calling returned function
// let total = addTwoNumbers(2, 2);
// console.log(total()); // 4


// return statement in conditional statements
function addTwoNumbers(num1, num2) {
  if (!num1){
    return
  }
    let sum = num1 + num2;
    return sum;
}

// calling statement in conditional statements
let total = addTwoNumbers(undefined, 2);
console.log(total); 

