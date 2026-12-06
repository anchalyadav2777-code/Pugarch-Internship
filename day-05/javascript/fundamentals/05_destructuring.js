
console.log("===== JAVASCRIPT DESTRUCTURING =====");

// 1. Array Destructuring
let skills = ["JavaScript", "Python", "React", "Node.js"];

let [firstSkill, secondSkill, thirdSkill] = skills;

console.log("First Skill:", firstSkill);
console.log("Second Skill:", secondSkill);
console.log("Third Skill:", thirdSkill);

// Skipping array elements
let [primary, , frontend] = skills;

console.log("Primary Skill:", primary);
console.log("Frontend Skill:", frontend);

// 2. Object Destructuring
let employee = {
    id: 101,
    name: "Anchal",
    age: 22,
    department: "CSE",
    salary: 30000
};

let { name, age, salary } = employee;

console.log("\nEmployee Name:", name);
console.log("Employee Age:", age);
console.log("Employee Salary:", salary);

// 3. Rename a variable
let { department: employeeDepartment } = employee;

console.log("Department:", employeeDepartment);

console.log("\n===== PROGRAM COMPLETED =====");
