"use strict";
// Day 6 - Part 4: Union Types, Enums and Optional Properties
Object.defineProperty(exports, "__esModule", { value: true });
// 1. Union Type
let employeeId;
employeeId = 101;
console.log("Employee ID:", employeeId);
employeeId = "EMP102";
console.log("Employee ID:", employeeId);
// 2. Enum
var EmployeeRole;
(function (EmployeeRole) {
    EmployeeRole["Developer"] = "Developer";
    EmployeeRole["Manager"] = "Manager";
    EmployeeRole["Tester"] = "Tester";
})(EmployeeRole || (EmployeeRole = {}));
let role = EmployeeRole.Developer;
console.log("Employee Role:", role);
let employee = {
    id: 101,
    name: "Anchal"
};
console.log("Employee Details:", employee);
