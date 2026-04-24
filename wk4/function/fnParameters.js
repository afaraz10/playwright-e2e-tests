/**
 * Function Parameters
 * What's function parameters?
 * Parameters are the names listed in the function definition. 
 * They act as placeholders for the values that will be passed to the function when it is called. 
 * When a function is invoked, the arguments provided are assigned to the corresponding parameters in the function definition, 
 * allowing the function to use those values in its execution.
 * 
 * @scenario
 * 1. Default Parameters
 * 2. Passing undefined/any falsy values if not known
 * 3. Passing primitives, object types as arg
 * 
 */

// // 1. Default Parameters
// function greet(name, greeting) {
//     console.log('$(greeting), $(name)!');
// }
// greet('John', 'Hello'); // Hello, John!
// greet('John'); // undefined, John!

// // 1. Default Parameters
// function greet(name, greeting = "Hello") {
//     console.log('$(greeting), $(name)!');
// }
// greet('John'); // Hello, John!

// 2. Passing undefined/any falsy values if not known
// function printFullname(fname, mname, lname){
//     //console.log('The fullname is: $(fname) $(mname) $(lname)'); 
//     if(mname) {
//         console.log('The fullname is: $(fname) $(mname) $(lname)');
//     } else {
//         console.log('The fullname is: $(fname) $(lname)');
//     }
// }
// //printFullname('John', undefined, 'Doe'); // The fullname is: John undefined Doe
// //printFullname('John', null, 'Doe'); // The fullname is: John null Doe
// printFullname('John', '', 'Doe'); // The fullname is: John  Doe


// 3. Passing primitives, object types as arg
function printFullname (personObj) {
    console.log(`${personObj.firstName} ${personObj.lastName}`);
}

printFullname({
    firstName: 'John',
    lastName: 'Doe'
});
