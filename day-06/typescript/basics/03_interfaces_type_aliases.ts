
 // Day 6 - Interfaces and Type Aliases

// Interface
interface Employee {
    id: number;
    name: string;
    salary: number;
    department: string;
    isActive?: boolean;
}

let employee1: Employee = {
    id: 101,
    name: "Anchal",
    salary: 30000,
    department: "IT"
};

console.log("Employee Details:");
console.log(employee1);

// Type Alias
type Department = "IT" | "HR" | "Finance";

let employeeDepartment: Department = "IT";

console.log("Employee Department:", employeeDepartment);
