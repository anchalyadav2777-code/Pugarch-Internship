
// Day 6 - Part 4: Union Types, Enums and Optional Properties

// 1. Union Type
let employeeId: number | string;

employeeId = 101;
console.log("Employee ID:", employeeId);

employeeId = "EMP102";
console.log("Employee ID:", employeeId);


// 2. Enum
enum EmployeeRole {
    Developer = "Developer",
    Manager = "Manager",
    Tester = "Tester"
}

let role: EmployeeRole = EmployeeRole.Developer;

console.log("Employee Role:", role);


// 3. Optional Properties
interface Employee {
    id: number;
    name: string;
    email?: string;
}

let employee: Employee = {
    id: 101,
    name: "Anchal"
};

console.log("Employee Details:", employee);

export {};