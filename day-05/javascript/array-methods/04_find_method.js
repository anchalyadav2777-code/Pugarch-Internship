console.log("===== FIND METHOD =====");

const employees = [
    { id: 101, name: "Anchal", salary: 25000, department: "IT" },
    { id: 102, name: "Rahul", salary: 40000, department: "HR" },
    { id: 103, name: "Priya", salary: 35000, department: "IT" },
    { id: 104, name: "Amit", salary: 28000, department: "Finance" },
    { id: 105, name: "Sneha", salary: 50000, department: "IT" }
];

// 1. Find employee by ID
const employee = employees.find(emp => emp.id === 103);
console.log("Employee with ID 103:");
console.log(employee);

// 2. Find employee with salary above 45000
const highPaidEmployee = employees.find(emp => emp.salary > 45000);
console.log("\nFirst employee with salary above 45000:");
console.log(highPaidEmployee);

// 3. Find employee by name
const searchedEmployee = employees.find(emp => emp.name === "Rahul");
console.log("\nSearch Rahul:");
console.log(searchedEmployee);

// 4. Search for a missing employee
const missingEmployee = employees.find(emp => emp.name === "Karan");
console.log("\nSearch Karan:");
console.log(missingEmployee);

console.log("\n===== PROGRAM COMPLETED =====");