console.log("===== FILTER METHOD =====");

const employees = [
    { name: "Anchal", salary: 25000, department: "IT" },
    { name: "Rahul", salary: 40000, department: "HR" },
    { name: "Priya", salary: 35000, department: "IT" },
    { name: "Amit", salary: 28000, department: "Finance" },
    { name: "Sneha", salary: 50000, department: "IT" }
];

// 1. Employees with salary greater than 30000
const highSalary = employees.filter(
    employee => employee.salary > 30000
);

console.log("Employees with salary above 30000:");
console.log(highSalary);

// 2. Employees from IT department
const itEmployees = employees.filter(
    employee => employee.department === "IT"
);

console.log("\nIT Department Employees:");
console.log(itEmployees);

// 3. Employees with salary between 25000 and 40000
const selectedEmployees = employees.filter(
    employee => employee.salary >= 25000 && employee.salary <= 40000
);

console.log("\nEmployees with salary between 25000 and 40000:");
console.log(selectedEmployees);

console.log("\n===== PROGRAM COMPLETED =====");