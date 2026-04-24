/**
 * Use of backslash
 * 
 */

/**
 * Scenario:
 * 1. Hello World, it's me
 * 
 */
let str1 = 'Hello World, it\'s me';
console.log(str1); // Hello World, it's me

let str2 = 'Hello World, it\\s me';
console.log(str2); // Hello World, it's me

let str3 = 'Hello World, it\$s me';
console.log(str3); // Hello World, it's me

let str4 = 'Hello World, \it\$s me';
console.log(str4); // Hello World, it's me

