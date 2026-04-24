/**
 * Self Invoking Function
 * 
 * 
 */

(function addTwoNum (num1, num2) {
    let sum = num1 + num2;
    console.log("The sum is:", sum);
    return sum;
})(2, 3);

(function greet(name, greeting = "Hello") {
    console.log(`${greeting}, ${name}!`);
})("Rob");

