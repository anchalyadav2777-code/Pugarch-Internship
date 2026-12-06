console.log("===== JAVASCRIPT HOISTING =====");

// 1. var hoisting
console.log("Employee:", employeeName);

var employeeName = "Anchal";

// 2. let hoisting
// Uncommenting the next two lines together causes an error:
// console.log(age);
// let age = 22;

// 3. const hoisting
// const variables also cannot be accessed before declaration.

// 4. Function declaration hoisting
showMessage();

function showMessage() {
    console.log("Welcome to Pugarch Technology!");
}

// 5. Function expression
// This cannot be called before its initialization.
const greet = function () {
    console.log("Hello Anchal!");
};

greet();

console.log("===== PROGRAM COMPLETED =====");