console.log("===== SORT METHOD =====");

const employees = [
    { name: "Anchal", salary: 25000 },
    { name: "Rahul", salary: 40000 },
    { name: "Priya", salary: 35000 },
    { name: "Amit", salary: 28000 },
    { name: "Sneha", salary: 50000 }
];

// 1. Sort salaries in ascending order
const ascendingSalary = [...employees].sort(
    (a, b) => a.salary - b.salary
);

console.log("Salary: Low to High");
console.log(ascendingSalary);

// 2. Sort salaries in descending order
const descendingSalary = [...employees].sort(
    (a, b) => b.salary - a.salary
);

console.log("\nSalary: High to Low");
console.log(descendingSalary);

// 3. Sort employees alphabetically by name
const alphabetical = [...employees].sort(
    (a, b) => a.name.localeCompare(b.name)
);

console.log("\nEmployees: Alphabetical Order");
console.log(alphabetical);

console.log("\n===== PROGRAM COMPLETED =====");