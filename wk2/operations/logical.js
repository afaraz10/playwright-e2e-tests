/**
 * Logical Operators
 * 1. &&
 * 2. ||
 * 3. !
 * 
 * Two main purposes:
 * 1. In conditional statements (if, while, for)
 * 2. To have a default value
 * 
 */
// // Use case 1: AND (&&) check if given val is text

// let val = "Monday"
// if (typeof val === "string" && val.length > 1) {
//     console.log(`Given value : ${val} is valid string`);
// } else {
//     console.log(`Given value : ${val} is not valid string`);

// }


/**
 * Logical Operator OR (||)
 * 
 * 
 */

// // Check if given day is weekend or not

// let day = "Sunday"

// if (day === "Saturday" || day === "Sunday") {
//     console.log(`Given day : ${day} is a weekend`);
// } else {
//     console.log('Given day : ${day} is not a weekend');
// }


/**
 * Logical Operator NOT (!)
 * 
 * 
 */
// // Check if both first and last name is provided

// let firstName = "John";
// // let firstName = ""; // falsy value
// // let firstName = null; // falsy value
// // let firstName = undefined; // falsy value
// // let firstName = 0; // falsy value

// let lastName = "";

// if (!firstName || !lastName) {
//     console.log(`One of the names: ${firstName} or ${lastName} is not a valid data`);
// }


/**
 * Logical Operator - OR (||)
 * 
 * @use
 * To assign a default value
 * 
 */

// // let targetBrowser = null
// let targetBrowser

// let browser = targetBrowser || "chrome"
// console.log(browser);

/**
 * Ternary Operator (?)
 * @syntax
 * <expression> ? "val1" : "val2"
 */

// Use case: Set log level for different run environment



// // Basic Use
let runner = "local"
// let loglevel = runner === "local" ? "Info" : "Error"
// console.log(loglevel);

// Advanced use
//let runner = "remote"
let loglevel = runner === "local" ? "Info" : runner === "cloud" ? "Silent" : "Error"
console.log(loglevel);


