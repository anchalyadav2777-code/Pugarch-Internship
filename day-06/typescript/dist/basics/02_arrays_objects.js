"use strict";
// Day 6 - TypeScript Arrays and Objects
Object.defineProperty(exports, "__esModule", { value: true });
// Array
let employeeNames = ["Anchal", "Ayush", "Rahul"];
console.log("Employee Names:");
employeeNames.forEach((name) => {
    console.log(name);
});
// Object
let employee = {
    id: 101,
    name: "Anchal",
    salary: 30000,
    isActive: true
};
console.log("\nEmployee Details:");
console.log(employee);
