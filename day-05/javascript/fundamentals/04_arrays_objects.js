
console.log("===== JAVASCRIPT ARRAYS AND OBJECTS =====");

// 1. Array
let skills = ["JavaScript", "Python", "React", "Node.js"];

console.log("\nEmployee Skills:");
console.log(skills);

// Access array elements
console.log("First Skill:", skills[0]);
console.log("Last Skill:", skills[3]);

// Add an element
skills.push("MongoDB");
console.log("After Adding:", skills);

// Remove the last element
skills.pop();
console.log("After Removing:", skills);

// Array length
console.log("Total Skills:", skills.length);

// 2. Object
let employee = {
    id: 101,
    name: "Anchal",
    department: "CSE",
    salary: 25000
};

console.log("\nEmployee Details:");
console.log(employee);

// Access object properties
console.log("Employee Name:", employee.name);
console.log("Department:", employee.department);

// Update object property
employee.salary = 30000;

// Add new property
employee.email = "anchal@example.com";

console.log("\nUpdated Employee Details:");
console.log(employee);

console.log("\n===== PROGRAM COMPLETED =====");
