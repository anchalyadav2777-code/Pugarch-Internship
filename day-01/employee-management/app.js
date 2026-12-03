
const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

const rl = readline.createInterface({ input, output });

let employees = [];

// Ask for non-empty input
async function askRequired(question) {
    while (true) {
        const answer = (await rl.question(question)).trim();

        if (answer !== "") {
            return answer;
        }

        console.log("This field cannot be empty.");
    }
}

// Ask for a positive number
async function askPositiveNumber(question) {
    while (true) {
        const answer = await askRequired(question);
        const number = Number(answer);

        if (Number.isFinite(number) && number > 0) {
            return number;
        }

        console.log("Please enter a valid positive number.");
    }
}

// Find employee by ID
function findEmployee(id) {
    return employees.find(emp => emp.id === id);
}

// 1. Add Employee
async function addEmployee() {
    console.log("\n--- Add Employee ---");

    const id = await askRequired("Enter Employee ID: ");

    if (findEmployee(id)) {
        console.log("Employee ID already exists.");
        return;
    }

    const name = await askRequired("Enter Name: ");
    const age = await askPositiveNumber("Enter Age: ");
    const department = await askRequired("Enter Department: ");
    const salary = await askPositiveNumber("Enter Salary: ");
    const email = await askRequired("Enter Email: ");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        console.log("Invalid email address.");
        return;
    }

    employees.push({
        id,
        name,
        age,
        department,
        salary,
        email
    });

    console.log("Employee added successfully!");
}

// 2. Update Employee
async function updateEmployee() {
    console.log("\n--- Update Employee ---");

    const id = await askRequired("Enter Employee ID: ");
    const employee = findEmployee(id);

    if (!employee) {
        console.log("Employee not found.");
        return;
    }

    console.log("Press Enter to keep the existing value.");

    const name = (await rl.question(`Name (${employee.name}): `)).trim();
    const age = (await rl.question(`Age (${employee.age}): `)).trim();
    const department = (await rl.question(`Department (${employee.department}): `)).trim();
    const salary = (await rl.question(`Salary (${employee.salary}): `)).trim();
    const email = (await rl.question(`Email (${employee.email}): `)).trim();

    if (age !== "") {
        const value = Number(age);
        if (!Number.isFinite(value) || value <= 0) {
            console.log("Invalid age. Update cancelled.");
            return;
        }
        employee.age = value;
    }

    if (salary !== "") {
        const value = Number(salary);
        if (!Number.isFinite(value) || value <= 0) {
            console.log("Invalid salary. Update cancelled.");
            return;
        }
        employee.salary = value;
    }

    if (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        console.log("Invalid email. Update cancelled.");
        return;
    }

    if (name !== "") employee.name = name;
    if (department !== "") employee.department = department;
    if (email !== "") employee.email = email;

    console.log("Employee updated successfully!");
}

// 3. Delete Employee
async function deleteEmployee() {
    console.log("\n--- Delete Employee ---");

    const id = await askRequired("Enter Employee ID: ");
    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        console.log("Employee not found.");
        return;
    }

    const confirm = (await rl.question("Are you sure? (yes/no): "))
        .trim().toLowerCase();

    if (confirm === "yes") {
        employees.splice(index, 1);
        console.log("Employee deleted successfully!");
    } else {
        console.log("Deletion cancelled.");
    }
}

// 4. Search Employee
async function searchEmployee() {
    console.log("\n--- Search Employee ---");

    const search = (await askRequired("Enter Employee ID or Name: "))
        .toLowerCase();

    const results = employees.filter(emp =>
        emp.id.toLowerCase() === search ||
        emp.name.toLowerCase().includes(search)
    );

    if (results.length === 0) {
        console.log("Employee not found.");
        return;
    }

    results.forEach(displayEmployee);
}

// Display one employee
function displayEmployee(emp) {
    console.log("--------------------------------");
    console.log("ID:", emp.id);
    console.log("Name:", emp.name);
    console.log("Age:", emp.age);
    console.log("Department:", emp.department);
    console.log("Salary:", emp.salary);
    console.log("Email:", emp.email);
}

// 5. List All Employees
function listEmployees() {
    console.log("\n--- All Employees ---");

    if (employees.length === 0) {
        console.log("No employees found.");
        return;
    }

    employees.forEach(displayEmployee);
}

// 6. Highest Salary
function highestSalary() {
    console.log("\n--- Highest Salary ---");

    if (employees.length === 0) {
        console.log("No employee records available.");
        return;
    }

    const highest = Math.max(...employees.map(emp => emp.salary));

    employees
        .filter(emp => emp.salary === highest)
        .forEach(displayEmployee);
}

// 7. Average Salary
function averageSalary() {
    console.log("\n--- Average Salary ---");

    if (employees.length === 0) {
        console.log("No employee records available.");
        return;
    }

    const total = employees.reduce(
        (sum, emp) => sum + emp.salary, 0
    );

    const average = total / employees.length;

    console.log("Average Salary:", average.toFixed(2));
}

// 8. Department Filter
async function departmentFilter() {
    console.log("\n--- Department Filter ---");

    const department = (await askRequired("Enter Department: "))
        .toLowerCase();

    const results = employees.filter(
        emp => emp.department.toLowerCase() === department
    );

    if (results.length === 0) {
        console.log("No employees found in this department.");
        return;
    }

    results.forEach(displayEmployee);
}

// Main menu
async function main() {
    let running = true;

    while (running) {
        console.log("\n=================================");
        console.log("    EMPLOYEE MANAGEMENT SYSTEM");
        console.log("=================================");
        console.log("1. Add Employee");
        console.log("2. Update Employee");
        console.log("3. Delete Employee");
        console.log("4. Search Employee");
        console.log("5. List All Employees");
        console.log("6. Highest Salary");
        console.log("7. Average Salary");
        console.log("8. Department Filter");
        console.log("9. Exit");

        const choice = await rl.question("\nEnter your choice: ");

        try {
            switch (choice.trim()) {
                case "1":
                    await addEmployee();
                    break;
                case "2":
                    await updateEmployee();
                    break;
                case "3":
                    await deleteEmployee();
                    break;
                case "4":
                    await searchEmployee();
                    break;
                case "5":
                    listEmployees();
                    break;
                case "6":
                    highestSalary();
                    break;
                case "7":
                    averageSalary();
                    break;
                case "8":
                    await departmentFilter();
                    break;
                case "9":
                    running = false;
                    console.log("Thank you for using Employee Management System!");
                    break;
                default:
                    console.log("Invalid choice. Please select 1 to 9.");
            }
        } catch (error) {
            console.log("Something went wrong:", error.message);
        }
    }

    rl.close();
}

main().catch(error => {
    console.error("Application error:", error);
    rl.close();
});
