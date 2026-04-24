/**
 * Replace and replace all
 * @Rules
 * 1. replace is a method can accept a string as it's first arg
 * 
 * @returns
 * The modified string value
 * 
 */

/**
 * Scenario:
 * 1. Get only the filename
 * 2. Rename the file extention from .pdf to .txt
 * 3. Replace table_name with Accounts
 * 4. Convert the given date format to YYYYMMDD
 * 
 * 
 */

let filename = "invoice_123.pdf";
let query_template = "SELECT * FROM {{tabe_name}}"
let dt = "2022-01-01"

// Get only the filename
let onlyFilename = filename.replace(".pdf", "") // "invoice_123"
console.log(onlyFilename);

// Rename the file extention from .pdf to .txt
let newFilename = filename.replace(".pdf", ".txt") // "invoice_123.txt"
console.log(newFilename);

// Replace table_name with Accounts
let query = query_template.replace("{{tabe_name}}", "Accounts") // "SELECT * FROM Accounts"
console.log(query);

// Convert the given date format to YYYYMMDD    
let newDt = dt.replace(/-/g, "") // "20220101"
console.log(newDt);

