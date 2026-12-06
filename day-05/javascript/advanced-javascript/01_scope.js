console.log("===== JAVASCRIPT SCOPE =====");

// 1. Global Scope
let company = "Pugarch Technology";

function showCompany() {
    console.log("Company:", company);
}

showCompany();

// 2. Function Scope
function employeeDetails() {
    var employeeName = "Anchal";
    console.log("Employee:", employeeName);
}

employeeDetails();

// 3. Block Scope with let
{
    let age = 22;
    const department = "CSE";

    console.log("Age:", age);
    console.log("Department:", department);
}

// 4. var is not block scoped
{
    var salary = 30000;
}

console.log("Salary:", salary);

console.log("===== PROGRAM COMPLETED =====");