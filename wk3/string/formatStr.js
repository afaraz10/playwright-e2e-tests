/**
 * Formatiing string using template literals:
 * Examples:
 * ABC Bank Statement from 2022-01-01 to 2022-02-01 for account ending with 12345
 * 
 */

// Example 1
let startDate = "2022-01-01"
let endDate = "2022-02-01"
let accountNumber = 12345

let emailSub = `ABC Bank Statement from ${startDate} to ${endDate} for account ending with ${accountNumber}`;
console.log(emailSub);
