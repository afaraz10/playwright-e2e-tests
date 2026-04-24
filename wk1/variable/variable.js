/**
 * Variables rules:
 * - Must start with a letter, underscore (_), or dollar sign ($)
 * - Can contain letters, numbers, underscores, or dollar signs
 * - Are case-sensitive 
 * - Cannot be a reserved keyword
 * Variable naming conventions:
 * - camelCase: myVariableName
 * - snake_case: my_variable_name
 * - PascalCase: MyVariableName
 * - kebab-case: my-variable-name (not allowed in JavaScript)
 * Best practices:
 * - Use descriptive names for variables
 * - Avoid using single-letter variable names (except for loop counters)
 * - Use const for variables that won't be reassigned and let for variables that will be reassigned
 * - Avoid using var (due to its function scope and hoisting behavior)
 */

// let greeting = "Hello, World!", greeting1 = "Good, Morning!"
// console.log(greeting, greeting1);

// // function greeting() {
// //     //TODO
// // }

// /**
//  * var, let and const use cases
//  */

// // let
// let val = 0
// val = 10
// console.log("The val: ", val);

// // const
// let APP_URL = "https://example.com/api" 
// console.log(APP_URL);


//let count = 0
const count = 0

if(true){
    // let count = 10
    const count = 10
    console.log("The value of count inside if block: ", count); // Output: 10
}
console.log("The value of count outside if block: ", count); // Output: 0