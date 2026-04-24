/**
 * Extract string by split method
 * @Rules
 * 1. The separator(string | regex) is omitted from the returend array.
 * 2. If the very first/last char is provided as a separator, it add an empty string as in the first/last positions
 * 
 * @returns
 * string []
 * 
 */

/**
 * Scenario:
 * 1. Get only the date part of the timestamp
 * 2. Split by space/first or last char
 * 3. Get only the filename
 * 
 */

let tstamp = "2022-02-26T10:51:52.2072";
let str = "Hello World";
let filename = "incvoice_123.pdf";

// 1. Get only the date part of the timestamp
let dtArr = tstamp.split("T");
console.log(dtArr[0]);

// 2. Split by space/first or last char
//let arr = str.split(" ");
//let arr = str.split("d");
let arr = str.split("H");
console.log(arr);

// 3. Get only the filename
//let fnArr = filename.split("_");
//let fnArr = filename.split(".");
let fnArr = filename.split(" ");
console.log(fnArr);






