/**
 * While Loop
 * @when to use?
 * - Until a condition is set (or when the end condition is not known)
 * - e.g. Retry until you get a response
 * 
 * Scenario:
 * - Waiting for an API response, retry max of 10 times
 */

// Syntax
// while (condition) {
//     // code block to be executed
// }

// let count = 1;
// while(true) {
//     console.log(count);
//     if (count == 10) break
//     count++;
// }

// let count = 1;
// let isDataReturned = false;
// while(isDataReturned === false) {
//     console.log(count);
//     if (count == 5) {
//         // we got an api response
//     isDataReturned = true;
//     }
//     count++;
// }


// let count = 1;
// let isDataReturned = false;
// while(isDataReturned === false && count <= 10) {
//     console.log(count);
//     // if (count == 5) {
//     //     // we got an api response
//     // isDataReturned = true;
//     // }
//     count++;
// }


let count = 1;
let isDataReturned = false;
while(isDataReturned === false && count <= 10) {
    console.log(count);
    if (count == 5) {
        // we got an api response
    isDataReturned = true;
    }
    count++;
}