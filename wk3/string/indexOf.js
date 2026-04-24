/**
 * Use of indexOf method
 * 
 */

let str = "App # {12345} submitted";
let start = str.indexOf("{");
console.log(start); // 6

let end = str.lastIndexOf("}");
console.log(end); // 12

let appNum = str.substring(start + 1, end);
console.log(appNum); // 12345
