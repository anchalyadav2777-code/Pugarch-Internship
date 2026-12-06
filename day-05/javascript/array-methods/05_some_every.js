console.log("===== SOME AND EVERY METHODS =====");

const employees = [
    { name: "Anchal", salary: 25000, department: "IT" },
    { name: "Rahul", salary: 40000, department: "HR" },
    { name: "Priya", salary: 35000, department: "IT" },
    { name: "Amit", salary: 28000, department: "Finance" },
    { name: "Sneha", salary: 50000, department: "IT" }
];

// 1. Check if at least one employee earns above 45000
const hasHighSalary = employees.some(
    employee => employee.salary > 45000
);

console.log("Any employee earning above 45000:", hasHighSalary);

// 2. Check if all employees earn above 20000
const allAbove20000 = employees.every(
    employee => employee.salary > 20000
);

console.log("All employees earning above 20000:", allAbove20000);

// 3. Check if any employee belongs to HR
const hasHR = employees.some(
    employee => employee.department === "HR"
);

console.log("Any HR employee:", hasHR);

// 4. Check if all employees belong to IT
const allIT = employees.every(
    employee => employee.department === "IT"
);

console.log("All employees belong to IT:", allIT);

console.log("\n===== PROGRAM COMPLETED =====");