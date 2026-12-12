"use strict";
// Day 6 - Part 7: Generics in TypeScript
Object.defineProperty(exports, "__esModule", { value: true });
// 1. Generic Function
function displayData(data) {
    return data;
}
console.log("String Data:", displayData("Anchal"));
console.log("Number Data:", displayData(101));
console.log("Boolean Data:", displayData(true));
// 2. Generic Array Function
function displayArray(items) {
    items.forEach((item) => {
        console.log(item);
    });
}
console.log("\nEmployee Names:");
displayArray(["Anchal", "Ayush", "Rahul"]);
console.log("\nEmployee IDs:");
displayArray([101, 102, 103]);
const employeeResponse = {
    status: 200,
    data: ["Anchal", "Ayush", "Rahul"]
};
console.log("\nAPI Response:");
console.log(employeeResponse);
