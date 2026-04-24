/**
 * 1. A total of 8 data types where 7 prinitive and 1 object type
 * 2. typeof operator can be used to check the data type of variable/expression
 * 3. The typof operator returns a string value starting with lowercase
 * 4. A data be represented in three forms: literal, variable, expression
 * 5. Following 6 values will be considered falsy in a boolean context false, undefined, null, 0, NaN, and empty string ""
 * 6. parseInt(), parseFloat(), toString() method can be used to convert datatype
 * 7. Be familiar with these motations: {}, [], /abc/, ""
 * 8. All primitive data types are immutable, meaning that their value cannot be changed once created. However, variables can be reassigned to new values.
 * 9. Why do you need to stick with let or const?
 *   - because let and const support block scoping
 * 10. Except for 'undefined' and 'null', every other 5 primitive wrapper object type (String, Number, Boolean, Symbol, BigInt)
 */

// point: 8

let day = "sunday"
console.log(day); // sunday
console.log(day.toUpperCase()); // SUNDAY
console.log(day); // sunday

let bool = Boolean(true)
let num = Number(10)

console.log(bool); // true
console.log(num); // 10

