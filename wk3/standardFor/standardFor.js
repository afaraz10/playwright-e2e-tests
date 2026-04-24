/**
 * Standard for loop
 * Remember these points(!):
 * 1. Define the starting point
 * 2. Define end/exit condition
 * 3. Define increment/decrement
 * 
 * 
 */

// for (let i = 0; i <=10; i++) {
//     console.log(i);
// }
// // ******************
// for (let j = 10; j >=1; j--) {
//     console.log(j)
// }


// Advanced use case with an Array

// let arr = ["Apple", 10, "Orrange", 20, "Banana", 30];
// // console.log(arr.length);
// let sum = 0
// for (let i = 0; i < arr.length; i++) {
//     //console.log(arr[i]);
//     let arrEle = arr[i]
//     if (typeof arrEle === "number") {
//         // sum = sum + arrEle
//         sum += arrEle
//     }
// }
// console.log(`The value of sum: ${sum}`);


// Advanced use case with an Array with continue statement
let arr = ["Apple", 10, "Orrange", 20, "Banana", 30];
// console.log(arr.length);
let sum = 0
for (let i = 0; i < arr.length; i++) {
    let arrEle = arr[i]
    // if (typeof arrEle === "number") {
    //     // sum = sum + arrEle
    //     sum += arrEle
    // }
    if (typeof arrEle !== "number") continue;
    sum += arrEle;    
}
console.log(`The value of sum: ${sum}`);



