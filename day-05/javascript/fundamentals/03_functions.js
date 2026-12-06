
console.log("===== JAVASCRIPT FUNCTIONS =====");

// 1. Function Declaration
function greet(name) {
    return "Hello " + name + "!";
}

console.log(greet("Anchal"));

// 2. Function Expression
const add = function(a, b) {
    return a + b;
};

console.log("Addition:", add(10, 20));

// 3. Arrow Function
const multiply = (a, b) => a * b;

console.log("Multiplication:", multiply(5, 4));

// 4. Single Parameter Arrow Function
const square = number => number * number;

console.log("Square:", square(6));

// 5. Default Parameters
function introduce(name, age = 18) {
    return `My name is ${name} and I am ${age} years old.`;
}

console.log(introduce("Anchal"));
console.log(introduce("Anchal", 22));

console.log("\n===== PROGRAM COMPLETED =====");
