/**
 * Conditional statements use cases:
 * 1. Just if Statement
 * 2. if (!)
 * 3. if and else
 * 
 */

// // Use case 1: Just if - handling a random popup
// let popupExist = true
// if (popupExist === true) {
//     console.log('Perform click Action')
// }

// // if it's a single line
// if (popupExist === true) console.log('Perform click Action')

// // Use case 2: if (NOT) - Checking for falsy value
// let data
// if(!data) throw Error('No valid data provided')


// // Use case 3: if and else - Checking for a condition and handling both cases
// let filExist = "1"

// if (filExist === "Y") {
//     console.log('Reading the file')
// } else {
//     console.log('Creating the file')
// }


// Use case 4: if else if ---- nested conditions ... Act based on list of conditions

//let err = ""
//let err = "DataValidation"
// let err = "AssertionError"

// if (err === "Error") {
//     console.log('Retry');
// } else if (err === "AssertionError") {
//     console.log('Fail the test');
// } else if (err === "DataValidation") {
//     console.log('Read the test data file ...')
// } else {
//     console.log('Print the error message')
// }

// Use case 5: If else [Inner Condition]: Quering a database for test data

// let inSuccess = true

// if(isSuccess === true) {
//     console.log('Storing the db values ..');
// } else {
//     console.log('No data received')
//     let errorCode = "ACCEPT"
//     if(errorCode === "ACCEPT") {
//         console.log('Continue the execution')
//     }
// }


// Use case 6: if in loops

for (let i = 1; i <=10; i++){
    if (i === 6) break
    console.log(i)
}
console.log('After the for loop..')


