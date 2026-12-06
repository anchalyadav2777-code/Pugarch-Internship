
const { createInterface } = require("node:readline/promises");
const { stdin, stdout } = require("node:process");

const rl = createInterface({
    input: stdin,
    output: stdout
});

async function employeeDirectory() {
    try {
        console.log("===== EMPLOYEE DIRECTORY =====");
        console.log("Loading employee data...\n");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch employee data");
        }

        const employees = await response.json();

        console.log("Employee data loaded successfully!");

        let running = true;

        while (running) {
            console.log("\n===== MAIN MENU =====");
            console.log("1. Display All Employees");
            console.log("2. Search Employee by Name");
            console.log("3. Filter Employees by City");
            console.log("4. Display Total Employees");
            console.log("5. Exit");

            const choice = await rl.question("\nEnter your choice: ");

            switch (choice) {
                case "1":
                    console.log("\n===== ALL EMPLOYEES =====");

                    employees.forEach(employee => {
                        console.log("----------------------");
                        console.log("ID:", employee.id);
                        console.log("Name:", employee.name);
                        console.log("Email:", employee.email);
                        console.log("City:", employee.address.city);
                    });
                    break;

                case "2": {
                    const name = await rl.question(
                        "Enter employee name: "
                    );

                    const results = employees.filter(employee =>
                        employee.name.toLowerCase().includes(name.toLowerCase())
                    );

                    console.log("\n===== SEARCH RESULTS =====");

                    if (results.length === 0) {
                        console.log("No employee found.");
                    } else {
                        results.forEach(employee => {
                            console.log(employee.name, "-", employee.email);
                        });
                    }
                    break;
                }

                case "3": {
                    const city = await rl.question(
                        "Enter city name: "
                    );

                    const results = employees.filter(employee =>
                        employee.address.city.toLowerCase() === city.toLowerCase()
                    );

                    console.log("\n===== CITY FILTER RESULTS =====");

                    if (results.length === 0) {
                        console.log("No employees found in this city.");
                    } else {
                        results.forEach(employee => {
                            console.log(employee.name, "-", employee.address.city);
                        });
                    }
                    break;
                }

                case "4":
                    console.log("\nTotal Employees:", employees.length);
                    break;

                case "5":
                    console.log("\nThank you for using Employee Directory!");
                    running = false;
                    break;

                default:
                    console.log("\nInvalid choice. Please try again.");
            }
        }

    } catch (error) {
        console.log("\nError:", error.message);
    } finally {
        rl.close();
    }
}

employeeDirectory();
