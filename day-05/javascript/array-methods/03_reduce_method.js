console.log("===== REDUCE METHOD =====");

const employees = [
    { name: "Anchal", salary: 25000 },
    { name: "Rahul", salary: 40000 },
    { name: "Priya", salary: 35000 },
    { name: "Amit", salary: 28000 },
    { name: "Sneha", salary: 50000 }
];

// 1. Calculate total salary
const totalSalary = employees.reduce(
    (total, employee) => total + employee.salary,
    0
);

console.log("Total Salary:", totalSalary);

// 2. Calculate average salary
const averageSalary = totalSalary / employees.length;

console.log("Average Salary:", averageSalary);

// 3. Count total employees
const employeeCount = employees.reduce(
    (count, employee) => count + 1,
    0
);

console.log("Total Employees:", employeeCount);

// 4. Calculate total IT department salary
const itSalary = employees
    .filter(employee => employee.name === "Anchal" || employee.name === "Priya" || employee.name === "Sneha")
    .reduce((total, employee) => total + employee.salary, 0);

console.log("Selected Employees' Total Salary:", itSalary);

console.log("===== PROGRAM COMPLETED =====");