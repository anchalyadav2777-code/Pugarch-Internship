
async function processEmployees() {
    try {
        console.log("===== API DATA PROCESSING =====");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch employee data");
        }

        const employees = await response.json();

        // Display all employee names
        const names = employees.map(employee => employee.name);

        console.log("\nEmployee Names:");
        console.log(names);

        // Filter employees whose ID is greater than 5
        const filteredEmployees = employees.filter(
            employee => employee.id > 5
        );

        console.log("\nEmployees with ID greater than 5:");
        filteredEmployees.forEach(employee => {
            console.log(employee.id, "-", employee.name);
        });

        // Count total employees
        const totalEmployees = employees.reduce(
            (count, employee) => count + 1,
            0
        );

        console.log("\nTotal Employees:", totalEmployees);

        console.log("\n===== PROCESSING COMPLETED =====");

    } catch (error) {
        console.log("Error:", error.message);
    }
}

processEmployees();
