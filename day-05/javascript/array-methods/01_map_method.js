console.log("===== MAP METHOD =====");

const employees = [
    { name: "Anchal", salary: 25000 },
    { name: "Rahul", salary: 30000 },
    { name: "Priya", salary: 35000 },
    { name: "Amit", salary: 28000 }
];

// Get all employee names
const names = employees.map(employee => employee.name);

console.log("Employee Names:");
console.log(names);

// Increase salary by 5000
const updatedEmployees = employees.map(employee => ({
    ...employee,
    salary: employee.salary + 5000
}));

console.log("\nUpdated Employee Salaries:");
console.log(updatedEmployees);

console.log("\n===== PROGRAM COMPLETED =====");