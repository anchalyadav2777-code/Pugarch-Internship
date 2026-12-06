console.log("===== JSON PRACTICE =====");

// 1. JavaScript Object
const employee = {
    id: 101,
    name: "Anchal",
    department: "CSE",
    salary: 30000,
    skills: ["JavaScript", "Python", "React"]
};

console.log("Original JavaScript Object:");
console.log(employee);

// 2. Convert Object into JSON String
const jsonData = JSON.stringify(employee);

console.log("\nJSON String:");
console.log(jsonData);

// 3. Convert JSON String into Object
const convertedEmployee = JSON.parse(jsonData);

console.log("\nConverted JavaScript Object:");
console.log(convertedEmployee);

// 4. Access individual properties
console.log("\nEmployee Name:", convertedEmployee.name);
console.log("Employee Skills:", convertedEmployee.skills);

console.log("\n===== PROGRAM COMPLETED =====");