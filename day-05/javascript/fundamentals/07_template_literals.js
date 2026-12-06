
console.log("===== TEMPLATE LITERALS =====");

let name = "Anchal";
let age = 22;
let company = "Pugarch Technology";
let role = "Software Development Intern";

// 1. Variable interpolation
console.log(`My name is ${name}.`);

// 2. Multiple variables
console.log(`I am ${age} years old and working at ${company}.`);

// 3. Expressions
let a = 20;
let b = 30;

console.log(`Addition: ${a + b}`);
console.log(`Multiplication: ${a * b}`);

// 4. Multiline string
let introduction = `
Employee Name: ${name}
Age: ${age}
Company: ${company}
Role: ${role}
`;

console.log("\nEmployee Introduction:");
console.log(introduction);

console.log("===== PROGRAM COMPLETED =====");
