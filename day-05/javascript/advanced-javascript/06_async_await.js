console.log("===== ASYNC AWAIT =====");

// Create a Promise
function getEmployeeData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const employee = {
                name: "Anchal",
                department: "CSE",
                salary: 30000
            };

            resolve(employee);
        }, 2000);
    });
}

// Use async and await
async function displayEmployee() {
    try {
        console.log("Fetching employee data...");

        const employee = await getEmployeeData();

        console.log("\nEmployee Details:");
        console.log("Name:", employee.name);
        console.log("Department:", employee.department);
        console.log("Salary:", employee.salary);

    } catch (error) {
        console.log("Error:", error);
    }
}

// Call function
displayEmployee();

console.log("===== PROGRAM COMPLETED =====");