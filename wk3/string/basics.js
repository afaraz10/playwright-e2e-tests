/**
 * Basic String:
 * - A string is a sequence of characters enclosed in single quotes (' ') or double quotes (" ").
 * - It can contain letters, numbers, symbols, and spaces.
 * - Strings are immutable, meaning they cannot be changed after they are created.
 * - You can use various methods to manipulate strings, such as concatenation, slicing, and formatting.
 */

"use strict";

let str = "Hello, World!";
console.log(str.charAt(0)); // H
console.log(str.charAt(6)); // W

console.log(str.length); // 13
console.log(str.toUpperCase()); // HELLO, WORLD!
console.log(str.toLowerCase()); // hello, world!
console.log(str.slice(0, 5)); // Hello

