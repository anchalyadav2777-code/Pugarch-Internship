"use strict";
// Day 6 - Part 5: Functions in TypeScript
Object.defineProperty(exports, "__esModule", { value: true });
// 1. Function with parameter types
function greetEmployee(name) {
    return "Welcome, " + name;
}
console.log(greetEmployee("Anchal"));
// 2. Function with multiple parameters
function calculateSalary(basicSalary, bonus) {
    return basicSalary + bonus;
}
let totalSalary = calculateSalary(30000, 5000);
console.log("Total Salary:", totalSalary);
// 3. Optional parameter
function displayEmployee(name, department) {
    console.log("Employee Name:", name);
    if (department) {
        console.log("Department:", department);
    }
}
displayEmployee("Anchal", "Computer Science");
// 4. Arrow function
const calculateBonus = (salary) => {
    return salary * 0.10;
};
console.log("Bonus:", calculateBonus(30000));
