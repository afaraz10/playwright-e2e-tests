/**
 * Extract substring - use of slice method
 * @param {string} str - The string to extract from
 * @param {number} start - The starting index (inclusive)
 * @param {number} end - The ending index (exclusive)
 * @returns {string} The extracted substring
 * 
 * 
 * 1. Slice method requires start (inclusive) and end index (end index is not included)
 * 2. You can specify only the start index
 * 3. You can specific the neagative range
 * 
 * Scenarios:
 * 1. Extract only yy-mm-dd format
 * 2. Extract year (4 digits) - 0 index
 * 3. Extract month - 5 index
 * 4. Extract day - 8 index
 * 
 */

let dt = "2022-03-26"

// Extract only yy-mm-dd format
let yymmdd = dt.slice(2) // "22-03-26"
console.log(yymmdd);

// Extract year (4 digits) - 0 index
let year = dt.slice(0, 4) // "2022"
console.log(year);

// Extract month - 5 index
let month = dt.slice(5, 7) // "03"
console.log(month);

// Extract day - 8 index
//let day = dt.slice(8, 10) // "26" (option 1)
//let day = dt.slice(-2) // "26" (option 2)
let day = dt.slice(8) // "26" (option 3)
console.log(day);

