
// Day 6 - TypeScript Arrays and Objects

// Array
let employeeNames: string[] = ["Anchal", "Ayush", "Rahul"];

console.log("Employee Names:");

employeeNames.forEach((name) => {
    console.log(name);
});

// Object
let employee: {
    id: number;
    name: string;
    salary: number;
    isActive: boolean;
} = {
    id: 101,
    name: "Anchal",
    salary: 30000,
    isActive: true
};

console.log("\nEmployee Details:");
console.log(employee);
export {};

