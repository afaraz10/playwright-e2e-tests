/**
 * Comparison Operator
 * 1. == (checks only the value, not the type)
 * 2. === (checks both value and type)
 * 3. != (checks only the value, not the type)
 * 4. !== (checks both value and type)
 * 5. > (greater than)
 * 6. < (less than)
 * 7. >= (greater than or equal to)
 * 8. <= (less than or equal to)
 * @returns boolean
 * 
 * Rules:
 * In most cases, if the two operands are not of the same type
 * JavaScript will attempt to convert them to a common type before making the comparison.
 * This behavior generally results in comparing the operands nummerically.
 * For example, when comparing a string and a number, JavaScript will try to convert the string to a number before performing the comparison.
 * 
 * 
 * 
 */
// Use case 1: Strict equality (== , !==)

let a = "one"
let b = 1

console.log(a == b); // false
console.log(a === b); // false
console.log(+"One"); // NaN

// Not equal
console.log(1 !== 2); // true




