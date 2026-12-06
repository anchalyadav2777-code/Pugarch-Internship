
async function searchEmployees() {
    try {
        console.log("===== API SEARCH AND FILTER =====");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const employees = await response.json();

        // Search employee by name
        const searchName = "Leanne";

        const nameResults = employees.filter(employee =>
            employee.name.toLowerCase().includes(searchName.toLowerCase())
        );

        console.log("\nSearch by Name:", searchName);
        nameResults.forEach(employee => {
            console.log(employee.name, "-", employee.email);
        });

        // Search employee by city
        const searchCity = "McKenziehaven";

        const cityResults = employees.filter(employee =>
            employee.address.city.toLowerCase() === searchCity.toLowerCase()
        );

        console.log("\nSearch by City:", searchCity);
        cityResults.forEach(employee => {
            console.log(employee.name, "-", employee.address.city);
        });

        // Search employee by email
        const searchEmail = "kory.org";

        const emailResults = employees.filter(employee =>
            employee.email.toLowerCase().includes(searchEmail.toLowerCase())
        );

        console.log("\nSearch by Email:", searchEmail);
        emailResults.forEach(employee => {
            console.log(employee.name, "-", employee.email);
        });

        console.log("\n===== SEARCH COMPLETED =====");

    } catch (error) {
        console.log("Error:", error.message);
    }
}

searchEmployees();
