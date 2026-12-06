// Importing functions and variable
import {
    company,
    displayEmployee,
    calculateSalary
} from "./employee.js";

console.log("===== JAVASCRIPT MODULES =====");

console.log("Company:", company);

displayEmployee("Anchal", "CSE");

const totalSalary = calculateSalary(30000, 5000);

console.log("Total Salary:", totalSalary);

console.log("===== PROGRAM COMPLETED =====");