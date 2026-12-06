
console.log("===== SPREAD AND REST OPERATORS =====");

// 1. Spread with Arrays
let skills = ["JavaScript", "Python"];

let newSkills = [...skills, "React", "Node.js"];

console.log("Original Skills:", skills);
console.log("Updated Skills:", newSkills);

// 2. Spread with Objects
let employee = {
    name: "Anchal",
    department: "CSE"
};

let updatedEmployee = {
    ...employee,
    salary: 30000
};

console.log("\nOriginal Employee:", employee);
console.log("Updated Employee:", updatedEmployee);

// 3. Rest Operator in Function
function calculateTotal(...numbers) {
    let total = numbers.reduce((sum, number) => sum + number, 0);
    return total;
}

console.log("\nTotal:", calculateTotal(10, 20, 30, 40));

// 4. Rest with Other Parameters
function employeeDetails(name, ...skills) {
    console.log("\nEmployee Name:", name);
    console.log("Employee Skills:", skills);
}

employeeDetails("Anchal", "JavaScript", "Python", "React");

console.log("\n===== PROGRAM COMPLETED =====");
