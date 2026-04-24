/**
 * for...in and for...of
 * @purphose
 * for..in  -> Object
 * for..of  -> Array
 * 
 */

let obj = {
    a : 10,
    b : 20,
    c : 30
}

let windows = ["Google", "Amazon", "Youtube"]

// for ...in loop
for (let key in obj){
    console.log(key); // gets all keys 
    console.log(obj[key]); // gets all values
}

// for ...of loop
for (let element of windows){
    console.log(element); // gets all elements of array
}



