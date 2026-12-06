console.log("===== JAVASCRIPT CALLBACKS =====");

// 1. Basic Callback
function greetUser(name, callback) {
    console.log("Hello " + name);
    callback();
}

function welcomeMessage() {
    console.log("Welcome to Pugarch Technology!");
}

greetUser("Anchal", welcomeMessage);

// 2. Callback with Calculation
function calculateSalary(salary, bonus, callback) {
    let total = salary + bonus;
    callback(total);
}

function displaySalary(totalSalary) {
    console.log("Total Salary:", totalSalary);
}

calculateSalary(30000, 5000, displaySalary);

// 3. Asynchronous Callback
function getEmployeeData(callback) {
    setTimeout(() => {
        const employee = {
            name: "Anchal",
            department: "CSE"
        };

        callback(employee);
    }, 2000);
}

getEmployeeData(function (employee) {
    console.log("Employee Name:", employee.name);
    console.log("Department:", employee.department);
});

console.log("Fetching employee data...");

console.log("===== PROGRAM COMPLETED =====");