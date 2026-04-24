/**
 * Compare string
 * 1. Full match
 * 2. Partial match
 *  - includes()
 *  - startsWith()
 *  - endsWith()
 * 
 * @questions:
 * 1. Is this a case sensitive comparison?
 * 2. Does the string needs to be trimmed?
 * 
 * 
 */

let filename = "invoice_123.pdf"

// 1. Full match
//if (filename === "invoice_123.pdf") {
//if (filename.toUpperCase() === "INVOICE_123.PDF") {     // case sensitive comparison
if (filename.trim() === "invoice_123.pdf") {     // trim the string before comparison
    console.log("File Name matches");
}

// 2. Partial match
if (filename.startsWith("invoice")) {
    console.log("File Name starts with invoice");
}

if (filename.endsWithWith("invoice")) {
    console.log("File Name starts with invoice");
}


