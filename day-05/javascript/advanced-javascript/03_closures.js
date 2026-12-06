console.log("===== JAVASCRIPT CLOSURES =====");

// 1. Basic Closure
function employeeDetails() {
    let employeeName = "Anchal";

    function displayName() {
        console.log("Employee Name:", employeeName);
    }

    return displayName;
}

const showEmployee = employeeDetails();
showEmployee();

// 2. Counter using Closure
function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log("Counter:", count);
    };
}

const counter = createCounter();

counter();
counter();
counter();

// 3. Salary using Closure
function employeeSalary(salary) {
    return function (bonus) {
        return salary + bonus;
    };
}

const calculateSalary = employeeSalary(30000);

console.log("Total Salary:", calculateSalary(5000));

console.log("===== PROGRAM COMPLETED =====");