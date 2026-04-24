/**
 * Use case ForEach method
 * 1. It can be used to access the array's element
 * 
 * 
 */

// let windows = ["Google", "Amazon", "Youtube"]
// // {} => {}
// windows.forEach((val) => {
//     console.log(val);
// });


let windows = ["Google", "Amazon", "Youtube"]
// {} => {}
windows.forEach((val, index, arr) => {
    console.log(val);
    console.log(index);
    console.log(arr);
});
